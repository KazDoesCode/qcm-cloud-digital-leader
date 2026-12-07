/**
 * Cloudflare Worker - QCM Google Cloud Digital Leader
 *
 * Sécurité implémentée :
 * - Aucun lien ni asset Espace prof dans public/ (servi uniquement sur env.TEACHER_PATH)
 * - Comparaison en temps constant (SHA-256 + crypto.subtle.timingSafeEqual) du lien secret et du mot de passe
 * - Anti-brute-force sur /api/teacher/login (max 8 échecs / 15 min par IP hashée dans D1)
 * - Session prof par cookie signé HMAC-SHA256 (HttpOnly, Secure en HTTPS, SameSite=Strict, expiration 12h)
 * - Requêtes SQL D1 100 % paramétrées et validation stricte des payloads (taille bornée)
 * - En-têtes HTTP de sécurité + Cache-Control: no-store + X-Robots-Tag: noindex sur la route prof
 */

import { renderTeacherHtml, TEACHER_APP_JS } from "./teacher-page.js";

const COOKIE_NAME = "cdl_teacher_session";
const STUDENT_COOKIE_NAME = "cdl_student_session";
const SESSION_TTL_SEC = 12 * 60 * 60; // 12 heures
const STUDENT_SESSION_TTL_SEC = 30 * 24 * 60 * 60; // 30 jours
const MAX_LOGIN_FAILS = 8;
const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const PBKDF2_ITERATIONS = 100000;
const VALID_DOMAINS = new Set(["D1", "D2", "D3", "D4", "D5", "D6"]);
const STATIC_MAX_QUESTION_ID = 600;

/* ==========================================================================
   Utilitaires cryptographiques & sécurité (Web Crypto API)
   ========================================================================== */

const textEncoder = new TextEncoder();

async function sha256Buffer(text) {
  return crypto.subtle.digest("SHA-256", textEncoder.encode(String(text || "")));
}

async function sha256Hex(text) {
  const buf = await sha256Buffer(text);
  return Array.from(new Uint8Array(buf))
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");
}

async function timingSafeEqualText(a, b) {
  const [hashA, hashB] = await Promise.all([sha256Buffer(a), sha256Buffer(b)]);
  return crypto.subtle.timingSafeEqual(hashA, hashB);
}

function toBase64Url(bytes) {
  let binary = "";
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) binary += String.fromCharCode(arr[i]);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(str) {
  const pad = "=".repeat((4 - (str.length % 4)) % 4);
  const b64 = (str + pad).replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function importHmacKey(secret) {
  return crypto.subtle.importKey(
    "raw",
    textEncoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

function toHex(bytes) {
  return Array.from(bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes))
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");
}

function fromHex(hex) {
  const clean = String(hex || "");
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

async function hashPin(pin, saltHex) {
  const saltBytes = saltHex ? fromHex(saltHex) : crypto.getRandomValues(new Uint8Array(16));
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    textEncoder.encode(String(pin)),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: saltBytes, iterations: PBKDF2_ITERATIONS, hash: "SHA-256" },
    keyMaterial,
    256
  );
  return { saltHex: toHex(saltBytes), hashHex: toHex(bits) };
}

async function verifyPin(pin, saltHex, expectedHashHex) {
  if (!saltHex || !expectedHashHex) return false;
  const { hashHex } = await hashPin(pin, saltHex);
  return timingSafeEqualText(hashHex, expectedHashHex);
}

async function createSessionToken(secret, extraPayload = {}, ttlSec = SESSION_TTL_SEC) {
  const payloadObj = {
    role: "teacher",
    ...extraPayload,
    exp: Math.floor(Date.now() / 1000) + ttlSec,
    jti: crypto.randomUUID()
  };
  const payloadB64 = toBase64Url(textEncoder.encode(JSON.stringify(payloadObj)));
  const key = await importHmacKey(secret);
  const sig = await crypto.subtle.sign("HMAC", key, textEncoder.encode(payloadB64));
  return `${payloadB64}.${toBase64Url(sig)}`;
}

async function verifySessionToken(token, secret, expectedRole = "teacher") {
  if (!token || !secret || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return null;

  try {
    const key = await importHmacKey(secret);
    const expectedSig = await crypto.subtle.sign("HMAC", key, textEncoder.encode(payloadB64));
    const expectedB64 = toBase64Url(expectedSig);
    const sigMatch = await timingSafeEqualText(sigB64, expectedB64);
    if (!sigMatch) return null;

    const payloadBytes = fromBase64Url(payloadB64);
    const payload = JSON.parse(new TextDecoder().decode(payloadBytes));
    if (payload.role !== expectedRole) return null;
    if (typeof payload.exp !== "number" || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

function getCookie(request, name) {
  const header = request.headers.get("Cookie") || "";
  const pairs = header.split(";");
  for (const pair of pairs) {
    const idx = pair.indexOf("=");
    if (idx === -1) continue;
    const k = pair.slice(0, idx).trim();
    if (k === name) return pair.slice(idx + 1).trim();
  }
  return null;
}

function buildSessionCookieHeader(token, isHttps, maxAgeSec, cookieName = COOKIE_NAME) {
  const parts = [
    `${cookieName}=${token}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Strict",
    `Max-Age=${maxAgeSec}`
  ];
  if (isHttps) parts.push("Secure");
  return parts.join("; ");
}

function normalizeSecretPath(raw) {
  const trimmed = String(raw || "").trim();
  if (!trimmed || trimmed === "/") return "";
  const withSlash = trimmed.startsWith("/") ? trimmed : "/" + trimmed;
  return withSlash.replace(/\/+$/, "");
}

function slugifyName(name) {
  return (
    String(name || "")
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 64) || "etudiant-local"
  );
}

function securityHeaders(extra = {}) {
  return {
    "Content-Security-Policy":
      "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
    ...extra
  };
}

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: securityHeaders({
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders
    })
  });
}

async function readJsonBody(request, maxBytes = 256 * 1024) {
  const lenHeader = request.headers.get("Content-Length");
  if (lenHeader && Number(lenHeader) > maxBytes) {
    throw new HttpError(413, "Payload trop volumineux.");
  }
  const reader = request.body && request.body.getReader ? request.body.getReader() : null;
  if (!reader) return {};
  const chunks = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      throw new HttpError(413, "Payload trop volumineux.");
    }
    chunks.push(value);
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) {
    merged.set(c, offset);
    offset += c.byteLength;
  }
  const raw = new TextDecoder().decode(merged).trim();
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    throw new HttpError(400, "JSON invalide.");
  }
}

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

/* ==========================================================================
   Anti-brute-force (D1)
   ========================================================================== */

async function getClientIpHash(request, env) {
  const ip = request.headers.get("CF-Connecting-IP") || request.headers.get("X-Forwarded-For") || "local";
  return sha256Hex(`${ip}::${env.SESSION_SECRET || "salt"}`);
}

async function checkLoginRateLimit(env, ipHash) {
  const row = await env.DB.prepare(
    "SELECT fail_count, window_start FROM login_rate_limits WHERE ip_hash = ?"
  )
    .bind(ipHash)
    .first();

  if (!row) return { blocked: false };
  const now = Date.now();
  if (now - Number(row.window_start) > LOGIN_WINDOW_MS) {
    await env.DB.prepare("DELETE FROM login_rate_limits WHERE ip_hash = ?").bind(ipHash).run();
    return { blocked: false };
  }
  if (Number(row.fail_count) >= MAX_LOGIN_FAILS) {
    const waitMin = Math.max(1, Math.ceil((LOGIN_WINDOW_MS - (now - Number(row.window_start))) / 60000));
    return { blocked: true, waitMin };
  }
  return { blocked: false };
}

async function recordLoginFailure(env, ipHash) {
  const now = Date.now();
  const row = await env.DB.prepare(
    "SELECT fail_count, window_start FROM login_rate_limits WHERE ip_hash = ?"
  )
    .bind(ipHash)
    .first();

  if (!row || now - Number(row.window_start) > LOGIN_WINDOW_MS) {
    await env.DB.prepare(
      "INSERT OR REPLACE INTO login_rate_limits (ip_hash, fail_count, window_start) VALUES (?, 1, ?)"
    )
      .bind(ipHash, now)
      .run();
  } else {
    await env.DB.prepare(
      "UPDATE login_rate_limits SET fail_count = fail_count + 1 WHERE ip_hash = ?"
    )
      .bind(ipHash)
      .run();
  }
}

async function clearLoginFailures(env, ipHash) {
  await env.DB.prepare("DELETE FROM login_rate_limits WHERE ip_hash = ?").bind(ipHash).run();
}

/* ==========================================================================
   Helpers D1 - Lecture / écriture étudiants & questions
   ========================================================================== */

async function fetchQuestionOverrides(env) {
  const { results } = await env.DB.prepare(
    "SELECT id, action, domain, notion, q, options_json, answer, explanation FROM question_overrides ORDER BY id ASC"
  ).all();

  const updated = {};
  const added = [];
  const deletedIds = [];

  for (const row of results || []) {
    if (row.action === "delete") {
      deletedIds.push(Number(row.id));
    } else if (row.action === "upsert") {
      const obj = {
        id: Number(row.id),
        domain: row.domain,
        notion: row.notion || "Général",
        q: row.q,
        options: JSON.parse(row.options_json || "[]"),
        answer: Number(row.answer),
        explanation: row.explanation || ""
      };
      if (obj.id <= STATIC_MAX_QUESTION_ID) {
        updated[obj.id] = obj;
      } else {
        added.push(obj);
      }
    }
  }

  return { updated, added, deletedIds };
}

function hydrateStudentRecords(studentsRows, answersRows, bestRows, attemptsRows) {
  const map = {};
  for (const s of studentsRows || []) {
    map[s.id] = {
      id: s.id,
      username: s.username || null,
      firstName: s.first_name || null,
      lastName: s.last_name || null,
      name: s.name,
      isDemo: Boolean(s.is_demo),
      lastActivity: s.last_activity || null,
      bestDomainScores: {},
      questionResults: {},
      attempts: []
    };
  }

  for (const a of answersRows || []) {
    if (!map[a.student_id]) continue;
    map[a.student_id].questionResults[a.question_id] = {
      lastAnswer: a.last_answer === null ? null : Number(a.last_answer),
      isCorrect: Boolean(a.is_correct),
      attempts: Number(a.attempts),
      wrongCount: Number(a.wrong_count),
      lastAt: a.last_at
    };
  }

  for (const b of bestRows || []) {
    if (!map[b.student_id]) continue;
    map[b.student_id].bestDomainScores[b.domain_id] = Number(b.best_score);
  }

  for (const att of attemptsRows || []) {
    if (!map[att.student_id]) continue;
    if (map[att.student_id].attempts.length < 50) {
      map[att.student_id].attempts.push({
        id: att.id,
        date: att.date,
        type: att.type,
        domainId: att.domain_id,
        title: att.title,
        scorePct: Number(att.score_pct),
        correctCount: Number(att.correct_count),
        total: Number(att.total),
        elapsedSec: Number(att.elapsed_sec)
      });
    }
  }

  return map;
}

async function fetchAllStudentsWithDetails(env) {
  const [studentsRes, answersRes, bestRes, attemptsRes] = await env.DB.batch([
    env.DB.prepare("SELECT id, username, first_name, last_name, name, is_demo, last_activity FROM students ORDER BY last_activity DESC"),
    env.DB.prepare("SELECT student_id, question_id, last_answer, is_correct, attempts, wrong_count, last_at FROM student_answers"),
    env.DB.prepare("SELECT student_id, domain_id, best_score FROM student_best_scores"),
    env.DB.prepare("SELECT id, student_id, date, type, domain_id, title, score_pct, correct_count, total, elapsed_sec FROM attempts ORDER BY date DESC")
  ]);

  return hydrateStudentRecords(studentsRes.results, answersRes.results, bestRes.results, attemptsRes.results);
}

async function fetchSingleStudentWithDetails(env, studentId) {
  const [studentsRes, answersRes, bestRes, attemptsRes] = await env.DB.batch([
    env.DB.prepare("SELECT id, username, first_name, last_name, name, is_demo, last_activity FROM students WHERE id = ?").bind(studentId),
    env.DB.prepare("SELECT student_id, question_id, last_answer, is_correct, attempts, wrong_count, last_at FROM student_answers WHERE student_id = ?").bind(studentId),
    env.DB.prepare("SELECT student_id, domain_id, best_score FROM student_best_scores WHERE student_id = ?").bind(studentId),
    env.DB.prepare("SELECT id, student_id, date, type, domain_id, title, score_pct, correct_count, total, elapsed_sec FROM attempts WHERE student_id = ? ORDER BY date DESC LIMIT 50").bind(studentId)
  ]);

  const map = hydrateStudentRecords(studentsRes.results, answersRes.results, bestRes.results, attemptsRes.results);
  return map[studentId] || null;
}

function validateStudentName(name) {
  const clean = String(name || "").trim().replace(/\s+/g, " ");
  if (!clean || clean.length > 80) {
    throw new HttpError(400, "Nom d'étudiant invalide (1 à 80 caractères).");
  }
  return clean;
}

function validateUsername(raw) {
  const clean = String(raw || "").trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,32}$/.test(clean)) {
    throw new HttpError(400, "Nom d'utilisateur invalide (3 à 32 caractères : lettres, chiffres, ., _, -).");
  }
  return clean;
}

function validatePin(raw) {
  const clean = String(raw || "").trim();
  if (!/^\d{4}$/.test(clean)) {
    throw new HttpError(400, "Le code PIN doit contenir exactement 4 chiffres.");
  }
  return clean;
}

function validatePersonName(raw, label) {
  const clean = String(raw || "").trim().replace(/\s+/g, " ");
  if (!clean || clean.length > 40) {
    throw new HttpError(400, `${label} invalide (1 à 40 caractères).`);
  }
  return clean;
}

function validateAnswerIndex(val) {
  if (val === null || val === undefined) return null;
  const n = Number(val);
  if (!Number.isInteger(n) || n < 0 || n > 3) {
    throw new HttpError(400, "Index de réponse invalide.");
  }
  return n;
}

async function getStudentSessionSecret(env) {
  if (!env.SESSION_SECRET) {
    throw new HttpError(503, "Configuration serveur incomplète (SESSION_SECRET manquant).");
  }
  return env.SESSION_SECRET;
}

async function requireStudentSession(request, env) {
  const secret = await getStudentSessionSecret(env);
  const token = getCookie(request, STUDENT_COOKIE_NAME);
  const payload = await verifySessionToken(token, secret, "student");
  if (!payload || !payload.sub) {
    throw new HttpError(401, "Connexion étudiant requise.");
  }
  const row = await env.DB.prepare("SELECT id, username, first_name, last_name, name FROM students WHERE id = ?")
    .bind(payload.sub)
    .first();
  if (!row) {
    throw new HttpError(401, "Session étudiant expirée ou introuvable.");
  }
  return row;
}

async function handleStudentRegister(request, env, isHttps) {
  const secret = await getStudentSessionSecret(env);
  const body = await readJsonBody(request, 8 * 1024);
  const username = validateUsername(body.username);
  const pin = validatePin(body.pin);
  const firstName = validatePersonName(body.firstName, "Prénom");
  const lastName = validatePersonName(body.lastName, "Nom");
  const fullName = `${firstName} ${lastName}`;

  const existing = await env.DB.prepare("SELECT id FROM students WHERE username = ?").bind(username).first();
  if (existing) {
    return jsonResponse({ error: "Ce nom d'utilisateur est déjà utilisé." }, 409);
  }

  const studentId = `stu_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;
  const { saltHex, hashHex } = await hashPin(pin);
  const now = new Date().toISOString();

  await env.DB.prepare(
    `INSERT INTO students (id, username, first_name, last_name, name, pin_hash, pin_salt, is_demo, last_activity, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, ?)`
  )
    .bind(studentId, username, firstName, lastName, fullName, hashHex, saltHex, now, now)
    .run();

  const token = await createSessionToken(secret, { role: "student", sub: studentId, username }, STUDENT_SESSION_TTL_SEC);
  const student = await fetchSingleStudentWithDetails(env, studentId);

  return jsonResponse(
    { ok: true, student },
    201,
    { "Set-Cookie": buildSessionCookieHeader(token, isHttps, STUDENT_SESSION_TTL_SEC, STUDENT_COOKIE_NAME) }
  );
}

async function handleStudentLogin(request, env, isHttps) {
  const secret = await getStudentSessionSecret(env);
  const body = await readJsonBody(request, 8 * 1024);
  const username = validateUsername(body.username);
  const pin = validatePin(body.pin);

  const ipHash = `student_ip::${await getClientIpHash(request, env)}`;
  const userHash = `student_user::${await sha256Hex(`${username}::${secret}`)}`;

  const [ipLimit, userLimit] = await Promise.all([
    checkLoginRateLimit(env, ipHash),
    checkLoginRateLimit(env, userHash)
  ]);
  if (ipLimit.blocked || userLimit.blocked) {
    const waitMin = Math.max(ipLimit.waitMin || 0, userLimit.waitMin || 0);
    return jsonResponse(
      { error: `Trop de tentatives. Réessayez dans ${waitMin} minute(s).` },
      429
    );
  }

  const row = await env.DB.prepare(
    "SELECT id, username, pin_hash, pin_salt FROM students WHERE username = ?"
  )
    .bind(username)
    .first();

  const pinOk = row ? await verifyPin(pin, row.pin_salt, row.pin_hash) : false;
  if (!row || !pinOk) {
    await Promise.all([recordLoginFailure(env, ipHash), recordLoginFailure(env, userHash)]);
    return jsonResponse({ error: "Nom d'utilisateur ou code PIN incorrect." }, 401);
  }

  await Promise.all([clearLoginFailures(env, ipHash), clearLoginFailures(env, userHash)]);
  const token = await createSessionToken(secret, { role: "student", sub: row.id, username: row.username }, STUDENT_SESSION_TTL_SEC);
  const student = await fetchSingleStudentWithDetails(env, row.id);

  return jsonResponse(
    { ok: true, student },
    200,
    { "Set-Cookie": buildSessionCookieHeader(token, isHttps, STUDENT_SESSION_TTL_SEC, STUDENT_COOKIE_NAME) }
  );
}

async function handleStudentSingleAnswer(request, env) {
  const authStudent = await requireStudentSession(request, env);
  const body = await readJsonBody(request, 16 * 1024);
  const studentId = authStudent.id;
  const qId = Number(body.questionId);
  if (!Number.isInteger(qId) || qId < 1 || qId > 100000) {
    throw new HttpError(400, "Identifiant de question invalide.");
  }
  const userAnswer = validateAnswerIndex(body.userAnswer);
  const isCorrect = body.isCorrect ? 1 : 0;
  const now = new Date().toISOString();

  await env.DB.batch([
    env.DB.prepare(
      `UPDATE students SET last_activity = ? WHERE id = ?`
    ).bind(now, studentId),
    env.DB.prepare(
      `INSERT INTO student_answers (student_id, question_id, last_answer, is_correct, attempts, wrong_count, last_at)
       VALUES (?, ?, ?, ?, 1, ?, ?)
       ON CONFLICT(student_id, question_id) DO UPDATE SET
         last_answer = excluded.last_answer,
         is_correct = excluded.is_correct,
         attempts = student_answers.attempts + 1,
         wrong_count = student_answers.wrong_count + excluded.wrong_count,
         last_at = excluded.last_at`
    ).bind(studentId, qId, userAnswer, isCorrect, isCorrect ? 0 : 1, now)
  ]);

  return jsonResponse({ ok: true, studentId });
}

async function handleStudentSession(request, env) {
  const authStudent = await requireStudentSession(request, env);
  const body = await readJsonBody(request, 128 * 1024);
  const studentId = authStudent.id;
  const items = Array.isArray(body.items) ? body.items : [];
  if (items.length === 0 || items.length > 250) {
    throw new HttpError(400, "Liste de réponses invalide.");
  }

  const now = new Date().toISOString();
  const type = ["domain", "exam", "wrong", "custom"].includes(body.type) ? body.type : "domain";
  const domainId = typeof body.domainId === "string" ? body.domainId.slice(0, 24) : null;
  const title = String(body.title || "Session QCM").trim().slice(0, 160);
  const scorePct = Math.max(0, Math.min(100, Math.round(Number(body.scorePct) || 0)));
  const correctCount = Math.max(0, Math.min(items.length, Math.round(Number(body.correctCount) || 0)));
  const elapsedSec = Math.max(0, Math.min(86400, Math.round(Number(body.elapsedSec) || 0)));
  const attemptId = `att_${crypto.randomUUID()}`;

  const statements = [
    env.DB.prepare(
      `UPDATE students SET last_activity = ? WHERE id = ?`
    ).bind(now, studentId),
    env.DB.prepare(
      `INSERT INTO attempts (id, student_id, date, type, domain_id, title, score_pct, correct_count, total, elapsed_sec)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(attemptId, studentId, now, type, domainId, title, scorePct, correctCount, items.length, elapsedSec)
  ];

  if (type === "domain" && domainId && VALID_DOMAINS.has(domainId)) {
    statements.push(
      env.DB.prepare(
        `INSERT INTO student_best_scores (student_id, domain_id, best_score, updated_at)
         VALUES (?, ?, ?, ?)
         ON CONFLICT(student_id, domain_id) DO UPDATE SET
           best_score = CASE WHEN excluded.best_score > student_best_scores.best_score THEN excluded.best_score ELSE student_best_scores.best_score END,
           updated_at = excluded.updated_at`
      ).bind(studentId, domainId, scorePct, now)
    );
  }

  for (const item of items) {
    if (item.alreadyRecordedLive) continue;
    const qId = Number(item.qId);
    if (!Number.isInteger(qId) || qId < 1 || qId > 100000) continue;
    const userAnswer = validateAnswerIndex(item.userAnswer);
    const isCorrect = item.isCorrect ? 1 : 0;

    statements.push(
      env.DB.prepare(
        `INSERT INTO student_answers (student_id, question_id, last_answer, is_correct, attempts, wrong_count, last_at)
         VALUES (?, ?, ?, ?, 1, ?, ?)
         ON CONFLICT(student_id, question_id) DO UPDATE SET
           last_answer = excluded.last_answer,
           is_correct = excluded.is_correct,
           attempts = student_answers.attempts + 1,
           wrong_count = student_answers.wrong_count + excluded.wrong_count,
           last_at = excluded.last_at`
      ).bind(studentId, qId, userAnswer, isCorrect, isCorrect ? 0 : 1, now)
    );
  }

  await env.DB.batch(statements);
  return jsonResponse({ ok: true, studentId, attemptId });
}

/* ==========================================================================
   Routes Prof authentifiées
   ========================================================================== */

async function requireTeacherSession(request, env) {
  if (!env.SESSION_SECRET) {
    throw new HttpError(503, "Configuration serveur incomplète (SESSION_SECRET manquant).");
  }
  const token = getCookie(request, COOKIE_NAME);
  const payload = await verifySessionToken(token, env.SESSION_SECRET, "teacher");
  if (!payload) {
    throw new HttpError(401, "Session enseignant requise.");
  }
}

async function handleTeacherLogin(request, env, isHttps) {
  const teacherPath = normalizeSecretPath(env.TEACHER_PATH);
  if (!teacherPath || !env.TEACHER_PASSWORD || !env.SESSION_SECRET) {
    console.error(JSON.stringify({ message: "missing teacher secrets" }));
    throw new HttpError(503, "Secrets enseignant non configurés côté Cloudflare.");
  }

  const ipHash = await getClientIpHash(request, env);
  const limit = await checkLoginRateLimit(env, ipHash);
  if (limit.blocked) {
    return jsonResponse(
      { error: `Trop de tentatives. Réessayez dans ${limit.waitMin} minute(s).` },
      429
    );
  }

  const body = await readJsonBody(request, 8 * 1024);
  const providedPath = normalizeSecretPath(body.path);
  const providedPassword = String(body.password || "");

  const [pathOk, passOk] = await Promise.all([
    timingSafeEqualText(providedPath, teacherPath),
    timingSafeEqualText(providedPassword, env.TEACHER_PASSWORD)
  ]);

  if (!pathOk || !passOk) {
    await recordLoginFailure(env, ipHash);
    console.log(JSON.stringify({ message: "teacher login failed", pathMatch: pathOk }));
    return jsonResponse({ error: "Mot de passe incorrect." }, 401);
  }

  await clearLoginFailures(env, ipHash);
  const token = await createSessionToken(env.SESSION_SECRET, { role: "teacher" }, SESSION_TTL_SEC);
  console.log(JSON.stringify({ message: "teacher login success" }));

  return jsonResponse(
    { ok: true },
    200,
    { "Set-Cookie": buildSessionCookieHeader(token, isHttps, SESSION_TTL_SEC) }
  );
}

async function handleTeacherImport(request, env) {
  const body = await readJsonBody(request, 512 * 1024);
  const studentsList = Array.isArray(body.students) ? body.students : [];
  if (studentsList.length === 0 || studentsList.length > 100) {
    throw new HttpError(400, "Format d'import invalide.");
  }

  const statements = [];
  let importedCount = 0;

  for (const incoming of studentsList) {
    if (!incoming || !incoming.name) continue;
    const cleanName = validateStudentName(incoming.name);
    const id = slugifyName(cleanName);
    const lastAct = typeof incoming.lastActivity === "string" ? incoming.lastActivity : new Date().toISOString();
    const isDemo = incoming.isDemo ? 1 : 0;

    statements.push(
      env.DB.prepare(
        `INSERT INTO students (id, name, is_demo, last_activity, created_at)
         VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           name = excluded.name,
           is_demo = excluded.is_demo,
           last_activity = CASE WHEN students.last_activity IS NULL OR excluded.last_activity > students.last_activity THEN excluded.last_activity ELSE students.last_activity END`
      ).bind(id, cleanName, isDemo, lastAct, lastAct)
    );

    const qr = incoming.questionResults || {};
    for (const [qIdStr, rec] of Object.entries(qr)) {
      const qId = Number(qIdStr);
      if (!Number.isInteger(qId) || qId < 1) continue;
      const ans = validateAnswerIndex(rec.lastAnswer);
      const isOk = rec.isCorrect ? 1 : 0;
      const att = Math.max(1, Number(rec.attempts) || 1);
      const wc = Math.max(0, Number(rec.wrongCount) || (isOk ? 0 : 1));
      const ts = typeof rec.lastAt === "string" ? rec.lastAt : lastAct;

      statements.push(
        env.DB.prepare(
          `INSERT INTO student_answers (student_id, question_id, last_answer, is_correct, attempts, wrong_count, last_at)
           VALUES (?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(student_id, question_id) DO UPDATE SET
             last_answer = CASE WHEN excluded.last_at >= student_answers.last_at THEN excluded.last_answer ELSE student_answers.last_answer END,
             is_correct = CASE WHEN excluded.last_at >= student_answers.last_at THEN excluded.is_correct ELSE student_answers.is_correct END,
             attempts = MAX(student_answers.attempts, excluded.attempts),
             wrong_count = MAX(student_answers.wrong_count, excluded.wrong_count),
             last_at = CASE WHEN excluded.last_at >= student_answers.last_at THEN excluded.last_at ELSE student_answers.last_at END`
        ).bind(id, qId, ans, isOk, att, wc, ts)
      );
    }

    const bests = incoming.bestDomainScores || {};
    for (const [dId, score] of Object.entries(bests)) {
      if (!VALID_DOMAINS.has(dId)) continue;
      const s = Math.max(0, Math.min(100, Math.round(Number(score) || 0)));
      statements.push(
        env.DB.prepare(
          `INSERT INTO student_best_scores (student_id, domain_id, best_score, updated_at)
           VALUES (?, ?, ?, ?)
           ON CONFLICT(student_id, domain_id) DO UPDATE SET
             best_score = MAX(student_best_scores.best_score, excluded.best_score),
             updated_at = excluded.updated_at`
        ).bind(id, dId, s, lastAct)
      );
    }

    for (const a of (incoming.attempts || []).slice(0, 50)) {
      const aId = String(a.id || `imp_${crypto.randomUUID()}`).slice(0, 80);
      statements.push(
        env.DB.prepare(
          `INSERT OR IGNORE INTO attempts (id, student_id, date, type, domain_id, title, score_pct, correct_count, total, elapsed_sec)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(
          aId,
          id,
          typeof a.date === "string" ? a.date : lastAct,
          String(a.type || "domain").slice(0, 20),
          a.domainId ? String(a.domainId).slice(0, 16) : null,
          String(a.title || "Session").slice(0, 160),
          Math.max(0, Math.min(100, Math.round(Number(a.scorePct) || 0))),
          Math.max(0, Math.round(Number(a.correctCount) || 0)),
          Math.max(0, Math.round(Number(a.total) || 0)),
          Math.max(0, Math.round(Number(a.elapsedSec) || 0))
        )
      );
    }

    importedCount++;
  }

  // Exécuter par lots raisonnables pour D1
  const BATCH_SIZE = 80;
  for (let i = 0; i < statements.length; i += BATCH_SIZE) {
    await env.DB.batch(statements.slice(i, i + BATCH_SIZE));
  }

  return jsonResponse({ ok: true, importedCount });
}

async function handleTeacherSaveQuestion(request, env) {
  const body = await readJsonBody(request, 32 * 1024);
  const domain = String(body.domain || "").trim();
  if (!VALID_DOMAINS.has(domain)) {
    throw new HttpError(400, "Domaine invalide.");
  }
  const q = String(body.q || "").trim();
  const options = Array.isArray(body.options) ? body.options.map(o => String(o || "").trim()) : [];
  const answer = Number(body.answer);
  if (!q || options.length !== 4 || options.some(o => !o) || !Number.isInteger(answer) || answer < 0 || answer > 3) {
    throw new HttpError(400, "Énoncé, 4 propositions et index de réponse (0-3) requis.");
  }
  const notion = String(body.notion || "").trim().slice(0, 120) || "Général";
  const explanation = String(body.explanation || "").trim();
  const now = new Date().toISOString();

  let id = Number(body.id);
  if (body.isNew || !Number.isInteger(id) || id < 1) {
    const row = await env.DB.prepare("SELECT MAX(id) AS max_id FROM question_overrides").first();
    const maxOverride = row && row.max_id ? Number(row.max_id) : STATIC_MAX_QUESTION_ID;
    id = Math.max(STATIC_MAX_QUESTION_ID, maxOverride) + 1;
  }

  await env.DB.prepare(
    `INSERT OR REPLACE INTO question_overrides (id, action, domain, notion, q, options_json, answer, explanation, updated_at)
     VALUES (?, 'upsert', ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(id, domain, notion, q, JSON.stringify(options), answer, explanation, now)
    .run();

  return jsonResponse({
    ok: true,
    question: { id, domain, notion, q, options, answer, explanation }
  });
}

/* ==========================================================================
   Routeur principal Worker
   ========================================================================== */

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;
    const method = request.method.toUpperCase();
    const isHttps = url.protocol === "https:";

    try {
      // 1. Routes API
      if (pathname.startsWith("/api/")) {
        // API étudiant / publique
        if (method === "GET" && pathname === "/api/questions/overrides") {
          const overrides = await fetchQuestionOverrides(env);
          return jsonResponse(overrides);
        }
        if (method === "POST" && pathname === "/api/student/register") {
          return await handleStudentRegister(request, env, isHttps);
        }
        if (method === "POST" && pathname === "/api/student/login") {
          return await handleStudentLogin(request, env, isHttps);
        }
        if (method === "POST" && pathname === "/api/student/logout") {
          return jsonResponse(
            { ok: true },
            200,
            { "Set-Cookie": buildSessionCookieHeader("", isHttps, 0, STUDENT_COOKIE_NAME) }
          );
        }
        if (method === "GET" && pathname === "/api/student/me") {
          const authStudent = await requireStudentSession(request, env);
          const student = await fetchSingleStudentWithDetails(env, authStudent.id);
          return jsonResponse({ authenticated: true, student });
        }
        if (method === "POST" && pathname === "/api/student/answer") {
          return await handleStudentSingleAnswer(request, env);
        }
        if (method === "POST" && pathname === "/api/student/session") {
          return await handleStudentSession(request, env);
        }

        // Auth prof
        if (method === "POST" && pathname === "/api/teacher/login") {
          return await handleTeacherLogin(request, env, isHttps);
        }
        if (method === "POST" && pathname === "/api/teacher/logout") {
          return jsonResponse(
            { ok: true },
            200,
            { "Set-Cookie": buildSessionCookieHeader("", isHttps, 0) }
          );
        }

        // Toutes les autres routes /api/teacher/* nécessitent un cookie de session valide
        if (pathname.startsWith("/api/teacher/")) {
          await requireTeacherSession(request, env);

          if (method === "GET" && pathname === "/api/teacher/me") {
            return jsonResponse({ authenticated: true });
          }

          if (method === "GET" && pathname === "/api/teacher/students") {
            const students = await fetchAllStudentsWithDetails(env);
            const overrides = await fetchQuestionOverrides(env);
            return jsonResponse({ students, questionOverrides: overrides });
          }

          if (method === "DELETE" && pathname.startsWith("/api/teacher/students/")) {
            const studentId = decodeURIComponent(pathname.slice("/api/teacher/students/".length)).trim();
            if (!studentId) throw new HttpError(400, "ID étudiant manquant.");
            await env.DB.batch([
              env.DB.prepare("DELETE FROM student_answers WHERE student_id = ?").bind(studentId),
              env.DB.prepare("DELETE FROM student_best_scores WHERE student_id = ?").bind(studentId),
              env.DB.prepare("DELETE FROM attempts WHERE student_id = ?").bind(studentId),
              env.DB.prepare("DELETE FROM students WHERE id = ?").bind(studentId)
            ]);
            return jsonResponse({ ok: true });
          }

          if (method === "DELETE" && pathname === "/api/teacher/demo") {
            await env.DB.batch([
              env.DB.prepare("DELETE FROM student_answers WHERE student_id IN (SELECT id FROM students WHERE is_demo = 1)"),
              env.DB.prepare("DELETE FROM student_best_scores WHERE student_id IN (SELECT id FROM students WHERE is_demo = 1)"),
              env.DB.prepare("DELETE FROM attempts WHERE student_id IN (SELECT id FROM students WHERE is_demo = 1)"),
              env.DB.prepare("DELETE FROM students WHERE is_demo = 1")
            ]);
            return jsonResponse({ ok: true });
          }

          if (method === "POST" && pathname === "/api/teacher/import") {
            return await handleTeacherImport(request, env);
          }

          if (method === "POST" && pathname === "/api/teacher/questions") {
            return await handleTeacherSaveQuestion(request, env);
          }

          if (method === "POST" && pathname === "/api/teacher/questions/reset") {
            await env.DB.prepare("DELETE FROM question_overrides").run();
            return jsonResponse({ ok: true });
          }

          if (method === "DELETE" && pathname.startsWith("/api/teacher/questions/")) {
            const qId = Number(pathname.slice("/api/teacher/questions/".length));
            if (!Number.isInteger(qId) || qId < 1) throw new HttpError(400, "ID question invalide.");
            const now = new Date().toISOString();
            await env.DB.prepare(
              `INSERT OR REPLACE INTO question_overrides (id, action, domain, notion, q, options_json, answer, explanation, updated_at)
               VALUES (?, 'delete', NULL, NULL, NULL, NULL, NULL, NULL, ?)`
            )
              .bind(qId, now)
              .run();
            return jsonResponse({ ok: true });
          }
        }

        return jsonResponse({ error: "Route introuvable." }, 404);
      }

      // 2. Route secrète Espace prof (vérifiée en temps constant ; 404 pour toute autre URL)
      const teacherPath = normalizeSecretPath(env.TEACHER_PATH);
      if (teacherPath && method === "GET") {
        const cleanPathname = pathname.replace(/\/+$/, "") || "/";
        if (await timingSafeEqualText(cleanPathname, teacherPath)) {
          return new Response(renderTeacherHtml(teacherPath), {
            status: 200,
            headers: securityHeaders({
              "Content-Type": "text/html; charset=utf-8",
              "Cache-Control": "no-store",
              "X-Robots-Tag": "noindex, nofollow"
            })
          });
        }
        if (await timingSafeEqualText(cleanPathname, `${teacherPath}/app.js`)) {
          return new Response(TEACHER_APP_JS, {
            status: 200,
            headers: securityHeaders({
              "Content-Type": "application/javascript; charset=utf-8",
              "Cache-Control": "no-store",
              "X-Robots-Tag": "noindex, nofollow"
            })
          });
        }
      }

      // 3. Assets statiques publics (si non interceptés avant par Workers Static Assets)
      if (env.ASSETS) {
        const assetRes = await env.ASSETS.fetch(request);
        if (assetRes.status !== 404) {
          return assetRes;
        }
      }

      return new Response("Page introuvable.", {
        status: 404,
        headers: securityHeaders({ "Content-Type": "text/plain; charset=utf-8" })
      });
    } catch (err) {
      if (err instanceof HttpError) {
        return jsonResponse({ error: err.message }, err.status);
      }
      console.error(
        JSON.stringify({
          message: "unhandled worker error",
          path: pathname,
          method,
          error: err instanceof Error ? err.message : String(err)
        })
      );
      return jsonResponse({ error: "Erreur interne du serveur." }, 500);
    }
  }
};

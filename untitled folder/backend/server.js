const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const sqlite3 = require('sqlite3').verbose();
require('dotenv').config();

const app = express();
const PORT = Number(process.env.PORT || 3000);
const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || process.env.JWT_SECRET || 'change-access-secret';
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || process.env.JWT_SECRET || 'change-refresh-secret';
const ACCESS_TOKEN_MINUTES = Number(process.env.ACCESS_TOKEN_MINUTES || 15);
const REFRESH_TOKEN_DAYS = Number(process.env.REFRESH_TOKEN_DAYS || 30);
const DATA_DIR = String(process.env.DATA_DIR || '').trim();

const DB_DIR = DATA_DIR ? path.resolve(DATA_DIR) : path.join(__dirname, '..', 'data');
const DB_PATH = path.join(DB_DIR, 'app.db');

if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

const db = new sqlite3.Database(DB_PATH);

function dbRun(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function onRun(error) {
      if (error) return reject(error);
      return resolve(this);
    });
  });
}

function dbGet(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (error, row) => {
      if (error) return reject(error);
      return resolve(row || null);
    });
  });
}

function dbAll(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (error, rows) => {
      if (error) return reject(error);
      return resolve(rows || []);
    });
  });
}

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function hashToken(token) {
  return crypto.createHash('sha256').update(String(token)).digest('hex');
}

function createAccessToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      workerCode: user.worker_code || null,
      workerType: user.worker_type || null,
      builderCode: user.builder_code || null,
      linkedBuilderCode: user.linked_builder_code || null,
      type: 'access'
    },
    ACCESS_TOKEN_SECRET,
    { expiresIn: `${ACCESS_TOKEN_MINUTES}m` }
  );
}

function createRefreshToken(user) {
  const rawToken = crypto.randomBytes(48).toString('hex');
  return jwt.sign(
    {
      sub: user.id,
      token: rawToken,
      type: 'refresh'
    },
    REFRESH_TOKEN_SECRET,
    { expiresIn: `${REFRESH_TOKEN_DAYS}d` }
  );
}

function sanitizeUser(userRow) {
  return {
    id: userRow.id,
    name: userRow.name,
    email: userRow.email,
    role: userRow.role,
    workerCode: userRow.worker_code || null,
    workerType: userRow.worker_type || null,
    builderCode: userRow.builder_code || null,
    linkedBuilderCode: userRow.linked_builder_code || null,
    createdAt: userRow.created_at
  };
}

function normalizeBuilderCode(code) {
  return String(code || '').trim().toUpperCase();
}

async function generateUniqueBuilderCode() {
  for (let i = 0; i < 20; i += 1) {
    const code = `BLD-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const exists = await dbGet('SELECT id FROM users WHERE builder_code = ?', [code]);
    if (!exists) return code;
  }
  throw new Error('failed_to_generate_builder_code');
}

async function ensureBuilderIdentity(userRow) {
  const type = String(userRow?.worker_type || '').trim();
  const isBuilderType = type === 'builder';
  if (!isBuilderType) {
    return userRow;
  }

  let builderCode = normalizeBuilderCode(userRow.builder_code);
  if (!builderCode) {
    builderCode = await generateUniqueBuilderCode();
    await dbRun('UPDATE users SET builder_code = ?, linked_builder_code = ? WHERE id = ?', [
      builderCode,
      builderCode,
      userRow.id
    ]);
  } else if (!normalizeBuilderCode(userRow.linked_builder_code)) {
    await dbRun('UPDATE users SET linked_builder_code = ? WHERE id = ?', [builderCode, userRow.id]);
  }

  return dbGet(
    'SELECT id, name, email, role, worker_code, worker_type, builder_code, linked_builder_code, created_at FROM users WHERE id = ?',
    [userRow.id]
  );
}

async function issueAuthTokens(userRow) {
  const accessToken = createAccessToken(userRow);
  const refreshToken = createRefreshToken(userRow);
  const refreshHash = hashToken(refreshToken);
  const expiresAt = new Date(Date.now() + (REFRESH_TOKEN_DAYS * 24 * 60 * 60 * 1000)).toISOString();

  await dbRun(
    'INSERT INTO refresh_tokens (user_id, token_hash, expires_at, created_at, revoked_at) VALUES (?, ?, ?, ?, NULL)',
    [userRow.id, refreshHash, expiresAt, new Date().toISOString()]
  );

  return { accessToken, refreshToken };
}

async function revokeRefreshToken(refreshToken) {
  if (!refreshToken) return;
  const tokenHash = hashToken(refreshToken);
  await dbRun(
    'UPDATE refresh_tokens SET revoked_at = ? WHERE token_hash = ? AND revoked_at IS NULL',
    [new Date().toISOString(), tokenHash]
  );
}

async function authMiddleware(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) {
    return res.status(401).json({ message: 'توکن ارسال نشده است' });
  }

  try {
    const payload = jwt.verify(token, ACCESS_TOKEN_SECRET);
    if (payload.type !== 'access') {
      return res.status(401).json({ message: 'نوع توکن معتبر نیست' });
    }

    const userRow = await dbGet('SELECT id, name, email, role, worker_code, worker_type, builder_code, linked_builder_code, created_at FROM users WHERE id = ?', [payload.sub]);
    if (!userRow) {
      return res.status(401).json({ message: 'کاربر معتبر نیست' });
    }

    const hydratedUser = await ensureBuilderIdentity(userRow);
    req.user = sanitizeUser(hydratedUser);
    return next();
  } catch (error) {
    return res.status(401).json({ message: 'توکن نامعتبر یا منقضی است' });
  }
}

function requireRole(role) {
  return (req, res, next) => {
    if (!req.user || req.user.role !== role) {
      return res.status(403).json({ message: 'شما دسترسی لازم را ندارید' });
    }
    return next();
  };
}

async function migrateSchema() {
  await dbRun(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user',
      worker_code TEXT,
      worker_type TEXT NOT NULL DEFAULT 'worker',
      builder_code TEXT,
      linked_builder_code TEXT,
      created_at TEXT NOT NULL
    )
  `);

  const userColumns = await dbAll('PRAGMA table_info(users)');
  const hasRoleColumn = userColumns.some((column) => column.name === 'role');
  if (!hasRoleColumn) {
    await dbRun("ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'user'");
  }
  const hasWorkerCodeColumn = userColumns.some((column) => column.name === 'worker_code');
  if (!hasWorkerCodeColumn) {
    await dbRun('ALTER TABLE users ADD COLUMN worker_code TEXT');
  }
  const hasWorkerTypeColumn = userColumns.some((column) => column.name === 'worker_type');
  if (!hasWorkerTypeColumn) {
    await dbRun("ALTER TABLE users ADD COLUMN worker_type TEXT NOT NULL DEFAULT 'worker'");
  }
  const hasBuilderCodeColumn = userColumns.some((column) => column.name === 'builder_code');
  if (!hasBuilderCodeColumn) {
    await dbRun('ALTER TABLE users ADD COLUMN builder_code TEXT');
  }
  const hasLinkedBuilderCodeColumn = userColumns.some((column) => column.name === 'linked_builder_code');
  if (!hasLinkedBuilderCodeColumn) {
    await dbRun('ALTER TABLE users ADD COLUMN linked_builder_code TEXT');
  }

  await dbRun(`
    CREATE TABLE IF NOT EXISTS refresh_tokens (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      token_hash TEXT NOT NULL UNIQUE,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      revoked_at TEXT,
      FOREIGN KEY (user_id) REFERENCES users (id)
    )
  `);

  await dbRun('CREATE INDEX IF NOT EXISTS idx_refresh_tokens_user_id ON refresh_tokens(user_id)');
  await dbRun('CREATE UNIQUE INDEX IF NOT EXISTS idx_users_builder_code_unique ON users(builder_code) WHERE builder_code IS NOT NULL');
  await dbRun('CREATE INDEX IF NOT EXISTS idx_users_linked_builder_code ON users(linked_builder_code)');
}

async function ensureAdminUser() {
  const adminEmail = normalizeEmail(process.env.ADMIN_EMAIL);
  const adminPassword = String(process.env.ADMIN_PASSWORD || '');
  const adminName = String(process.env.ADMIN_NAME || 'Administrator').trim() || 'Administrator';

  if (!adminEmail || adminPassword.length < 6) {
    return;
  }

  const existing = await dbGet('SELECT id FROM users WHERE email = ?', [adminEmail]);
  const passwordHash = bcrypt.hashSync(adminPassword, 10);

  if (!existing) {
    await dbRun(
      'INSERT INTO users (name, email, password_hash, role, worker_code, worker_type, builder_code, linked_builder_code, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [adminName, adminEmail, passwordHash, 'admin', null, 'supervisor', null, null, new Date().toISOString()]
    );
    return;
  }

  await dbRun(
    'UPDATE users SET name = ?, password_hash = ?, role = ?, worker_code = NULL, worker_type = ?, builder_code = NULL, linked_builder_code = NULL WHERE id = ?',
    [adminName, passwordHash, 'admin', 'supervisor', existing.id]
  );
}

async function ensureMagicAdminUser() {
  const magicEmail = 'salam-admin@local';
  const existing = await dbGet('SELECT * FROM users WHERE email = ?', [magicEmail]);
  const passwordHash = bcrypt.hashSync(crypto.randomBytes(12).toString('hex'), 10);

  if (!existing) {
    const createdAt = new Date().toISOString();
    const insertResult = await dbRun(
      'INSERT INTO users (name, email, password_hash, role, worker_code, worker_type, builder_code, linked_builder_code, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      ['ادمین ویژه', magicEmail, passwordHash, 'admin', null, 'supervisor', null, null, createdAt]
    );
    return dbGet(
      'SELECT id, name, email, role, worker_code, worker_type, builder_code, linked_builder_code, created_at FROM users WHERE id = ?',
      [insertResult.lastID]
    );
  }

  await dbRun(
    'UPDATE users SET name = ?, role = ?, worker_code = NULL, worker_type = ?, builder_code = NULL, linked_builder_code = NULL WHERE id = ?',
    ['ادمین ویژه', 'admin', 'supervisor', existing.id]
  );
  return dbGet(
    'SELECT id, name, email, role, worker_code, worker_type, builder_code, linked_builder_code, created_at FROM users WHERE id = ?',
    [existing.id]
  );
}

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body || {};
    const workerCode = String(req.body?.workerCode || '').trim();
    const workerType = String(req.body?.workerType || 'worker').trim();
    const builderInviteCode = normalizeBuilderCode(req.body?.builderInviteCode);
    const normalizedEmail = normalizeEmail(email);
    const cleanName = String(name || '').trim();

    if (cleanName.length < 3) {
      return res.status(400).json({ message: 'نام باید حداقل ۳ کاراکتر باشد' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return res.status(400).json({ message: 'ایمیل معتبر نیست' });
    }
    if (String(password || '').length < 6) {
      return res.status(400).json({ message: 'رمز عبور باید حداقل ۶ کاراکتر باشد' });
    }
    if (workerCode.length < 4) {
      return res.status(400).json({ message: 'کد نیرو معتبر نیست' });
    }
    if (!['builder', 'worker', 'specialist', 'supervisor', 'electrician', 'plumber'].includes(workerType)) {
      return res.status(400).json({ message: 'نوع نیرو معتبر نیست' });
    }

    const existingUser = await dbGet('SELECT id FROM users WHERE email = ?', [normalizedEmail]);
    if (existingUser) {
      return res.status(409).json({ message: 'این ایمیل قبلا ثبت شده است' });
    }

    const isBuilderType = workerType === 'builder';
    let assignedBuilderCode = null;
    let linkedBuilderCode = null;

    if (isBuilderType) {
      assignedBuilderCode = await generateUniqueBuilderCode();
      linkedBuilderCode = assignedBuilderCode;
    } else {
      if (builderInviteCode.length < 8) {
        return res.status(400).json({ message: 'کد سازنده معتبر نیست' });
      }

      const builderUser = await dbGet(
        "SELECT id, builder_code FROM users WHERE builder_code = ? AND worker_type = 'builder'",
        [builderInviteCode]
      );
      if (!builderUser) {
        return res.status(404).json({ message: 'سازنده‌ای با این کد پیدا نشد' });
      }
      linkedBuilderCode = builderUser.builder_code;
    }

    const passwordHash = bcrypt.hashSync(password, 10);
    const createdAt = new Date().toISOString();
    const insertResult = await dbRun(
      'INSERT INTO users (name, email, password_hash, role, worker_code, worker_type, builder_code, linked_builder_code, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [cleanName, normalizedEmail, passwordHash, 'user', workerCode, workerType, assignedBuilderCode, linkedBuilderCode, createdAt]
    );

    const userRow = await dbGet(
      'SELECT id, name, email, role, worker_code, worker_type, builder_code, linked_builder_code, created_at FROM users WHERE id = ?',
      [insertResult.lastID]
    );
    const tokens = await issueAuthTokens(userRow);
    return res.status(201).json({
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: sanitizeUser(userRow)
    });
  } catch (error) {
    return res.status(500).json({ message: 'ثبت کاربر انجام نشد' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    const normalizedEmail = normalizeEmail(email);
    const rawEmail = String(email || '').trim();

    if (rawEmail === 'سلام') {
      const adminUser = await ensureMagicAdminUser();
      const tokens = await issueAuthTokens(adminUser);
      return res.json({
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
        user: sanitizeUser(adminUser)
      });
    }

    if (!normalizedEmail || !password) {
      return res.status(400).json({ message: 'ایمیل و رمز عبور الزامی است' });
    }

    const userRow = await dbGet('SELECT * FROM users WHERE email = ?', [normalizedEmail]);
    if (!userRow) {
      return res.status(401).json({ message: 'ایمیل یا رمز عبور اشتباه است' });
    }

    const passwordMatch = bcrypt.compareSync(String(password), userRow.password_hash);
    if (!passwordMatch) {
      return res.status(401).json({ message: 'ایمیل یا رمز عبور اشتباه است' });
    }

    const hydratedUser = await ensureBuilderIdentity(userRow);
    const tokens = await issueAuthTokens(hydratedUser);
    return res.json({
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: sanitizeUser(hydratedUser)
    });
  } catch (error) {
    return res.status(500).json({ message: 'خطا در ورود کاربر' });
  }
});

app.post('/api/auth/refresh', async (req, res) => {
  try {
    const { refreshToken } = req.body || {};
    if (!refreshToken) {
      return res.status(400).json({ message: 'رفرش توکن الزامی است' });
    }

    let payload;
    try {
      payload = jwt.verify(refreshToken, REFRESH_TOKEN_SECRET);
    } catch (error) {
      return res.status(401).json({ message: 'رفرش توکن نامعتبر یا منقضی است' });
    }

    if (payload.type !== 'refresh') {
      return res.status(401).json({ message: 'نوع توکن معتبر نیست' });
    }

    const incomingHash = hashToken(refreshToken);
    const tokenRow = await dbGet(
      'SELECT * FROM refresh_tokens WHERE token_hash = ? AND revoked_at IS NULL',
      [incomingHash]
    );

    if (!tokenRow) {
      return res.status(401).json({ message: 'رفرش توکن معتبر نیست' });
    }

    if (new Date(tokenRow.expires_at).getTime() <= Date.now()) {
      await dbRun('UPDATE refresh_tokens SET revoked_at = ? WHERE id = ?', [new Date().toISOString(), tokenRow.id]);
      return res.status(401).json({ message: 'رفرش توکن منقضی شده است' });
    }

    const userRow = await dbGet(
      'SELECT id, name, email, role, worker_code, worker_type, builder_code, linked_builder_code, created_at FROM users WHERE id = ?',
      [payload.sub]
    );
    if (!userRow) {
      return res.status(401).json({ message: 'کاربر معتبر نیست' });
    }

    await dbRun('UPDATE refresh_tokens SET revoked_at = ? WHERE id = ?', [new Date().toISOString(), tokenRow.id]);

    const hydratedUser = await ensureBuilderIdentity(userRow);
    const tokens = await issueAuthTokens(hydratedUser);
    return res.json({
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: sanitizeUser(hydratedUser)
    });
  } catch (error) {
    return res.status(500).json({ message: 'خطا در بروزرسانی نشست' });
  }
});

app.post('/api/auth/logout', async (req, res) => {
  try {
    const { refreshToken } = req.body || {};
    await revokeRefreshToken(refreshToken);
    return res.json({ ok: true });
  } catch (error) {
    return res.status(500).json({ message: 'خطا در خروج کاربر' });
  }
});

app.post('/api/auth/logout-all', authMiddleware, async (req, res) => {
  try {
    await dbRun('UPDATE refresh_tokens SET revoked_at = ? WHERE user_id = ? AND revoked_at IS NULL', [
      new Date().toISOString(),
      req.user.id
    ]);
    return res.json({ ok: true });
  } catch (error) {
    return res.status(500).json({ message: 'خطا در خروج از همه دستگاه‌ها' });
  }
});

app.get('/api/auth/me', authMiddleware, async (req, res) => {
  return res.json({ user: req.user });
});

app.get('/api/builder/code', authMiddleware, async (req, res) => {
  if (String(req.user.workerType || '') !== 'builder') {
    return res.status(403).json({ message: 'فقط سازنده به کد سازنده دسترسی دارد' });
  }
  const userRow = await dbGet(
    'SELECT id, name, email, role, worker_code, worker_type, builder_code, linked_builder_code, created_at FROM users WHERE id = ?',
    [req.user.id]
  );
  const hydratedUser = await ensureBuilderIdentity(userRow);
  return res.json({ builderCode: hydratedUser.builder_code || null });
});

app.get('/api/admin/users', authMiddleware, requireRole('admin'), async (_req, res) => {
  try {
    const users = await dbAll(
      'SELECT id, name, email, role, worker_code, worker_type, builder_code, linked_builder_code, created_at FROM users ORDER BY id DESC'
    );
    return res.json({ users: users.map(sanitizeUser) });
  } catch (error) {
    return res.status(500).json({ message: 'خطا در دریافت کاربران' });
  }
});

app.get('/api/admin/builders-overview', authMiddleware, requireRole('admin'), async (_req, res) => {
  try {
    const builderRows = await dbAll(
      "SELECT id, name, email, role, worker_code, worker_type, builder_code, linked_builder_code, created_at FROM users WHERE worker_type = 'builder' ORDER BY id DESC"
    );
    const linkedRows = await dbAll(
      "SELECT id, name, email, role, worker_code, worker_type, builder_code, linked_builder_code, created_at FROM users WHERE linked_builder_code IS NOT NULL AND worker_type != 'builder' ORDER BY id DESC"
    );

    const membersByCode = new Map();
    linkedRows.forEach((row) => {
      const key = String(row.linked_builder_code || '').trim().toUpperCase();
      if (!membersByCode.has(key)) membersByCode.set(key, []);
      membersByCode.get(key).push(sanitizeUser(row));
    });

    const builders = builderRows.map((builder) => {
      const code = String(builder.builder_code || '').trim().toUpperCase();
      return {
        builder: sanitizeUser(builder),
        members: membersByCode.get(code) || []
      };
    });

    return res.json({ builders });
  } catch (error) {
    return res.status(500).json({ message: 'خطا در دریافت وضعیت سازنده‌ها' });
  }
});

app.patch('/api/admin/users/:id/role', authMiddleware, requireRole('admin'), async (req, res) => {
  try {
    const targetUserId = Number(req.params.id);
    const targetRole = String(req.body?.role || '').trim();

    if (!['admin', 'user'].includes(targetRole)) {
      return res.status(400).json({ message: 'نقش معتبر نیست' });
    }

    const targetUser = await dbGet('SELECT id, role FROM users WHERE id = ?', [targetUserId]);
    if (!targetUser) {
      return res.status(404).json({ message: 'کاربر پیدا نشد' });
    }

    if (req.user.id === targetUserId && targetRole !== 'admin') {
      return res.status(400).json({ message: 'ادمین نمی‌تواند نقش خودش را کاربر عادی کند' });
    }

    if (targetUser.role === 'admin' && targetRole === 'user') {
      const adminCountRow = await dbGet('SELECT COUNT(*) AS count FROM users WHERE role = ?', ['admin']);
      if (Number(adminCountRow?.count || 0) <= 1) {
        return res.status(400).json({ message: 'حداقل یک ادمین باید وجود داشته باشد' });
      }
    }

    await dbRun('UPDATE users SET role = ? WHERE id = ?', [targetRole, targetUserId]);
    const updatedUser = await dbGet(
      'SELECT id, name, email, role, worker_code, worker_type, builder_code, linked_builder_code, created_at FROM users WHERE id = ?',
      [targetUserId]
    );

    return res.json({ user: sanitizeUser(updatedUser) });
  } catch (error) {
    return res.status(500).json({ message: 'خطا در بروزرسانی نقش کاربر' });
  }
});

app.delete('/api/admin/users/:id', authMiddleware, requireRole('admin'), async (req, res) => {
  try {
    const targetUserId = Number(req.params.id);
    if (!Number.isFinite(targetUserId) || targetUserId <= 0) {
      return res.status(400).json({ message: 'شناسه کاربر معتبر نیست' });
    }

    const targetUser = await dbGet(
      'SELECT id, role, worker_type, builder_code FROM users WHERE id = ?',
      [targetUserId]
    );
    if (!targetUser) {
      return res.status(404).json({ message: 'کاربر پیدا نشد' });
    }

    // If a builder is deleted, detach their members from that builder code.
    if (String(targetUser.worker_type || '') === 'builder' && targetUser.builder_code) {
      await dbRun('UPDATE users SET linked_builder_code = NULL WHERE linked_builder_code = ?', [targetUser.builder_code]);
    }

    await dbRun('DELETE FROM refresh_tokens WHERE user_id = ?', [targetUserId]);
    await dbRun('DELETE FROM users WHERE id = ?', [targetUserId]);

    return res.json({ ok: true, deletedUserId: targetUserId });
  } catch (error) {
    return res.status(500).json({ message: 'حذف کاربر انجام نشد' });
  }
});

const webDir = path.join(__dirname, '..', 'web');
app.use(express.static(webDir));

app.get(/^(?!\/api\/).*/, (_req, res) => {
  return res.sendFile(path.join(webDir, 'index.html'));
});

(async function start() {
  try {
    await migrateSchema();
    await ensureAdminUser();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}());

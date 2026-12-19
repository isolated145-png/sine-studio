require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'sine2026';

const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'sine_studio.sqlite');
const UPLOAD_DIR = path.join(__dirname, 'uploads');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(UPLOAD_DIR));

// ==================== MULTER IMAGE UPLOAD ====================
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || '.jpg';
    const safeExt = ['.jpg', '.jpeg', '.png', '.webp', '.gif'].includes(ext) ? ext : '.jpg';
    cb(null, `work_${Date.now()}_${crypto.randomBytes(4).toString('hex')}${safeExt}`);
  }
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

// ==================== SQLITE DB LAYER ====================
let db = null;

function persistDB() {
  const data = db.export();
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, Buffer.from(data));
  fs.renameSync(tmp, DB_FILE);
}

function queryAll(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) rows.push(stmt.getAsObject());
  stmt.free();
  return rows;
}

function queryOne(sql, params = []) {
  const rows = queryAll(sql, params);
  return rows[0] || null;
}

function runSQL(sql, params = []) {
  db.run(sql, params);
  persistDB();
}

function toCsv(headers, rows) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [headers.map(esc).join(',')];
  for (const r of rows) {
    lines.push(headers.map((h) => esc(r[h])).join(','));
  }
  return '\uFEFF' + lines.join('\r\n'); // UTF-8 BOM for Korean Excel compatibility
}

async function initDatabase() {
  const SQL = await initSqlJs();
  if (fs.existsSync(DB_FILE)) {
    db = new SQL.Database(fs.readFileSync(DB_FILE));
  } else {
    db = new SQL.Database();
  }

  db.run(`
    CREATE TABLE IF NOT EXISTS works (
      id TEXT PRIMARY KEY,
      category TEXT NOT NULL DEFAULT 'brand',
      category_label TEXT NOT NULL DEFAULT '브랜드 필름',
      title TEXT NOT NULL,
      client TEXT NOT NULL DEFAULT '',
      image TEXT NOT NULL DEFAULT '/images/work_aurora.jpg',
      request TEXT NOT NULL DEFAULT '',
      question TEXT NOT NULL DEFAULT '',
      result TEXT NOT NULL DEFAULT '',
      view_count INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      company TEXT NOT NULL DEFAULT '',
      contact TEXT NOT NULL,
      type TEXT NOT NULL DEFAULT '브랜드 필름',
      ref_work TEXT NOT NULL DEFAULT '',
      budget TEXT NOT NULL DEFAULT '',
      timeline TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL,
      marketing_consent INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'new',
      memo TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS leads (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL,
      company TEXT NOT NULL DEFAULT '',
      source TEXT NOT NULL DEFAULT '회사소개서 요청',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS page_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_type TEXT NOT NULL,
      target TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);

  // Seed default works if empty
  const workCount = queryOne('SELECT COUNT(*) AS cnt FROM works');
  if (!workCount || workCount.cnt === 0) {
    const now = new Date().toISOString();
    const seeds = [
      ['aurora', 'origin', '시니의 첫 컷 · 30초', '얼음 위 시사회', '북극 바다표범 · 시니 스토리 원작', '/images/work_aurora.jpg', '“오로라를 좀 따뜻하게 찍어주세요.”', '“화면 색이 따뜻했으면 좋겠어요, 아니면 보는 사람 마음이 따뜻했으면 좋겠어요?”', '엄마에게 잘 지낸다는 안부를 전하고 싶다는 대답을 듣고, 오로라 아래 친구들과 저녁을 먹다 마지막에 앞발을 흔드는 30초 영상을 완성했습니다. 얼음 위 시사회에서 박수는 앞발 사정상 두 번만 나왔습니다.', 0, now],
      ['roastery', 'brand', '브랜드 필름 · 45초 (샘플)', '하루의 온도를 바꾸는 한 잔', '스페셜티 커피 로스터리 (기획 시안 예시)', '/images/work_roastery.jpg', '“원두의 퀄리티를 좀 더 임팩트 있게 보여주세요.”', '“이 영상을 보고 나서, 손님이 카페 문을 열 때 어떤 기분이 들면 좋겠어요?”', '복잡한 로스팅 스펙을 나열하는 대신, 아침 햇살이 드는 바 위에서 피어오르는 김과 첫 모금의 고요한 온기를 담아 브랜드의 결을 선명하게 남겼습니다.', 0, now],
      ['lamp', 'product', '제품 필름 · 30초 (샘플)', '소리 없이 스며드는 빛', '미니멀 라이팅 오브제 브랜드 (기획 시안 예시)', '/images/work_lamp.jpg', '“조명의 밝기와 스펙을 세련되게 강조해 주세요.”', '“이 조명이 켜지는 순간, 방 안의 공기가 어떻게 달라지면 좋겠어요?”', '늦은 밤 작업실의 차가운 긴장이 따뜻한 호박빛 한 줄기로 부드럽게 풀리는 순간에 집중해, 보고 나면 책상 위 풍경이 오래 기억에 남는 런칭 필름으로 완성했습니다.', 0, now]
    ];
    for (const row of seeds) {
      db.run('INSERT INTO works VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', row);
    }
  }

  // Seed default site settings if empty
  const defaultSettings = {
    heroEyebrow: 'SINE 영상제작팀',
    heroTitle: '대화에서 시작해\n영상으로 완성하다.',
    heroSubtitle: '카메라를 켜기 전, 딱 한 가지를 먼저 묻습니다.\n“보고 나서 뭐가 기억에 남으면 좋겠어요?”',
    studioName: 'SINE STUDIO (주소 입력 예정)',
    studioAddress: '예: 서울특별시 성동구 / 마포구 스튜디오',
    studioEmail: 'hello@sinestudio.kr',
    studioHours: '평일 10:00 – 19:00'
  };
  for (const [k, v] of Object.entries(defaultSettings)) {
    db.run('INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)', [k, v]);
  }

  persistDB();
}

// ==================== AUTH MIDDLEWARE ====================
function requireAdmin(req, res, next) {
  const provided = req.headers['x-admin-password'];
  if (!provided || provided !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: '관리자 비밀번호가 올바르지 않습니다.' });
  }
  next();
}

app.post('/api/admin/login', (req, res) => {
  if (req.body && req.body.password === ADMIN_PASSWORD) return res.json({ ok: true });
  return res.status(401).json({ ok: false, error: '비밀번호가 일치하지 않습니다.' });
});

// ==================== PUBLIC SITE SETTINGS ====================
app.get('/api/settings', (_req, res) => {
  const rows = queryAll('SELECT key, value FROM site_settings');
  const obj = {};
  for (const r of rows) obj[r.key] = r.value;
  res.json(obj);
});

app.put('/api/settings', requireAdmin, (req, res) => {
  const allowed = ['heroEyebrow', 'heroTitle', 'heroSubtitle', 'studioName', 'studioAddress', 'studioEmail', 'studioHours'];
  for (const k of allowed) {
    if (typeof req.body?.[k] === 'string') {
      db.run('INSERT OR REPLACE INTO site_settings (key, value) VALUES (?, ?)', [k, req.body[k]]);
    }
  }
  persistDB();
  const rows = queryAll('SELECT key, value FROM site_settings');
  const obj = {};
  for (const r of rows) obj[r.key] = r.value;
  res.json(obj);
});

// ==================== PORTFOLIO API ====================
app.get('/api/works', (_req, res) => {
  const rows = queryAll('SELECT * FROM works ORDER BY created_at DESC').map((r) => ({
    id: r.id,
    category: r.category,
    categoryLabel: r.category_label,
    title: r.title,
    client: r.client,
    image: r.image,
    request: r.request,
    question: r.question,
    result: r.result,
    viewCount: r.view_count
  }));
  res.json(rows);
});

app.post('/api/works', requireAdmin, upload.single('imageFile'), (req, res) => {
  const { title, category, categoryLabel, client, request, question, result, imageUrl } = req.body;
  if (!title || !title.trim()) return res.status(400).json({ error: '작품 제목은 필수입니다.' });

  const id = `work_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
  const cat = ['origin', 'brand', 'product'].includes(category) ? category : 'brand';
  const image = req.file ? `/uploads/${req.file.filename}` : (imageUrl?.trim() || '/images/work_aurora.jpg');
  const now = new Date().toISOString();

  runSQL(
    'INSERT INTO works (id, category, category_label, title, client, image, request, question, result, view_count, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)',
    [id, cat, (categoryLabel || '브랜드 필름').trim(), title.trim(), (client || 'SINE 클라이언트').trim(), image, (request || '').trim(), (question || '').trim(), (result || '').trim(), now]
  );
  res.status(201).json({ id, ok: true });
});

app.put('/api/works/:id', requireAdmin, upload.single('imageFile'), (req, res) => {
  const prev = queryOne('SELECT * FROM works WHERE id = ?', [req.params.id]);
  if (!prev) return res.status(404).json({ error: '작품을 찾을 수 없습니다.' });

  const { title, category, categoryLabel, client, request, question, result, imageUrl } = req.body;
  const image = req.file ? `/uploads/${req.file.filename}` : (imageUrl?.trim() || prev.image);

  runSQL(
    'UPDATE works SET category=?, category_label=?, title=?, client=?, image=?, request=?, question=?, result=? WHERE id=?',
    [
      ['origin', 'brand', 'product'].includes(category) ? category : prev.category,
      categoryLabel !== undefined ? categoryLabel.trim() : prev.category_label,
      title ? title.trim() : prev.title,
      client !== undefined ? client.trim() : prev.client,
      image,
      request !== undefined ? request.trim() : prev.request,
      question !== undefined ? question.trim() : prev.question,
      result !== undefined ? result.trim() : prev.result,
      req.params.id
    ]
  );
  res.json({ ok: true });
});

app.delete('/api/works/:id', requireAdmin, (req, res) => {
  runSQL('DELETE FROM works WHERE id = ?', [req.params.id]);
  res.json({ ok: true });
});

// ==================== DB COLLECTION: INQUIRIES, LEADS, EVENTS ====================
app.post('/api/inquiries', (req, res) => {
  const { name, company, contact, type, refWork, budget, timeline, message, marketingConsent } = req.body || {};
  if (!name || !contact || !message) {
    return res.status(400).json({ error: '성함, 연락처, 전하고 싶은 이야기는 필수입니다.' });
  }
  const id = `inq_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
  const now = new Date().toISOString();
  runSQL(
    'INSERT INTO inquiries (id, name, company, contact, type, ref_work, budget, timeline, message, marketing_consent, status, memo, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [id, name.trim(), (company || '').trim(), contact.trim(), (type || '브랜드 필름').trim(), (refWork || '').trim(), (budget || '').trim(), (timeline || '').trim(), message.trim(), marketingConsent ? 1 : 0, 'new', '', now]
  );
  res.status(201).json({ id, ok: true });
});

app.get('/api/inquiries', requireAdmin, (_req, res) => {
  res.json(queryAll('SELECT * FROM inquiries ORDER BY created_at DESC'));
});

app.patch('/api/inquiries/:id', requireAdmin, (req, res) => {
  const prev = queryOne('SELECT * FROM inquiries WHERE id = ?', [req.params.id]);
  if (!prev) return res.status(404).json({ error: '문의를 찾을 수 없습니다.' });
  const status = ['new', 'in_progress', 'done'].includes(req.body?.status) ? req.body.status : prev.status;
  const memo = typeof req.body?.memo === 'string' ? req.body.memo : prev.memo;
  runSQL('UPDATE inquiries SET status=?, memo=? WHERE id=?', [status, memo, req.params.id]);
  res.json({ ok: true });
});

app.delete('/api/inquiries/:id', requireAdmin, (req, res) => {
  runSQL('DELETE FROM inquiries WHERE id = ?', [req.params.id]);
  res.json({ ok: true });
});

// Leads (Company Deck / Newsletter email collection)
app.post('/api/leads', (req, res) => {
  const { email, company, source } = req.body || {};
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: '올바른 이메일 주소를 입력해 주세요.' });
  }
  const id = `lead_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
  runSQL(
    'INSERT INTO leads (id, email, company, source, created_at) VALUES (?, ?, ?, ?, ?)',
    [id, email.trim(), (company || '').trim(), (source || '회사소개서 요청').trim(), new Date().toISOString()]
  );
  res.status(201).json({ id, ok: true });
});

app.get('/api/leads', requireAdmin, (_req, res) => {
  res.json(queryAll('SELECT * FROM leads ORDER BY created_at DESC'));
});

app.delete('/api/leads/:id', requireAdmin, (req, res) => {
  runSQL('DELETE FROM leads WHERE id = ?', [req.params.id]);
  res.json({ ok: true });
});

// Analytics / Page Event Tracking
app.post('/api/events', (req, res) => {
  const { eventType, target } = req.body || {};
  if (!eventType) return res.status(400).json({ error: 'eventType required' });
  const now = new Date().toISOString();
  db.run('INSERT INTO page_events (event_type, target, created_at) VALUES (?, ?, ?)', [String(eventType), String(target || ''), now]);
  if (eventType === 'work_view' && target) {
    db.run('UPDATE works SET view_count = view_count + 1 WHERE id = ?', [String(target)]);
  }
  persistDB();
  res.json({ ok: true });
});

app.get('/api/admin/stats', requireAdmin, (_req, res) => {
  const totalViews = queryOne("SELECT COUNT(*) AS cnt FROM page_events WHERE event_type = 'page_view'")?.cnt || 0;
  const workClicks = queryOne("SELECT COUNT(*) AS cnt FROM page_events WHERE event_type = 'work_view'")?.cnt || 0;
  const totalInquiries = queryOne('SELECT COUNT(*) AS cnt FROM inquiries')?.cnt || 0;
  const totalLeads = queryOne('SELECT COUNT(*) AS cnt FROM leads')?.cnt || 0;
  res.json({ totalViews, workClicks, totalInquiries, totalLeads });
});

// Excel-Ready CSV Exports
app.get('/api/admin/export/inquiries.csv', requireAdmin, (_req, res) => {
  const rows = queryAll('SELECT id, created_at, status, name, company, contact, type, budget, timeline, ref_work, marketing_consent, message, memo FROM inquiries ORDER BY created_at DESC');
  const csv = toCsv(['id', 'created_at', 'status', 'name', 'company', 'contact', 'type', 'budget', 'timeline', 'ref_work', 'marketing_consent', 'message', 'memo'], rows);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="sine_inquiries.csv"');
  res.send(csv);
});

app.get('/api/admin/export/leads.csv', requireAdmin, (_req, res) => {
  const rows = queryAll('SELECT id, created_at, email, company, source FROM leads ORDER BY created_at DESC');
  const csv = toCsv(['id', 'created_at', 'email', 'company', 'source'], rows);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="sine_leads.csv"');
  res.send(csv);
});

initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`SINE STUDIO 풀스택 서버 실행 중: http://localhost:${PORT}`);
    console.log(`SQLite DB 파일 위치: ${DB_FILE}`);
  });
});

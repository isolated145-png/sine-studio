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
app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(UPLOAD_DIR));

// ==================== MULTER IMAGE UPLOAD ====================
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || '.jpg';
    const safeExt = ['.jpg', '.jpeg', '.png', '.webp', '.gif'].includes(ext) ? ext : '.jpg';
    cb(null, `asset_${Date.now()}_${crypto.randomBytes(4).toString('hex')}${safeExt}`);
  }
});
const upload = multer({ storage, limits: { fileSize: 12 * 1024 * 1024 } });

// ==================== SQLITE DB LAYER ====================
let db = null;

function persistDB() {
  const data = db.export();
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, Buffer.from(data));
  fs.renameSync(tmp, DB_FILE);
}

function queryAll(sql, params) {
  const stmt = db.prepare(sql);
  if (params && params.length) stmt.bind(params);
  const rows = [];
  while (stmt.step()) rows.push(stmt.getAsObject());
  stmt.free();
  return rows;
}

function queryOne(sql, params) {
  const rows = queryAll(sql, params);
  return rows[0] || null;
}

function runSQL(sql, params) {
  db.run(sql, params || []);
  persistDB();
}

function toCsv(headers, rows) {
  const esc = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  const lines = [headers.map(esc).join(',')];
  for (const r of rows) {
    lines.push(headers.map((h) => esc(r[h])).join(','));
  }
  return '\uFEFF' + lines.join('\r\n');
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
      video_url TEXT NOT NULL DEFAULT '',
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

    CREATE TABLE IF NOT EXISTS faqs (
      id TEXT PRIMARY KEY,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );
  `);

  const workCount = queryOne('SELECT COUNT(*) AS cnt FROM works');
  if (!workCount || workCount.cnt === 0) {
    const now = new Date().toISOString();
    const seeds = [
      ['aurora', 'origin', '시니의 첫 컷 · 30초', '얼음 위 시사회', '북극 바다표범 · 시니 스토리 원작', '/images/work_aurora.jpg', '', '“오로라를 좀 따뜻하게 찍어주세요.”', '“화면 색이 따뜻했으면 좋겠어요, 아니면 보는 사람 마음이 따뜻했으면 좋겠어요?”', '엄마에게 잘 지낸다는 안부를 전하고 싶다는 대답을 듣고, 오로라 아래 친구들과 저녁을 먹다 마지막에 앞발을 흔드는 30초 영상을 완성했습니다. 얼음 위 시사회에서 박수는 앞발 사정상 두 번만 나왔습니다.', 128, now],
      ['roastery', 'brand', '브랜드 필름 · 45초 (샘플)', '하루의 온도를 바꾸는 한 잔', '스페셜티 커피 로스터리 (기획 시안 예시)', '/images/work_roastery.jpg', '', '“원두의 퀄리티를 좀 더 임팩트 있게 보여주세요.”', '“이 영상을 보고 나서, 손님이 카페 문을 열 때 어떤 기분이 들면 좋겠어요?”', '복잡한 로스팅 스펙을 나열하는 대신, 아침 햇살이 드는 바 위에서 피어오르는 김과 첫 모금의 고요한 온기를 담아 브랜드의 결을 선명하게 남겼습니다.', 84, now],
      ['lamp', 'product', '제품 필름 · 30초 (샘플)', '소리 없이 스며드는 빛', '미니멀 라이팅 오브제 브랜드 (기획 시안 예시)', '/images/work_lamp.jpg', '', '“조명의 밝기와 스펙을 세련되게 강조해 주세요.”', '“이 조명이 켜지는 순간, 방 안의 공기가 어떻게 달라지면 좋겠어요?”', '늦은 밤 작업실의 차가운 긴장이 따뜻한 호박빛 한 줄기로 부드럽게 풀리는 순간에 집중해, 보고 나면 책상 위 풍경이 오래 기억에 남는 런칭 필름으로 완성했습니다.', 67, now]
    ];
    for (const row of seeds) {
      db.run('INSERT INTO works VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', row);
    }
  }

  const faqCount = queryOne('SELECT COUNT(*) AS cnt FROM faqs');
  if (!faqCount || faqCount.cnt === 0) {
    const faqSeeds = [
      ['faq_1', '아직 기획안이나 레퍼런스가 없어도 문의할 수 있나요?', '네, 물론입니다. SINE은 기획서보다 먼저 “영상을 보고 나서 무엇이 기억에 남길 바라는지”를 함께 대화하며 장면을 찾아가는 팀입니다.', 1],
      ['faq_2', '보통 제작 기간과 진행 절차는 어떻게 되나요?', '첫 대화(미팅) 후 3~5영업일 내에 핵심 콘셉트와 스토리보드를 제안드리며, 촬영과 후반 편집을 포함해 평균 2~4주 정도 소요됩니다.', 2],
      ['faq_3', '예산에 맞춰 제작 범위를 조율할 수 있나요?', '가능합니다. 문의 페이지의 간편 견적 시뮬레이터로 대략적인 범위를 확인해 보신 뒤, 목적에 꼭 필요한 구성만 담아 합리적으로 제안드립니다.', 3],
      ['faq_4', '시니 조감독은 실제로 촬영 현장에 오나요?', '화상 미팅 끝에 “다음엔 현장에서 봬요”라고 말씀해 주시면, 파티 모자를 쓰고 제일 먼저 현장에 도착해 있습니다.', 4]
    ];
    for (const f of faqSeeds) {
      db.run('INSERT INTO faqs VALUES (?, ?, ?, ?)', f);
    }
  }

  const defaultSettings = {
    fontFamily: 'pretendard',
    accentColor: '#0071e3',
    heroBgImage: '/images/hero_aurora.jpg',
    heroOverlay: '52',
    storyBgImage: '',
    logoImage: '/images/sini_mascot.png',
    heroEyebrow: 'SINE 영상제작팀',
    heroTitle: '대화에서 시작해\n영상으로 완성하다.',
    heroSubtitle: '카메라를 켜기 전, 딱 한 가지를 먼저 묻습니다.\n“보고 나서 뭐가 기억에 남으면 좋겠어요?”',
    stat1Val: '120+', stat1Label: '함께 완성한 브랜드 필름',
    stat2Val: '72시간', stat2Label: '첫 대화 후 콘티 제안',
    stat3Val: '94%', stat3Label: '클라이언트 재의뢰율',
    stat4Val: '1개의 질문', stat4Label: '촬영 전 반드시 묻는 원칙',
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

// ==================== DESIGN / SITE SETTINGS & ASSET UPLOAD ====================
app.get('/api/settings', (_req, res) => {
  const rows = queryAll('SELECT key, value FROM site_settings');
  const obj = {};
  for (const r of rows) obj[r.key] = r.value;
  res.json(obj);
});

app.put('/api/settings', requireAdmin, (req, res) => {
  const body = req.body || {};
  const keys = Object.keys(body);
  for (const k of keys) {
    if (typeof body[k] === 'string' || typeof body[k] === 'number') {
      db.run('INSERT OR REPLACE INTO site_settings (key, value) VALUES (?, ?)', [k, String(body[k])]);
    }
  }
  persistDB();
  const rows = queryAll('SELECT key, value FROM site_settings');
  const obj = {};
  for (const r of rows) obj[r.key] = r.value;
  res.json(obj);
});

app.post('/api/admin/upload-asset', requireAdmin, upload.single('assetFile'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: '업로드할 이미지 파일이 없습니다.' });
  const targetKey = req.body && req.body.targetKey;
  const fileUrl = `/uploads/${req.file.filename}`;
  if (targetKey && ['heroBgImage', 'storyBgImage', 'logoImage'].includes(targetKey)) {
    runSQL('INSERT OR REPLACE INTO site_settings (key, value) VALUES (?, ?)', [targetKey, fileUrl]);
  }
  res.json({ ok: true, url: fileUrl });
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
    videoUrl: r.video_url || '',
    request: r.request,
    question: r.question,
    result: r.result,
    viewCount: r.view_count || 0
  }));
  res.json(rows);
});

app.post('/api/works', requireAdmin, upload.single('imageFile'), (req, res) => {
  const b = req.body || {};
  if (!b.title || !b.title.trim()) return res.status(400).json({ error: '작품 제목은 필수입니다.' });
  const id = `work_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
  const cat = ['origin', 'brand', 'product'].includes(b.category) ? b.category : 'brand';
  const image = req.file ? `/uploads/${req.file.filename}` : ((b.imageUrl && b.imageUrl.trim()) || '/images/work_aurora.jpg');
  runSQL(
    'INSERT INTO works (id, category, category_label, title, client, image, video_url, request, question, result, view_count, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)',
    [id, cat, (b.categoryLabel || '브랜드 필름').trim(), b.title.trim(), (b.client || 'SINE 클라이언트').trim(), image, (b.videoUrl || '').trim(), (b.request || '').trim(), (b.question || '').trim(), (b.result || '').trim(), new Date().toISOString()]
  );
  res.status(201).json({ id, ok: true });
});

app.put('/api/works/:id', requireAdmin, upload.single('imageFile'), (req, res) => {
  const prev = queryOne('SELECT * FROM works WHERE id = ?', [req.params.id]);
  if (!prev) return res.status(404).json({ error: '작품을 찾을 수 없습니다.' });
  const b = req.body || {};
  const image = req.file ? `/uploads/${req.file.filename}` : ((b.imageUrl && b.imageUrl.trim()) || prev.image);
  runSQL(
    'UPDATE works SET category=?, category_label=?, title=?, client=?, image=?, video_url=?, request=?, question=?, result=? WHERE id=?',
    [
      ['origin', 'brand', 'product'].includes(b.category) ? b.category : prev.category,
      b.categoryLabel !== undefined ? b.categoryLabel.trim() : prev.category_label,
      b.title ? b.title.trim() : prev.title,
      b.client !== undefined ? b.client.trim() : prev.client,
      image,
      b.videoUrl !== undefined ? b.videoUrl.trim() : (prev.video_url || ''),
      b.request !== undefined ? b.request.trim() : prev.request,
      b.question !== undefined ? b.question.trim() : prev.question,
      b.result !== undefined ? b.result.trim() : prev.result,
      req.params.id
    ]
  );
  res.json({ ok: true });
});

app.delete('/api/works/:id', requireAdmin, (req, res) => {
  runSQL('DELETE FROM works WHERE id = ?', [req.params.id]);
  res.json({ ok: true });
});

// ==================== FAQ API ====================
app.get('/api/faqs', (_req, res) => {
  res.json(queryAll('SELECT * FROM faqs ORDER BY sort_order ASC, id ASC'));
});

app.post('/api/faqs', requireAdmin, (req, res) => {
  const { question, answer } = req.body || {};
  if (!question || !answer) return res.status(400).json({ error: '질문과 답변을 모두 입력해 주세요.' });
  const id = `faq_${Date.now()}`;
  runSQL('INSERT INTO faqs (id, question, answer, sort_order) VALUES (?, ?, ?, ?)', [id, question.trim(), answer.trim(), 99]);
  res.status(201).json({ id, ok: true });
});

app.delete('/api/faqs/:id', requireAdmin, (req, res) => {
  runSQL('DELETE FROM faqs WHERE id = ?', [req.params.id]);
  res.json({ ok: true });
});

// ==================== DB COLLECTION: INQUIRIES, LEADS, EVENTS ====================
app.post('/api/inquiries', (req, res) => {
  const b = req.body || {};
  if (!b.name || !b.contact || !b.message) {
    return res.status(400).json({ error: '성함, 연락처, 전하고 싶은 이야기는 필수입니다.' });
  }
  const id = `inq_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
  runSQL(
    'INSERT INTO inquiries (id, name, company, contact, type, ref_work, budget, timeline, message, marketing_consent, status, memo, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [id, b.name.trim(), (b.company || '').trim(), b.contact.trim(), (b.type || '브랜드 필름').trim(), (b.refWork || '').trim(), (b.budget || '').trim(), (b.timeline || '').trim(), b.message.trim(), b.marketingConsent ? 1 : 0, 'new', '', new Date().toISOString()]
  );
  res.status(201).json({ id, ok: true });
});

app.get('/api/inquiries', requireAdmin, (_req, res) => {
  res.json(queryAll('SELECT * FROM inquiries ORDER BY created_at DESC'));
});

app.patch('/api/inquiries/:id', requireAdmin, (req, res) => {
  const prev = queryOne('SELECT * FROM inquiries WHERE id = ?', [req.params.id]);
  if (!prev) return res.status(404).json({ error: '문의를 찾을 수 없습니다.' });
  const b = req.body || {};
  const status = ['new', 'in_progress', 'done'].includes(b.status) ? b.status : prev.status;
  const memo = typeof b.memo === 'string' ? b.memo : prev.memo;
  runSQL('UPDATE inquiries SET status=?, memo=? WHERE id=?', [status, memo, req.params.id]);
  res.json({ ok: true });
});

app.delete('/api/inquiries/:id', requireAdmin, (req, res) => {
  runSQL('DELETE FROM inquiries WHERE id = ?', [req.params.id]);
  res.json({ ok: true });
});

app.post('/api/leads', (req, res) => {
  const b = req.body || {};
  if (!b.email || !b.email.includes('@')) return res.status(400).json({ error: '올바른 이메일을 입력해 주세요.' });
  const id = `lead_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
  runSQL('INSERT INTO leads (id, email, company, source, created_at) VALUES (?, ?, ?, ?, ?)', [id, b.email.trim(), (b.company || '').trim(), (b.source || '회사소개서 요청').trim(), new Date().toISOString()]);
  res.status(201).json({ id, ok: true });
});

app.get('/api/leads', requireAdmin, (_req, res) => {
  res.json(queryAll('SELECT * FROM leads ORDER BY created_at DESC'));
});

app.delete('/api/leads/:id', requireAdmin, (req, res) => {
  runSQL('DELETE FROM leads WHERE id = ?', [req.params.id]);
  res.json({ ok: true });
});

app.post('/api/events', (req, res) => {
  const b = req.body || {};
  if (!b.eventType) return res.status(400).json({ error: 'eventType required' });
  db.run('INSERT INTO page_events (event_type, target, created_at) VALUES (?, ?, ?)', [String(b.eventType), String(b.target || ''), new Date().toISOString()]);
  if (b.eventType === 'work_view' && b.target) {
    db.run('UPDATE works SET view_count = view_count + 1 WHERE id = ?', [String(b.target)]);
  }
  persistDB();
  res.json({ ok: true });
});

app.get('/api/admin/stats', requireAdmin, (_req, res) => {
  const v = queryOne("SELECT COUNT(*) AS cnt FROM page_events WHERE event_type = 'page_view'");
  const w = queryOne("SELECT COUNT(*) AS cnt FROM page_events WHERE event_type = 'work_view'");
  const i = queryOne('SELECT COUNT(*) AS cnt FROM inquiries');
  const l = queryOne('SELECT COUNT(*) AS cnt FROM leads');
  res.json({
    totalViews: v ? v.cnt : 0,
    workClicks: w ? w.cnt : 0,
    totalInquiries: i ? i.cnt : 0,
    totalLeads: l ? l.cnt : 0
  });
});

app.get('/api/admin/export/inquiries.csv', requireAdmin, (_req, res) => {
  const rows = queryAll('SELECT id, created_at, status, name, company, contact, type, budget, timeline, ref_work, marketing_consent, message, memo FROM inquiries ORDER BY created_at DESC');
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="sine_inquiries.csv"');
  res.send(toCsv(['id', 'created_at', 'status', 'name', 'company', 'contact', 'type', 'budget', 'timeline', 'ref_work', 'marketing_consent', 'message', 'memo'], rows));
});

app.get('/api/admin/export/leads.csv', requireAdmin, (_req, res) => {
  const rows = queryAll('SELECT id, created_at, email, company, source FROM leads ORDER BY created_at DESC');
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="sine_leads.csv"');
  res.send(toCsv(['id', 'created_at', 'email', 'company', 'source'], rows));
});

initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`SINE STUDIO v3 서버 실행 중: http://localhost:${PORT}`);
  });
});

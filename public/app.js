(function () {
      const FONT_MAP = {
        pretendard: "'Pretendard', -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', sans-serif",
        notosans: "'Noto Sans KR', -apple-system, sans-serif",
        ibmplex: "'IBM Plex Sans KR', -apple-system, sans-serif",
        notoserif: "'Noto Serif KR', Georgia, serif",
        gowun: "'Gowun Batang', Georgia, serif"
      };

      const chapters = [
        { eyebrow: '01 · 북극에서 받은 첫 의뢰', title: '“오로라를 좀 따뜻하게 찍어주세요.”', lead: '첫 의뢰인은 바다표범이었습니다. 시니는 카메라를 켜기 전에 물었습니다.', highlight: '“화면 색이 따뜻했으면 좋겠어요,\n아니면 보는 사람 마음이 따뜻했으면 좋겠어요?”', outro: '바다표범은 잠깐 생각했습니다.' },
        { eyebrow: '02 · 바다표범의 대답', title: '“엄마한테 보낼 거예요. 여기서 잘 지낸다고.”', lead: '답을 듣자마자 찍어야 할 장면이 또렷해졌습니다.', highlight: '둘은 오로라 아래서 친구들과 저녁을 먹고,\n마지막에 엄마를 향해 앞발을 흔드는 모습을 담았습니다.', outro: '영상은 30초. 얼음 위 시사회에서 박수는 앞발 사정상 두 번만 나왔습니다.' },
        { eyebrow: '03 · 한국에 온 사연', title: '“다음엔 현장에서 봬요.”', lead: '그 영상을 본 한국의 제작팀이 화상 미팅을 잡았습니다. 회의 끝에 현장에서 보자고 했더니, 다음 주 촬영장에 정말 곰 한 마리가 와 있었습니다.', highlight: '여권은 파티 모자에 넣고 왔습니다.\n입국은 빨랐고, 존댓말은 조금 늦었습니다.', outro: '그렇게 시니는 SINE 영상제작팀의 신입 조감독이 되었습니다.' },
        { eyebrow: '04 · 시니의 특기', title: '한 질문으로 전하고 싶은 마음 찾기', lead: '고객이 “좀 더 임팩트 있게요”라고 하면 시니는 고개를 갸웃하고 묻습니다.', highlight: '“보고 나서 뭐가 기억에 남으면 좋겠어요?”', outro: '답을 들으면 팀이 같은 장면을 떠올립니다. 그래서 결정도 촬영도 빨라집니다.' }
      ];

      const logoParts = {
        head: { badge: '고개 · 경청의 순간', text: '시니가 고개를 살짝 기울입니다. 고객이 전하고 싶은 이야기를 듣는 순간입니다.', transform: 'rotate(-10deg) scale(1.02)' },
        hat: { badge: '파티 모자 · 첫 촬영의 축하', text: '첫 촬영을 마친 날 받은 작은 축하. 현장에서 시니를 제일 빨리 찾을 수 있는 트레이드마크입니다.', transform: 'translateY(-10px) scale(1.05)' },
        smile: { badge: '입꼬리 · 숨어 있는 SINE', text: '한 박자 쉬고, 씩 웃습니다. 서로 통했을 때 웃는 입선을 따라 SINE이 드러납니다.', transform: 'rotate(2.5deg) scale(1.07)' }
      };

      const defaultWorks = [
        { id: 'aurora', category: 'origin', categoryLabel: '시니의 첫 컷 · 30초', title: '얼음 위 시사회', client: '북극 바다표범 · 시니 스토리 원작', image: '/images/work_aurora.jpg', videoUrl: '', request: '“오로라를 좀 따뜻하게 찍어주세요.”', question: '“화면 색이 따뜻했으면 좋겠어요, 아니면 보는 사람 마음이 따뜻했으면 좋겠어요?”', result: '엄마에게 잘 지낸다는 안부를 전하고 싶다는 대답을 듣고, 오로라 아래 친구들과 저녁을 먹다 마지막에 앞발을 흔드는 30초 영상을 완성했습니다. 얼음 위 시사회에서 박수는 앞발 사정상 두 번만 나왔습니다.', viewCount: 128 },
        { id: 'roastery', category: 'brand', categoryLabel: '브랜드 필름 · 45초 (샘플)', title: '하루의 온도를 바꾸는 한 잔', client: '스페셜티 커피 로스터리 (기획 시안 예시)', image: '/images/work_roastery.jpg', videoUrl: '', request: '“원두의 퀄리티를 좀 더 임팩트 있게 보여주세요.”', question: '“이 영상을 보고 나서, 손님이 카페 문을 열 때 어떤 기분이 들면 좋겠어요?”', result: '복잡한 로스팅 스펙을 나열하는 대신, 아침 햇살이 드는 바 위에서 피어오르는 김과 첫 모금의 고요한 온기를 담아 브랜드의 결을 선명하게 남겼습니다.', viewCount: 84 },
        { id: 'lamp', category: 'product', categoryLabel: '제품 필름 · 30초 (샘플)', title: '소리 없이 스며드는 빛', client: '미니멀 라이팅 오브제 브랜드 (기획 시안 예시)', image: '/images/work_lamp.jpg', videoUrl: '', request: '“조명의 밝기와 스펙을 세련되게 강조해 주세요.”', question: '“이 조명이 켜지는 순간, 방 안의 공기가 어떻게 달라지면 좋겠어요?”', result: '늦은 밤 작업실의 차가운 긴장이 따뜻한 호박빛 한 줄기로 부드럽게 풀리는 순간에 집중해, 보고 나면 책상 위 풍경이 오래 기억에 남는 런칭 필름으로 완성했습니다.', viewCount: 67 }
      ];

      const defaultFaqs = [
        { id: 'faq_1', question: '아직 기획안이나 레퍼런스가 없어도 문의할 수 있나요?', answer: '네, 물론입니다. SINE은 기획서보다 먼저 “영상을 보고 나서 무엇이 기억에 남길 바라는지”를 함께 대화하며 장면을 찾아가는 팀입니다.' },
        { id: 'faq_2', question: '보통 제작 기간과 진행 절차는 어떻게 되나요?', answer: '첫 대화(미팅) 후 3~5영업일 내에 핵심 콘셉트와 스토리보드를 제안드리며, 촬영과 후반 편집을 포함해 평균 2~4주 정도 소요됩니다.' },
        { id: 'faq_3', question: '예산에 맞춰 제작 범위를 조율할 수 있나요?', answer: '가능합니다. 문의 페이지의 간편 견적 시뮬레이터로 대략적인 범위를 확인해 보신 뒤, 목적에 꼭 필요한 구성만 담아 합리적으로 제안드립니다.' },
        { id: 'faq_4', question: '시니 조감독은 실제로 촬영 현장에 오나요?', answer: '화상 미팅 끝에 “다음엔 현장에서 봬요”라고 말씀해 주시면, 파티 모자를 쓰고 제일 먼저 현장에 도착해 있습니다.' }
      ];

      const DEFAULT_HERO_BG = '/images/hero_aurora.jpg';
      const DEFAULT_LOGO = '/images/sini_mascot.png';

      const defaultSettings = {
        fontFamily: 'pretendard',
        accentColor: '#0071e3',
        heroBgImage: DEFAULT_HERO_BG,
        heroOverlay: '52',
        storyBgImage: '',
        logoImage: DEFAULT_LOGO,
        heroEyebrow: 'SINE 영상제작팀',
        heroTitle: '대화에서 시작해\n영상으로 완성하다.',
        heroSubtitle: '카메라를 켜기 전, 딱 한 가지를 먼저 묻습니다.\n“보고 나서 뭐가 기억에 남으면 좋겠어요?”',
        stat1Val: '120+', stat2Val: '72시간', stat3Val: '94%', stat4Val: '1개의 질문',
        studioName: 'SINE STUDIO (주소 입력 예정)',
        studioAddress: '예: 서울특별시 성동구 / 마포구 스튜디오',
        studioEmail: 'hello@sinestudio.kr',
        studioHours: '평일 10:00 – 19:00'
      };

      const STORAGE_KEY = 'sine_studio_v3_state';
      let works = defaultWorks.map((w) => ({ ...w }));
      let faqs = defaultFaqs.map((f) => ({ ...f }));
      let inquiries = [];
      let leads = [];
      let events = { pageViews: 1, workClicks: 0 };
      let siteSettings = { ...defaultSettings };

      let activeView = 'home';
      let activeChapter = 0;
      let activeFilter = 'all';
      let searchQuery = '';
      let sortMode = 'latest';
      let activeLogoPart = 'head';
      let activeAdminTab = 'design';
      let openFaqId = 'faq_1';
      let pendingUploadDataUrl = '';
      let modalWorkId = null;
      let toastTimer = null;

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (!raw) return;
          const p = JSON.parse(raw);
          if (Array.isArray(p.works) && p.works.length) works = p.works;
          if (Array.isArray(p.faqs) && p.faqs.length) faqs = p.faqs;
          if (Array.isArray(p.inquiries)) inquiries = p.inquiries;
          if (Array.isArray(p.leads)) leads = p.leads;
          if (p.events) events = { pageViews: Number(p.events.pageViews || 1), workClicks: Number(p.events.workClicks || 0) };
          if (p.siteSettings) siteSettings = { ...defaultSettings, ...p.siteSettings };
        } catch (_e) {}
      }

      function saveState() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({ works, faqs, inquiries, leads, events, siteSettings }));
        } catch (_e) {}
      }

      loadState();

      function showToast(msg) {
        const toast = document.getElementById('toast');
        toast.textContent = msg;
        toast.classList.remove('opacity-0');
        toast.classList.add('opacity-100');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          toast.classList.remove('opacity-100');
          toast.classList.add('opacity-0');
        }, 2500);
      }

      function applySiteSettings() {
        const root = document.documentElement;
        root.style.setProperty('--site-font', FONT_MAP[siteSettings.fontFamily] || FONT_MAP.pretendard);
        root.style.setProperty('--brand-accent', siteSettings.accentColor || '#0071e3');
        const ov = Math.min(88, Math.max(15, Number(siteSettings.heroOverlay || 52)));
        root.style.setProperty('--hero-overlay', (ov / 100).toFixed(2));

        const heroEl = document.getElementById('heroSection');
        heroEl.style.backgroundImage = siteSettings.heroBgImage ? `url("${siteSettings.heroBgImage}")` : 'none';

        const storyEl = document.getElementById('storySection');
        storyEl.style.backgroundImage = siteSettings.storyBgImage ? `url("${siteSettings.storyBgImage}")` : 'none';

        const logoSrc = siteSettings.logoImage || DEFAULT_LOGO;
        ['navLogoImg', 'heroSiniImg', 'aboutProfileImg', 'aboutLogoImg', 'contactSiniImg', 'successSiniImg'].forEach((id) => {
          const el = document.getElementById(id);
          if (el) el.src = logoSrc;
        });

        const escBr = (s) => String(s || '').replace(/</g, '&lt;').replace(/\n/g, '<br />');
        document.getElementById('siteHeroEyebrow').textContent = siteSettings.heroEyebrow;
        document.getElementById('siteHeroTitle').innerHTML = escBr(siteSettings.heroTitle);
        document.getElementById('siteHeroSubtitle').innerHTML = escBr(siteSettings.heroSubtitle);
        document.getElementById('kpi1Val').textContent = siteSettings.stat1Val;
        document.getElementById('kpi2Val').textContent = siteSettings.stat2Val;
        document.getElementById('kpi3Val').textContent = siteSettings.stat3Val;
        document.getElementById('kpi4Val').textContent = siteSettings.stat4Val;
        document.getElementById('siteStudioName').textContent = siteSettings.studioName;
        document.getElementById('siteStudioAddress').textContent = siteSettings.studioAddress;
        document.getElementById('studioEmail').textContent = siteSettings.studioEmail;
        document.getElementById('siteStudioHours').textContent = siteSettings.studioHours;
      }

      function setView(viewName) {
        if (!['home', 'about', 'portfolio', 'contact'].includes(viewName)) return;
        activeView = viewName;
        document.querySelectorAll('.page-view').forEach((sec) => {
          if (sec.id === 'view-' + viewName) {
            sec.classList.remove('hidden');
            sec.classList.remove('view-enter');
            void sec.offsetWidth;
            sec.classList.add('view-enter');
          } else {
            sec.classList.add('hidden');
          }
        });
        document.querySelectorAll('.nav-link').forEach((btn) => {
          const isCur = btn.dataset.nav === viewName;
          btn.className = isCur ? 'nav-link text-[13px] font-semibold text-white transition-colors' : 'nav-link text-[13px] font-normal text-white/65 hover:text-white transition-colors';
        });
        document.querySelectorAll('.mobile-nav-link').forEach((btn) => {
          const isCur = btn.dataset.nav === viewName;
          btn.className = isCur ? 'mobile-nav-link block w-full text-left py-2.5 text-xl font-semibold text-white' : 'mobile-nav-link block w-full text-left py-2.5 text-xl font-semibold text-white/55';
        });
        document.getElementById('mobileNav').classList.add('hidden');
        document.getElementById('menuIconOpen').classList.remove('hidden');
        document.getElementById('menuIconClose').classList.add('hidden');
        document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', 'false');
        events.pageViews = (events.pageViews || 0) + 1;
        saveState();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      function playEndcardMotion() {
        const img = document.getElementById('heroSiniImg');
        const quote = document.getElementById('endcardQuote');
        const sub = document.getElementById('endcardSub');
        img.classList.remove('sini-animate');
        void img.offsetWidth;
        img.classList.add('sini-animate');
        quote.textContent = '고개를 살짝 기울이고…';
        sub.textContent = '고객이 전하고 싶은 이야기를 듣는 순간';
        setTimeout(() => { quote.textContent = '한 박자 쉬고, 씩 웃습니다.'; sub.textContent = '입선을 따라 SINE이 드러납니다.'; }, 760);
        setTimeout(() => { quote.textContent = '“오케이, 그 컷이에요.”'; sub.textContent = '대화에서 시작해 영상으로 완성하다.'; }, 1420);
        setTimeout(() => { img.classList.remove('sini-animate'); }, 1950);
      }

      function renderChapter() {
        const ch = chapters[activeChapter];
        document.getElementById('chapEyebrow').textContent = ch.eyebrow;
        document.getElementById('chapTitle').textContent = ch.title;
        document.getElementById('chapLead').textContent = ch.lead;
        document.getElementById('chapHighlight').innerHTML = ch.highlight.replace(/\n/g, '<br />');
        document.getElementById('chapOutro').textContent = ch.outro;
        document.getElementById('chapCounter').textContent = `0${activeChapter + 1} / 0${chapters.length}`;
        document.getElementById('prevChapBtn').disabled = activeChapter === 0;
        document.getElementById('nextChapBtn').disabled = activeChapter === chapters.length - 1;
        document.querySelectorAll('.chapter-tab').forEach((tab) => {
          const isCur = Number(tab.dataset.chapter) === activeChapter;
          tab.className = isCur ? 'chapter-tab px-5 py-2 rounded-xl sm:rounded-full text-[13px] font-semibold bg-white text-[#1d1d1f] transition-all' : 'chapter-tab px-5 py-2 rounded-xl sm:rounded-full text-[13px] font-medium text-white/65 hover:text-white transition-all';
        });
      }

      function renderLogoPart() {
        const data = logoParts[activeLogoPart];
        document.getElementById('logoBadge').textContent = data.badge;
        document.getElementById('logoDetailText').textContent = data.text;
        document.getElementById('aboutLogoImg').style.transform = data.transform;
        document.querySelectorAll('.logo-part-btn').forEach((btn) => {
          const isCur = btn.dataset.part === activeLogoPart;
          btn.className = isCur ? 'logo-part-btn w-full text-left py-5 px-4 rounded-2xl bg-white transition-colors' : 'logo-part-btn w-full text-left py-5 px-4 rounded-2xl hover:bg-black/[0.03] transition-colors';
        });
      }

      function renderFaqs() {
        document.getElementById('faqList').innerHTML = faqs.map((f) => {
          const isOpen = f.id === openFaqId;
          return `
            <div class="py-4">
              <button type="button" data-faq-toggle="${f.id}" class="w-full flex items-center justify-between gap-4 text-left py-1">
                <span class="text-[16px] sm:text-[17px] font-semibold text-[#1d1d1f]">${f.question}</span>
                <span class="text-xl text-[#6e6e73] shrink-0">${isOpen ? '−' : '+'}</span>
              </button>
              ${isOpen ? `<p class="mt-3 text-[14px] sm:text-[15px] text-[#6e6e73] leading-relaxed pr-6">${f.answer}</p>` : ''}
            </div>
          `;
        }).join('');
      }

      function createWorkCardHTML(w) {
        return `
          <article class="group bg-white rounded-[24px] overflow-hidden flex flex-col cursor-pointer shadow-sm hover:shadow-md transition-shadow" data-open-work="${w.id}">
            <div class="relative overflow-hidden aspect-video bg-black">
              <img src="${w.image}" alt="${w.title}" class="w-full h-full object-cover cinema-zoom" />
              ${w.videoUrl ? '<span class="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 text-white text-[11px] font-medium backdrop-blur-sm">▶ 영상</span>' : ''}
            </div>
            <div class="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between text-[12px] text-[#6e6e73] mb-1">
                  <span class="font-semibold">${w.categoryLabel}</span>
                  <span>조회 ${w.viewCount || 0}</span>
                </div>
                <h3 class="text-[19px] font-bold text-[#1d1d1f] tracking-tight">${w.title}</h3>
                <p class="mt-2.5 text-[14px] text-[#6e6e73] leading-relaxed">${w.question}</p>
              </div>
              <div class="mt-4">
                <button type="button" data-open-work="${w.id}" class="text-[14px] font-medium accent-text group-hover:underline">스토리 보기 ›</button>
              </div>
            </div>
          </article>
        `;
      }

      function renderPortfolio() {
        document.getElementById('homePortfolioGrid').innerHTML = works.slice(0, 3).map(createWorkCardHTML).join('');
        let list = activeFilter === 'all' ? works.slice() : works.filter((w) => w.category === activeFilter);
        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          list = list.filter((w) => (w.title + w.client + w.question + w.request).toLowerCase().includes(q));
        }
        if (sortMode === 'popular') {
          list.sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0));
        }
        const grid = document.getElementById('portfolioGrid');
        grid.innerHTML = list.length
          ? list.map(createWorkCardHTML).join('')
          : '<div class="col-span-full bg-white rounded-2xl p-10 text-center text-[15px] text-[#6e6e73]">검색 조건에 맞는 포트폴리오가 없습니다.</div>';

        document.querySelectorAll('.filter-btn').forEach((btn) => {
          const isCur = btn.dataset.filter === activeFilter;
          btn.className = isCur ? 'filter-btn px-4 py-1.5 rounded-full text-[13px] font-semibold bg-[#1d1d1f] text-white transition-all' : 'filter-btn px-4 py-1.5 rounded-full text-[13px] font-medium text-[#6e6e73] hover:text-[#1d1d1f] transition-all';
        });
      }

      function openWorkModal(workId) {
        const w = works.find((item) => item.id === workId);
        if (!w) return;
        modalWorkId = workId;
        w.viewCount = (w.viewCount || 0) + 1;
        events.workClicks = (events.workClicks || 0) + 1;
        saveState();
        renderPortfolio();

        document.getElementById('modalImg').src = w.image;
        document.getElementById('modalBadge').textContent = `${w.categoryLabel} · 조회 ${w.viewCount}`;
        document.getElementById('modalClient').textContent = w.client;
        document.getElementById('modalTitle').textContent = w.title;
        document.getElementById('modalRequest').textContent = w.request;
        document.getElementById('modalQuestion').textContent = w.question;
        document.getElementById('modalResult').textContent = w.result;

        const vLink = document.getElementById('modalVideoLink');
        if (w.videoUrl) { vLink.href = w.videoUrl; vLink.classList.remove('hidden'); }
        else { vLink.classList.add('hidden'); }

        document.getElementById('workModal').classList.remove('hidden');
      }

      function closeWorkModal() { document.getElementById('workModal').classList.add('hidden'); }

      // Quote Calculator
      function updateQuoteCalc() {
        const type = document.getElementById('calcType').value;
        const len = Number(document.getElementById('calcLength').value);
        const days = Number(document.getElementById('calcDays').value);
        const base = type === 'brand' ? 500 : type === 'product' ? 400 : 250;
        const lenAdd = len === 30 ? 0 : len === 60 ? 200 : 450;
        const dayAdd = (days - 1) * 280;
        const minW = base + lenAdd + dayAdd;
        const maxW = Math.round(minW * 1.45 / 50) * 50;
        document.getElementById('calcResult').textContent = `${minW.toLocaleString()}만 ~ ${maxW.toLocaleString()}만 원`;
      }

      function downloadCsv(filename, headers, rows) {
        const esc = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
        const lines = [headers.map(esc).join(',')];
        rows.forEach((r) => lines.push(headers.map((h) => esc(r[h])).join(',')));
        const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = filename;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }

      function openAdminModal(tab) {
        activeAdminTab = tab || 'design';
        renderAdmin();

      // ==================== V3 EXPRESS + SQLITE BACKEND BRIDGE ====================
      let adminPassword = '';

      async function ensureAdminAuth() {
        if (adminPassword) return true;
        const pw = window.prompt('관리자 비밀번호를 입력하세요 (기본값: sine2026):');
        if (!pw) return false;
        try {
          const res = await fetch('/api/admin/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password: pw })
          });
          if (!res.ok) { showToast('비밀번호가 일치하지 않습니다.'); return false; }
          adminPassword = pw;
          return true;
        } catch (_e) { showToast('서버에 연결할 수 없습니다.'); return false; }
      }

      async function saveSettingsToServer() {
        if (!adminPassword) return;
        try {
          await fetch('/api/settings', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'x-admin-password': adminPassword },
            body: JSON.stringify(siteSettings)
          });
        } catch (_e) {}
      }

      async function syncPublicFromServer() {
        try {
          const [wRes, sRes, fRes] = await Promise.all([fetch('/api/works'), fetch('/api/settings'), fetch('/api/faqs')]);
          if (wRes.ok) { works = await wRes.json(); renderPortfolio(); }
          if (sRes.ok) { siteSettings = { ...defaultSettings, ...(await sRes.json()) }; applySiteSettings(); }
          if (fRes.ok) { faqs = await fRes.json(); renderFaqs(); }
        } catch (_e) {}
      }

      async function syncAdminFromServer() {
        if (!adminPassword) return;
        const headers = { 'x-admin-password': adminPassword };
        try {
          const [stRes, inqRes, leadRes] = await Promise.all([
            fetch('/api/admin/stats', { headers }),
            fetch('/api/inquiries', { headers }),
            fetch('/api/leads', { headers })
          ]);
          if (stRes.ok) { const st = await stRes.json(); events = { pageViews: st.totalViews, workClicks: st.workClicks }; }
          if (inqRes.ok) {
            inquiries = (await inqRes.json()).map((r) => ({
              id: r.id, name: r.name, company: r.company, contact: r.contact, type: r.type,
              refWork: r.ref_work, budget: r.budget, timeline: r.timeline,
              marketingConsent: Boolean(r.marketing_consent), message: r.message,
              status: r.status, memo: r.memo, createdAt: r.created_at
            }));
          }
          if (leadRes.ok) {
            leads = (await leadRes.json()).map((r) => ({ id: r.id, email: r.email, company: r.company, source: r.source, createdAt: r.created_at }));
          }
          renderAdmin();
        } catch (_e) {}
      }

      fetch('/api/events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ eventType: 'page_view', target: 'home' }) }).catch(() => {});

      ['topDesignBtn', 'mobileAdminBtn', 'openAdminBtn', 'openAdminFromPortfolio'].forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const clone = el.cloneNode(true);
        el.parentNode.replaceChild(clone, el);
        clone.addEventListener('click', async () => {
          if (!(await ensureAdminAuth())) return;
          await syncPublicFromServer();
          await syncAdminFromServer();
          openAdminModal(id === 'openAdminFromPortfolio' ? 'works' : 'design');
        });
      });

      // Persist font, accent, overlay, reset buttons to server DB
      document.querySelectorAll('.font-opt-btn, [data-accent], #resetHeroBgBtn, #clearHeroBgBtn, #clearStoryBgBtn, #resetLogoBtn').forEach((btn) => {
        btn.addEventListener('click', () => setTimeout(saveSettingsToServer, 60));
      });
      document.getElementById('customAccentInput').addEventListener('change', saveSettingsToServer);
      document.getElementById('heroOverlayRange').addEventListener('change', saveSettingsToServer);
      document.getElementById('adminSettingsForm').addEventListener('submit', () => setTimeout(saveSettingsToServer, 60));

      // Upload background & logo files directly to /api/admin/upload-asset
      [
        ['heroBgFileInput', 'heroBgImage'],
        ['storyBgFileInput', 'storyBgImage'],
        ['logoFileInput', 'logoImage']
      ].forEach(([inputId, targetKey]) => {
        const inp = document.getElementById(inputId);
        if (!inp) return;
        inp.addEventListener('change', async (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file || !adminPassword) return;
          const fd = new FormData();
          fd.append('assetFile', file);
          fd.append('targetKey', targetKey);
          const res = await fetch('/api/admin/upload-asset', { method: 'POST', headers: { 'x-admin-password': adminPassword }, body: fd });
          if (res.ok) {
            const data = await res.json();
            siteSettings[targetKey] = data.url;
            applySiteSettings();
            showToast('이미지가 서버에 업로드되어 영구 반영되었습니다.');
          }
        });
      });

      // Lead & Inquiry POST
      document.getElementById('leadForm').addEventListener('submit', () => {
        const email = document.getElementById('leadEmail').value.trim();
        const company = document.getElementById('leadCompany').value.trim();
        if (email && email.includes('@')) {
          fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, company, source: '회사소개서 요청' }) }).catch(() => {});
        }
      }, true);

      document.getElementById('contactForm').addEventListener('submit', () => {
        const name = document.getElementById('inputName').value.trim();
        const contact = document.getElementById('inputContact').value.trim();
        const message = document.getElementById('inputMessage').value.trim();
        if (name && contact && message) {
          fetch('/api/inquiries', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name,
              company: document.getElementById('inputCompany').value.trim(),
              contact,
              type: document.getElementById('inputType').value,
              refWork: document.getElementById('inputRefWork').value.trim(),
              budget: document.getElementById('inputBudget').value,
              timeline: document.getElementById('inputTimeline').value.trim(),
              marketingConsent: document.getElementById('inputConsent').checked,
              message
            })
          }).catch(() => {});
        }
      }, true);

      // Portfolio CRUD against server
      const awf = document.getElementById('adminWorkForm');
      const awfClone = awf.cloneNode(true);
      awf.parentNode.replaceChild(awfClone, awf);
      awfClone.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!(await ensureAdminAuth())) return;
        const editId = document.getElementById('editWorkId').value;
        const title = document.getElementById('adminTitle').value.trim();
        if (!title) { showToast('작품 제목을 입력해 주세요.'); return; }
        const fd = new FormData();
        fd.append('title', title);
        fd.append('category', document.getElementById('adminCategory').value);
        fd.append('categoryLabel', document.getElementById('adminCategoryLabel').value.trim());
        fd.append('client', document.getElementById('adminClient').value.trim());
        fd.append('videoUrl', document.getElementById('adminVideoUrl').value.trim());
        fd.append('request', document.getElementById('adminRequest').value.trim());
        fd.append('question', document.getElementById('adminQuestion').value.trim());
        fd.append('result', document.getElementById('adminResult').value.trim());
        const fileInput = document.getElementById('adminImageFile');
        if (fileInput.files && fileInput.files[0]) fd.append('imageFile', fileInput.files[0]);
        const url = editId ? '/api/works/' + encodeURIComponent(editId) : '/api/works';
        const res = await fetch(url, { method: editId ? 'PUT' : 'POST', headers: { 'x-admin-password': adminPassword }, body: fd });
        if (res.ok) { await syncPublicFromServer(); resetAdminWorkForm(); renderAdmin(); showToast('포트폴리오가 서버 DB에 저장되었습니다.'); }
      });
      document.getElementById('cancelEditWorkBtn').addEventListener('click', resetAdminWorkForm);

      document.getElementById('adminWorksList').addEventListener('click', async (e) => {
        const del = e.target.closest('[data-delete-work]');
        if (del && adminPassword) {
          await fetch('/api/works/' + encodeURIComponent(del.dataset.deleteWork), { method: 'DELETE', headers: { 'x-admin-password': adminPassword } });
          await syncPublicFromServer(); renderAdmin();
        }
      }, true);

      document.getElementById('adminFaqForm').addEventListener('submit', async () => {
        if (!adminPassword) return;
        const question = document.getElementById('faqQuestionInput').value.trim();
        const answer = document.getElementById('faqAnswerInput').value.trim();
        if (question && answer) {
          await fetch('/api/faqs', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-admin-password': adminPassword }, body: JSON.stringify({ question, answer }) });
          await syncPublicFromServer(); renderAdmin();
        }
      }, true);

      document.getElementById('adminFaqList').addEventListener('click', async (e) => {
        const del = e.target.closest('[data-delete-faq]');
        if (del && adminPassword) {
          await fetch('/api/faqs/' + encodeURIComponent(del.dataset.deleteFaq), { method: 'DELETE', headers: { 'x-admin-password': adminPassword } });
          await syncPublicFromServer(); renderAdmin();
        }
      }, true);

      document.getElementById('adminInquiriesList').addEventListener('click', async (e) => {
        if (!adminPassword) return;
        const sm = e.target.closest('[data-save-memo]');
        if (sm) {
          const id = sm.dataset.saveMemo;
          const inp = document.querySelector(`[data-memo-inq="${id}"]`);
          await fetch('/api/inquiries/' + encodeURIComponent(id), { method: 'PATCH', headers: { 'Content-Type': 'application/json', 'x-admin-password': adminPassword }, body: JSON.stringify({ memo: inp ? inp.value.trim() : '' }) });
          await syncAdminFromServer(); return;
        }
        const t = e.target.closest('[data-toggle-inq]');
        if (t) {
          const cur = inquiries.find((i) => i.id === t.dataset.toggleInq);
          await fetch('/api/inquiries/' + encodeURIComponent(t.dataset.toggleInq), { method: 'PATCH', headers: { 'Content-Type': 'application/json', 'x-admin-password': adminPassword }, body: JSON.stringify({ status: cur && cur.status === 'done' ? 'new' : 'done' }) });
          await syncAdminFromServer(); return;
        }
        const d = e.target.closest('[data-delete-inq]');
        if (d) {
          await fetch('/api/inquiries/' + encodeURIComponent(d.dataset.deleteInq), { method: 'DELETE', headers: { 'x-admin-password': adminPassword } });
          await syncAdminFromServer();
        }
      }, true);

      document.getElementById('adminLeadsList').addEventListener('click', async (e) => {
        const d = e.target.closest('[data-delete-lead]');
        if (d && adminPassword) {
          await fetch('/api/leads/' + encodeURIComponent(d.dataset.deleteLead), { method: 'DELETE', headers: { 'x-admin-password': adminPassword } });
          await syncAdminFromServer();
        }
      }, true);

      syncPublicFromServer();

        document.getElementById('adminModal').classList.remove('hidden');
      }

      function closeAdminModal() { document.getElementById('adminModal').classList.add('hidden'); }

      function resetAdminWorkForm() {
        document.getElementById('adminWorkForm').reset();
        document.getElementById('editWorkId').value = '';
        pendingUploadDataUrl = '';
        document.getElementById('adminFormHeading').textContent = '새 포트폴리오 추가';
        document.getElementById('adminSaveWorkBtn').textContent = '포트폴리오 등록하기';
        document.getElementById('cancelEditWorkBtn').classList.add('hidden');
      }

      function renderAdmin() {
        document.getElementById('adminWorksCount').textContent = String(works.length);
        document.getElementById('adminInqCount').textContent = String(inquiries.length);
        document.getElementById('statViews').textContent = String(events.pageViews || 0);
        document.getElementById('statWorkClicks').textContent = String(events.workClicks || 0);
        document.getElementById('statInquiries').textContent = String(inquiries.length);
        document.getElementById('statLeads').textContent = String(leads.length);
        document.getElementById('adminLeadsCount').textContent = String(leads.length);

        document.querySelectorAll('.admin-tab-btn').forEach((btn) => {
          const isCur = btn.dataset.adminTab === activeAdminTab;
          btn.className = isCur ? 'admin-tab-btn px-3.5 py-1.5 rounded-full text-[12px] font-semibold bg-[#1d1d1f] text-white transition-all' : 'admin-tab-btn px-3.5 py-1.5 rounded-full text-[12px] font-medium text-[#6e6e73] hover:text-[#1d1d1f] transition-all';
        });

        document.getElementById('adminDesignPanel').classList.toggle('hidden', activeAdminTab !== 'design');
        document.getElementById('adminDashboardPanel').classList.toggle('hidden', activeAdminTab !== 'dashboard');
        document.getElementById('adminWorksPanel').classList.toggle('hidden', activeAdminTab !== 'works');
        document.getElementById('adminInquiriesPanel').classList.toggle('hidden', activeAdminTab !== 'inquiries');
        document.getElementById('adminSettingsPanel').classList.toggle('hidden', activeAdminTab !== 'settings');

        // Font buttons highlight
        document.querySelectorAll('.font-opt-btn').forEach((btn) => {
          const isCur = btn.dataset.font === siteSettings.fontFamily;
          btn.className = isCur ? 'font-opt-btn p-3 rounded-xl border-2 border-[#1d1d1f] bg-[#f5f5f7] text-left transition-all' : 'font-opt-btn p-3 rounded-xl border border-black/[0.1] bg-white hover:bg-[#f5f5f7] text-left transition-all';
        });
        document.getElementById('customAccentInput').value = siteSettings.accentColor || '#0071e3';
        document.getElementById('heroOverlayRange').value = siteSettings.heroOverlay || '52';
        document.getElementById('heroOverlayVal').textContent = (siteSettings.heroOverlay || '52') + '%';

        // Fill settings fields
        document.getElementById('setHeroEyebrow').value = siteSettings.heroEyebrow;
        document.getElementById('setHeroTitle').value = siteSettings.heroTitle;
        document.getElementById('setHeroSubtitle').value = siteSettings.heroSubtitle;
        document.getElementById('setStudioName').value = siteSettings.studioName;
        document.getElementById('setStudioAddress').value = siteSettings.studioAddress;
        document.getElementById('setStudioEmail').value = siteSettings.studioEmail;
        document.getElementById('setStudioHours').value = siteSettings.studioHours;
        document.getElementById('setStat1Val').value = siteSettings.stat1Val;
        document.getElementById('setStat2Val').value = siteSettings.stat2Val;
        document.getElementById('setStat3Val').value = siteSettings.stat3Val;
        document.getElementById('setStat4Val').value = siteSettings.stat4Val;

        // Works list
        document.getElementById('adminWorksList').innerHTML = works.map((w) => `
          <div class="bg-white rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div class="flex items-center gap-3.5 min-w-0">
              <img src="${w.image}" alt="${w.title}" class="w-20 h-12 rounded-lg object-cover bg-black shrink-0" />
              <div class="min-w-0">
                <p class="text-[11px] font-semibold text-[#6e6e73]">${w.categoryLabel} · 조회 ${w.viewCount || 0}</p>
                <p class="text-[15px] font-bold text-[#1d1d1f] truncate">${w.title}</p>
                <p class="text-[12px] text-[#6e6e73] truncate">${w.client}</p>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0 self-end sm:self-center">
              <button type="button" data-edit-work="${w.id}" class="px-3.5 py-1.5 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[12px] font-medium text-[#1d1d1f]">수정</button>
              <button type="button" data-delete-work="${w.id}" class="px-3.5 py-1.5 rounded-full bg-[#f5f5f7] hover:bg-[#ffe5e5] text-[12px] font-medium text-[#d70015]">삭제</button>
            </div>
          </div>
        `).join('');

        // Leads list
        const leadsList = document.getElementById('adminLeadsList');
        leadsList.innerHTML = leads.length
          ? leads.map((ld) => `
            <div class="bg-white rounded-2xl px-4 py-3 flex items-center justify-between gap-3 text-[13px]">
              <div>
                <p class="font-semibold text-[#1d1d1f]">${ld.email}${ld.company ? ' · ' + ld.company : ''}</p>
                <p class="text-[11px] text-[#86868b]">${ld.source} · ${ld.createdAt}</p>
              </div>
              <button type="button" data-delete-lead="${ld.id}" class="px-3 py-1 rounded-full bg-[#f5f5f7] hover:bg-[#ffe5e5] text-[11px] font-medium text-[#d70015]">삭제</button>
            </div>
          `).join('')
          : '<div class="bg-white rounded-2xl p-6 text-center text-[13px] text-[#6e6e73]">수집된 이메일 리드가 아직 없습니다.</div>';

        // Inquiries CRM list
        const inqList = document.getElementById('adminInquiriesList');
        inqList.innerHTML = inquiries.length
          ? inquiries.map((inq) => `
            <div class="bg-white rounded-2xl p-5 space-y-2.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${inq.status === 'done' ? 'bg-[#e8f5e9] text-[#1b5e20]' : 'bg-[#e3f2fd] text-[#0066cc]'}">${inq.status === 'done' ? '상담완료' : '신규문의'}</span>
                  <span class="text-[15px] font-bold text-[#1d1d1f]">${inq.name}${inq.company ? ' (' + inq.company + ')' : ''}</span>
                  <span class="text-[12px] text-[#6e6e73]">· ${inq.type}</span>
                </div>
                <span class="text-[11px] text-[#86868b]">${inq.createdAt}</span>
              </div>
              <p class="text-[13px] text-[#6e6e73]">연락처: ${inq.contact}${inq.budget ? ' · 예산: ' + inq.budget : ''}${inq.timeline ? ' · 일정: ' + inq.timeline : ''}${inq.refWork ? ' · 참고: ' + inq.refWork : ''}${inq.marketingConsent ? ' · 소식동의' : ''}</p>
              <p class="text-[14px] text-[#1d1d1f] bg-[#f5f5f7] rounded-xl p-3">${inq.message.replace(/</g, '&lt;')}</p>
              <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                <input type="text" data-memo-inq="${inq.id}" value="${(inq.memo || '').replace(/"/g, '&quot;')}" placeholder="내부 상담 메모 입력..." class="flex-1 min-w-[180px] px-3 py-1.5 rounded-lg bg-[#f5f5f7] text-[12px] focus:outline-none" />
                <div class="flex gap-2">
                  <button type="button" data-save-memo="${inq.id}" class="px-3 py-1.5 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[12px] font-medium text-[#1d1d1f]">메모 저장</button>
                  <button type="button" data-toggle-inq="${inq.id}" class="px-3 py-1.5 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[12px] font-medium text-[#1d1d1f]">${inq.status === 'done' ? '신규로' : '완료 표시'}</button>
                  <button type="button" data-delete-inq="${inq.id}" class="px-3 py-1.5 rounded-full bg-[#f5f5f7] hover:bg-[#ffe5e5] text-[12px] font-medium text-[#d70015]">삭제</button>
                </div>
              </div>
            </div>
          `).join('')
          : '<div class="bg-white rounded-2xl p-8 text-center text-[14px] text-[#6e6e73]">아직 접수된 문의가 없습니다.</div>';

        // Admin FAQ list
        document.getElementById('adminFaqList').innerHTML = faqs.map((f) => `
          <div class="p-3 rounded-xl bg-[#f5f5f7] flex items-center justify-between gap-3 text-[13px]">
            <div class="min-w-0">
              <p class="font-semibold text-[#1d1d1f] truncate">${f.question}</p>
              <p class="text-[12px] text-[#6e6e73] truncate">${f.answer}</p>
            </div>
            <button type="button" data-delete-faq="${f.id}" class="px-3 py-1 rounded-full bg-white text-[11px] font-medium text-[#d70015] shrink-0">삭제</button>
          </div>
        `).join('');
      }

      // ==================== EVENTS ====================
      document.getElementById('logoBtn').addEventListener('click', () => setView('home'));
      document.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', () => setView(b.dataset.nav)));
      document.querySelectorAll('[data-goto]').forEach((b) => b.addEventListener('click', () => setView(b.dataset.goto)));

      document.getElementById('mobileMenuBtn').addEventListener('click', () => {
        const nav = document.getElementById('mobileNav');
        const isOpen = !nav.classList.contains('hidden');
        nav.classList.toggle('hidden');
        document.getElementById('menuIconOpen').classList.toggle('hidden', !isOpen);
        document.getElementById('menuIconClose').classList.toggle('hidden', isOpen);
        document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', String(!isOpen));
      });

      document.getElementById('playEndcardBtn').addEventListener('click', playEndcardMotion);
      document.getElementById('heroSiniImg').addEventListener('click', playEndcardMotion);

      document.querySelectorAll('.chapter-tab').forEach((t) => t.addEventListener('click', () => { activeChapter = Number(t.dataset.chapter); renderChapter(); }));
      document.getElementById('prevChapBtn').addEventListener('click', () => { if (activeChapter > 0) { activeChapter--; renderChapter(); } });
      document.getElementById('nextChapBtn').addEventListener('click', () => { if (activeChapter < chapters.length - 1) { activeChapter++; renderChapter(); } });
      document.querySelectorAll('.logo-part-btn').forEach((b) => b.addEventListener('click', () => { activeLogoPart = b.dataset.part; renderLogoPart(); }));

      document.getElementById('faqList').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-faq-toggle]');
        if (!btn) return;
        openFaqId = openFaqId === btn.dataset.faqToggle ? '' : btn.dataset.faqToggle;
        renderFaqs();
      });

      document.querySelectorAll('.filter-btn').forEach((b) => b.addEventListener('click', () => { activeFilter = b.dataset.filter; renderPortfolio(); }));
      document.getElementById('portfolioSearch').addEventListener('input', (e) => { searchQuery = e.target.value.trim(); renderPortfolio(); });
      document.getElementById('portfolioSort').addEventListener('change', (e) => { sortMode = e.target.value; renderPortfolio(); });

      document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-open-work]');
        if (trigger) openWorkModal(trigger.dataset.openWork);
      });
      document.getElementById('closeModalBtn').addEventListener('click', closeWorkModal);
      document.getElementById('modalCloseSecondary').addEventListener('click', closeWorkModal);
      document.getElementById('workModal').addEventListener('click', (e) => { if (e.target.id === 'workModal') closeWorkModal(); });
      document.getElementById('modalInquireBtn').addEventListener('click', () => {
        const w = works.find((item) => item.id === modalWorkId);
        if (w) {
          document.getElementById('inputRefWork').value = `${w.title} (${w.categoryLabel})`;
          document.getElementById('refWorkWrapper').classList.remove('hidden');
        }
        closeWorkModal();
        setView('contact');
        showToast('참고 작품이 문의 폼에 담겼습니다.');
      });
      document.getElementById('clearRefWorkBtn').addEventListener('click', () => {
        document.getElementById('inputRefWork').value = '';
        document.getElementById('refWorkWrapper').classList.add('hidden');
      });

      // Quote calculator events
      ['calcType', 'calcLength', 'calcDays'].forEach((id) => document.getElementById(id).addEventListener('change', updateQuoteCalc));
      document.getElementById('applyCalcBtn').addEventListener('click', () => {
        const est = document.getElementById('calcResult').textContent;
        const typeLabel = document.getElementById('calcType').selectedOptions[0].textContent;
        const lenLabel = document.getElementById('calcLength').selectedOptions[0].textContent;
        const dayLabel = document.getElementById('calcDays').selectedOptions[0].textContent;
        const ta = document.getElementById('inputMessage');
        const note = `[간편 견적 선택] ${typeLabel} / ${lenLabel} / ${dayLabel} (예상 ${est})`;
        ta.value = ta.value.trim() ? note + '\n' + ta.value.trim() : note + '\n';
        ta.focus();
        showToast('선택하신 견적 조건이 문의 내용에 담겼습니다.');
      });

      document.querySelectorAll('.chip-btn').forEach((chip) => {
        chip.addEventListener('click', () => {
          const ta = document.getElementById('inputMessage');
          ta.value = ta.value.trim() ? ta.value.trim() + '\n' + chip.dataset.chip : chip.dataset.chip;
          ta.focus();
        });
      });

      document.getElementById('leadForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('leadEmail').value.trim();
        const company = document.getElementById('leadCompany').value.trim();
        const fb = document.getElementById('leadFeedback');
        if (!email || !email.includes('@')) {
          fb.textContent = '올바른 이메일 주소를 입력해 주세요.';
          fb.className = 'mt-2 text-[12px] font-medium text-[#d70015]';
          fb.classList.remove('hidden');
          return;
        }
        leads.unshift({ id: 'lead_' + Date.now(), email, company, source: '회사소개서 요청', createdAt: new Date().toLocaleString('ko-KR') });
        saveState();
        renderAdmin();
        document.getElementById('leadForm').reset();
        fb.textContent = '접수되었습니다. 관리자 DB에 저장되었어요!';
        fb.className = 'mt-2 text-[12px] font-medium accent-text';
        fb.classList.remove('hidden');
        showToast('회사소개서 요청 이메일이 DB에 수집되었습니다.');
      });

      document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('inputName').value.trim();
        const company = document.getElementById('inputCompany').value.trim();
        const contact = document.getElementById('inputContact').value.trim();
        const type = document.getElementById('inputType').value;
        const refWork = document.getElementById('inputRefWork').value.trim();
        const budget = document.getElementById('inputBudget').value;
        const timeline = document.getElementById('inputTimeline').value.trim();
        const marketingConsent = document.getElementById('inputConsent').checked;
        const message = document.getElementById('inputMessage').value.trim();
        const err = document.getElementById('formError');
        if (!name || !contact || !message) {
          err.textContent = '성함, 연락처, 전하고 싶은 이야기는 꼭 입력해 주세요.';
          err.classList.remove('hidden');
          return;
        }
        err.classList.add('hidden');
        inquiries.unshift({ id: 'inq_' + Date.now(), name, company, contact, type, refWork, budget, timeline, marketingConsent, message, status: 'new', memo: '', createdAt: new Date().toLocaleString('ko-KR') });
        saveState();
        renderAdmin();
        document.getElementById('submittedSummary').innerHTML = `
          <p><span class="font-semibold text-[#1d1d1f]">담당자:</span> ${name}${company ? ' (' + company + ')' : ''}</p>
          <p><span class="font-semibold text-[#1d1d1f]">연락처:</span> ${contact}</p>
          <p><span class="font-semibold text-[#1d1d1f]">영상 유형:</span> ${type} · ${budget}</p>
          ${refWork ? `<p><span class="font-semibold text-[#1d1d1f]">참고 작품:</span> ${refWork}</p>` : ''}
          <p class="pt-2 border-t border-black/[0.08]"><span class="font-semibold text-[#1d1d1f]">남기고 싶은 기억:</span> ${message.replace(/</g, '&lt;')}</p>
        `;
        document.getElementById('contactForm').classList.add('hidden');
        document.getElementById('formSuccess').classList.remove('hidden');
      });

      document.getElementById('resetFormBtn').addEventListener('click', () => {
        document.getElementById('contactForm').reset();
        document.getElementById('inputRefWork').value = '';
        document.getElementById('refWorkWrapper').classList.add('hidden');
        document.getElementById('formSuccess').classList.add('hidden');
        document.getElementById('contactForm').classList.remove('hidden');
      });

      document.getElementById('copyEmailBtn').addEventListener('click', () => {
        const email = document.getElementById('studioEmail').textContent.trim();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(() => showToast('이메일 주소가 복사되었습니다.')).catch(() => fallbackCopy(email));
        } else { fallbackCopy(email); }
      });

      function fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); showToast('이메일 주소가 복사되었습니다.'); } catch (_e) {}
        document.body.removeChild(ta);
      }

      // Admin Modal Open/Close & Tabs
      document.getElementById('topDesignBtn').addEventListener('click', () => openAdminModal('design'));
      document.getElementById('mobileAdminBtn').addEventListener('click', () => openAdminModal('design'));
      document.getElementById('openAdminBtn').addEventListener('click', () => openAdminModal('design'));
      document.getElementById('openAdminFromPortfolio').addEventListener('click', () => openAdminModal('works'));
      document.getElementById('closeAdminBtn').addEventListener('click', closeAdminModal);
      document.getElementById('adminModal').addEventListener('click', (e) => { if (e.target.id === 'adminModal') closeAdminModal(); });
      document.querySelectorAll('.admin-tab-btn').forEach((b) => b.addEventListener('click', () => { activeAdminTab = b.dataset.adminTab; renderAdmin(); }));

      // Design Controls (Font, Accent, Backgrounds, Logo)
      document.querySelectorAll('.font-opt-btn').forEach((b) => {
        b.addEventListener('click', () => {
          siteSettings.fontFamily = b.dataset.font;
          saveState(); applySiteSettings(); renderAdmin();
          showToast('홈페이지 폰트가 변경되었습니다.');
        });
      });

      document.querySelectorAll('[data-accent]').forEach((b) => {
        b.addEventListener('click', () => {
          siteSettings.accentColor = b.dataset.accent;
          saveState(); applySiteSettings(); renderAdmin();
          showToast('포인트 컬러가 변경되었습니다.');
        });
      });

      document.getElementById('customAccentInput').addEventListener('input', (e) => {
        siteSettings.accentColor = e.target.value;
        saveState(); applySiteSettings();
      });

      document.getElementById('heroOverlayRange').addEventListener('input', (e) => {
        siteSettings.heroOverlay = e.target.value;
        document.getElementById('heroOverlayVal').textContent = e.target.value + '%';
        saveState(); applySiteSettings();
      });

      function bindImageFileUpload(inputId, settingKey, label) {
        document.getElementById(inputId).addEventListener('change', (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            siteSettings[settingKey] = String(reader.result || '');
            saveState(); applySiteSettings();
            showToast(label + '가 변경되었습니다.');
          };
          reader.readAsDataURL(file);
        });
      }
      bindImageFileUpload('heroBgFileInput', 'heroBgImage', '히어로 배경 이미지');
      bindImageFileUpload('storyBgFileInput', 'storyBgImage', '스토리 배경 이미지');
      bindImageFileUpload('logoFileInput', 'logoImage', '로고 이미지');

      document.getElementById('resetHeroBgBtn').addEventListener('click', () => { siteSettings.heroBgImage = DEFAULT_HERO_BG; saveState(); applySiteSettings(); showToast('기본 오로라 배경으로 복원되었습니다.'); });
      document.getElementById('clearHeroBgBtn').addEventListener('click', () => { siteSettings.heroBgImage = ''; saveState(); applySiteSettings(); showToast('단색 블랙 배경으로 변경되었습니다.'); });
      document.getElementById('clearStoryBgBtn').addEventListener('click', () => { siteSettings.storyBgImage = ''; saveState(); applySiteSettings(); showToast('스토리 배경을 비웠습니다.'); });
      document.getElementById('resetLogoBtn').addEventListener('click', () => { siteSettings.logoImage = DEFAULT_LOGO; saveState(); applySiteSettings(); showToast('기본 시니 로고로 복원되었습니다.'); });

      // Portfolio Admin CRUD
      document.getElementById('adminImageFile').addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) { pendingUploadDataUrl = ''; return; }
        const reader = new FileReader();
        reader.onload = () => { pendingUploadDataUrl = String(reader.result || ''); };
        reader.readAsDataURL(file);
      });
      document.getElementById('cancelEditWorkBtn').addEventListener('click', resetAdminWorkForm);

      document.getElementById('adminWorkForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const editId = document.getElementById('editWorkId').value;
        const title = document.getElementById('adminTitle').value.trim();
        if (!title) { showToast('작품 제목을 입력해 주세요.'); return; }
        const category = document.getElementById('adminCategory').value;
        const catMap = { origin: '시니의 첫 컷', brand: '브랜드 필름', product: '제품 필름' };
        const categoryLabel = document.getElementById('adminCategoryLabel').value.trim() || catMap[category] || '브랜드 필름';
        const client = document.getElementById('adminClient').value.trim() || 'SINE 클라이언트';
        const videoUrl = document.getElementById('adminVideoUrl').value.trim();
        const request = document.getElementById('adminRequest').value.trim() || '“우리 브랜드의 결을 잘 담아주세요.”';
        const question = document.getElementById('adminQuestion').value.trim() || '“보고 나서 뭐가 기억에 남으면 좋겠어요?”';
        const result = document.getElementById('adminResult').value.trim() || '대화에서 찾은 핵심 장면을 중심으로 완성했습니다.';

        if (editId) {
          const idx = works.findIndex((w) => w.id === editId);
          if (idx !== -1) works[idx] = { ...works[idx], title, category, categoryLabel, client, videoUrl, request, question, result, image: pendingUploadDataUrl || works[idx].image };
          showToast('포트폴리오가 수정되었습니다.');
        } else {
          works.unshift({ id: 'work_' + Date.now(), title, category, categoryLabel, client, videoUrl, request, question, result, image: pendingUploadDataUrl || defaultWorks[0].image, viewCount: 0 });
          showToast('새 포트폴리오가 등록되었습니다.');
        }
        saveState(); resetAdminWorkForm(); renderPortfolio(); renderAdmin();
      });

      document.getElementById('adminWorksList').addEventListener('click', (e) => {
        const editBtn = e.target.closest('[data-edit-work]');
        if (editBtn) {
          const w = works.find((item) => item.id === editBtn.dataset.editWork);
          if (!w) return;
          document.getElementById('editWorkId').value = w.id;
          document.getElementById('adminTitle').value = w.title;
          document.getElementById('adminCategory').value = w.category;
          document.getElementById('adminCategoryLabel').value = w.categoryLabel;
          document.getElementById('adminClient').value = w.client;
          document.getElementById('adminVideoUrl').value = w.videoUrl || '';
          document.getElementById('adminRequest').value = w.request;
          document.getElementById('adminQuestion').value = w.question;
          document.getElementById('adminResult').value = w.result;
          pendingUploadDataUrl = '';
          document.getElementById('adminFormHeading').textContent = '포트폴리오 수정 중';
          document.getElementById('adminSaveWorkBtn').textContent = '수정 내용 저장';
          document.getElementById('cancelEditWorkBtn').classList.remove('hidden');
          document.getElementById('adminTitle').focus();
          return;
        }
        const delBtn = e.target.closest('[data-delete-work]');
        if (delBtn) {
          works = works.filter((w) => w.id !== delBtn.dataset.deleteWork);
          saveState(); renderPortfolio(); renderAdmin();
          showToast('포트폴리오가 삭제되었습니다.');
        }
      });

      document.getElementById('adminInquiriesList').addEventListener('click', (e) => {
        const saveMemo = e.target.closest('[data-save-memo]');
        if (saveMemo) {
          const id = saveMemo.dataset.saveMemo;
          const inq = inquiries.find((i) => i.id === id);
          const input = document.querySelector(`[data-memo-inq="${id}"]`);
          if (inq && input) { inq.memo = input.value.trim(); saveState(); showToast('상담 메모가 저장되었습니다.'); }
          return;
        }
        const toggleBtn = e.target.closest('[data-toggle-inq]');
        if (toggleBtn) {
          const inq = inquiries.find((i) => i.id === toggleBtn.dataset.toggleInq);
          if (inq) { inq.status = inq.status === 'done' ? 'new' : 'done'; saveState(); renderAdmin(); }
          return;
        }
        const delBtn = e.target.closest('[data-delete-inq]');
        if (delBtn) {
          inquiries = inquiries.filter((i) => i.id !== delBtn.dataset.deleteInq);
          saveState(); renderAdmin(); showToast('문의 내역이 삭제되었습니다.');
        }
      });

      document.getElementById('adminLeadsList').addEventListener('click', (e) => {
        const del = e.target.closest('[data-delete-lead]');
        if (!del) return;
        leads = leads.filter((l) => l.id !== del.dataset.deleteLead);
        saveState(); renderAdmin(); showToast('리드가 삭제되었습니다.');
      });

      document.getElementById('adminSettingsForm').addEventListener('submit', (e) => {
        e.preventDefault();
        siteSettings.heroEyebrow = document.getElementById('setHeroEyebrow').value.trim() || defaultSettings.heroEyebrow;
        siteSettings.heroTitle = document.getElementById('setHeroTitle').value.trim() || defaultSettings.heroTitle;
        siteSettings.heroSubtitle = document.getElementById('setHeroSubtitle').value.trim() || defaultSettings.heroSubtitle;
        siteSettings.studioName = document.getElementById('setStudioName').value.trim() || defaultSettings.studioName;
        siteSettings.studioAddress = document.getElementById('setStudioAddress').value.trim() || defaultSettings.studioAddress;
        siteSettings.studioEmail = document.getElementById('setStudioEmail').value.trim() || defaultSettings.studioEmail;
        siteSettings.studioHours = document.getElementById('setStudioHours').value.trim() || defaultSettings.studioHours;
        siteSettings.stat1Val = document.getElementById('setStat1Val').value.trim() || defaultSettings.stat1Val;
        siteSettings.stat2Val = document.getElementById('setStat2Val').value.trim() || defaultSettings.stat2Val;
        siteSettings.stat3Val = document.getElementById('setStat3Val').value.trim() || defaultSettings.stat3Val;
        siteSettings.stat4Val = document.getElementById('setStat4Val').value.trim() || defaultSettings.stat4Val;
        saveState(); applySiteSettings();
        showToast('문구와 핵심 지표가 즉시 반영되었습니다.');
      });

      document.getElementById('adminFaqForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const q = document.getElementById('faqQuestionInput').value.trim();
        const a = document.getElementById('faqAnswerInput').value.trim();
        if (!q || !a) return;
        faqs.push({ id: 'faq_' + Date.now(), question: q, answer: a });
        saveState(); renderFaqs(); renderAdmin();
        document.getElementById('adminFaqForm').reset();
        showToast('새 FAQ가 추가되었습니다.');
      });

      document.getElementById('adminFaqList').addEventListener('click', (e) => {
        const del = e.target.closest('[data-delete-faq]');
        if (!del) return;
        faqs = faqs.filter((f) => f.id !== del.dataset.deleteFaq);
        saveState(); renderFaqs(); renderAdmin();
        showToast('FAQ가 삭제되었습니다.');
      });

      document.getElementById('exportInquiriesCsvBtn').addEventListener('click', () => {
        downloadCsv('sine_inquiries.csv', ['createdAt', 'status', 'name', 'company', 'contact', 'type', 'budget', 'timeline', 'refWork', 'marketingConsent', 'message', 'memo'], inquiries);
        showToast('문의 DB가 CSV로 다운로드되었습니다.');
      });
      document.getElementById('exportLeadsCsvBtn').addEventListener('click', () => {
        downloadCsv('sine_leads.csv', ['createdAt', 'email', 'company', 'source'], leads);
        showToast('이메일 리드 DB가 CSV로 다운로드되었습니다.');
      });
      document.getElementById('exportJsonBtn').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify({ works, faqs, inquiries, leads, events, siteSettings }, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = 'sine_studio_v3_backup.json';
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast('전체 데이터가 JSON 파일로 백업되었습니다.');
      });
      document.getElementById('importJsonInput').addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const p = JSON.parse(String(reader.result || '{}'));
            if (Array.isArray(p.works)) works = p.works;
            if (Array.isArray(p.faqs)) faqs = p.faqs;
            if (Array.isArray(p.inquiries)) inquiries = p.inquiries;
            if (Array.isArray(p.leads)) leads = p.leads;
            if (p.siteSettings) { siteSettings = { ...defaultSettings, ...p.siteSettings }; applySiteSettings(); }
            saveState(); renderPortfolio(); renderFaqs(); renderAdmin();
            showToast('백업 데이터를 복원했습니다.');
          } catch (_err) { showToast('올바른 JSON 파일이 아닙니다.'); }
        };
        reader.readAsText(file);
        e.target.value = '';
      });

      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeWorkModal(); closeAdminModal(); } });

      // INIT
      applySiteSettings();
      updateQuoteCalc();
      setView('home');
      renderChapter();
      renderLogoPart();
      renderFaqs();
      renderPortfolio();
      renderAdmin();
    })();
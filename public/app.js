(function () {
      const chapters = [
        {
          eyebrow: '01 · 북극에서 받은 첫 의뢰',
          title: '“오로라를 좀 따뜻하게 찍어주세요.”',
          lead: '첫 의뢰인은 바다표범이었습니다. 시니는 카메라를 켜기 전에 물었습니다.',
          highlight: '“화면 색이 따뜻했으면 좋겠어요,\n아니면 보는 사람 마음이 따뜻했으면 좋겠어요?”',
          outro: '바다표범은 잠깐 생각했습니다.'
        },
        {
          eyebrow: '02 · 바다표범의 대답',
          title: '“엄마한테 보낼 거예요. 여기서 잘 지낸다고.”',
          lead: '답을 듣자마자 찍어야 할 장면이 또렷해졌습니다.',
          highlight: '둘은 오로라 아래서 친구들과 저녁을 먹고,\n마지막에 엄마를 향해 앞발을 흔드는 모습을 담았습니다.',
          outro: '영상은 30초. 얼음 위 시사회에서 박수는 앞발 사정상 두 번만 나왔습니다.'
        },
        {
          eyebrow: '03 · 한국에 온 사연',
          title: '“다음엔 현장에서 봬요.”',
          lead: '그 영상을 본 한국의 제작팀이 화상 미팅을 잡았습니다. 회의 끝에 현장에서 보자고 했더니, 다음 주 촬영장에 정말 곰 한 마리가 와 있었습니다.',
          highlight: '여권은 파티 모자에 넣고 왔습니다.\n입국은 빨랐고, 존댓말은 조금 늦었습니다.',
          outro: '그렇게 시니는 SINE 영상제작팀의 신입 조감독이 되었습니다.'
        },
        {
          eyebrow: '04 · 시니의 특기',
          title: '한 질문으로 전하고 싶은 마음 찾기',
          lead: '고객이 “좀 더 임팩트 있게요”라고 하면 시니는 고개를 갸웃하고 묻습니다.',
          highlight: '“보고 나서 뭐가 기억에 남으면 좋겠어요?”',
          outro: '답을 들으면 팀이 같은 장면을 떠올립니다. 그래서 결정도 촬영도 빨라집니다.'
        }
      ];

      const logoParts = {
        head: {
          badge: '고개 · 경청의 순간',
          text: '시니가 고개를 살짝 기울입니다. 고객이 전하고 싶은 이야기를 듣는 순간입니다.',
          transform: 'rotate(-10deg) scale(1.02)'
        },
        hat: {
          badge: '파티 모자 · 첫 촬영의 축하',
          text: '첫 촬영을 마친 날 받은 작은 축하. 현장에서 시니를 제일 빨리 찾을 수 있는 트레이드마크입니다.',
          transform: 'translateY(-10px) scale(1.05)'
        },
        smile: {
          badge: '입꼬리 · 숨어 있는 SINE',
          text: '한 박자 쉬고, 씩 웃습니다. 서로 통했을 때 웃는 입선을 따라 SINE이 드러납니다.',
          transform: 'rotate(2.5deg) scale(1.07)'
        }
      };

      const defaultWorks = [
        {
          id: 'aurora',
          category: 'origin',
          categoryLabel: '시니의 첫 컷 · 30초',
          title: '얼음 위 시사회',
          client: '북극 바다표범 · 시니 스토리 원작',
          image: '/images/work_aurora.jpg',
          request: '“오로라를 좀 따뜻하게 찍어주세요.”',
          question: '“화면 색이 따뜻했으면 좋겠어요, 아니면 보는 사람 마음이 따뜻했으면 좋겠어요?”',
          result: '엄마에게 잘 지낸다는 안부를 전하고 싶다는 대답을 듣고, 오로라 아래 친구들과 저녁을 먹다 마지막에 앞발을 흔드는 30초 영상을 완성했습니다. 얼음 위 시사회에서 박수는 앞발 사정상 두 번만 나왔습니다.'
        },
        {
          id: 'roastery',
          category: 'brand',
          categoryLabel: '브랜드 필름 · 45초 (샘플)',
          title: '하루의 온도를 바꾸는 한 잔',
          client: '스페셜티 커피 로스터리 (기획 시안 예시)',
          image: '/images/work_roastery.jpg',
          request: '“원두의 퀄리티를 좀 더 임팩트 있게 보여주세요.”',
          question: '“이 영상을 보고 나서, 손님이 카페 문을 열 때 어떤 기분이 들면 좋겠어요?”',
          result: '복잡한 로스팅 스펙을 나열하는 대신, 아침 햇살이 드는 바 위에서 피어오르는 김과 첫 모금의 고요한 온기를 담아 브랜드의 결을 선명하게 남겼습니다.'
        },
        {
          id: 'lamp',
          category: 'product',
          categoryLabel: '제품 필름 · 30초 (샘플)',
          title: '소리 없이 스며드는 빛',
          client: '미니멀 라이팅 오브제 브랜드 (기획 시안 예시)',
          image: '/images/work_lamp.jpg',
          request: '“조명의 밝기와 스펙을 세련되게 강조해 주세요.”',
          question: '“이 조명이 켜지는 순간, 방 안의 공기가 어떻게 달라지면 좋겠어요?”',
          result: '늦은 밤 작업실의 차가운 긴장이 따뜻한 호박빛 한 줄기로 부드럽게 풀리는 순간에 집중해, 보고 나면 책상 위 풍경이 오래 기억에 남는 런칭 필름으로 완성했습니다.'
        }
      ];

      const STORAGE_KEY = 'sine_studio_cms_v2';
      const defaultSettings = {
        heroEyebrow: 'SINE 영상제작팀',
        heroTitle: '대화에서 시작해\n영상으로 완성하다.',
        heroSubtitle: '카메라를 켜기 전, 딱 한 가지를 먼저 묻습니다.\n“보고 나서 뭐가 기억에 남으면 좋겠어요?”',
        studioName: 'SINE STUDIO (주소 입력 예정)',
        studioAddress: '예: 서울특별시 성동구 / 마포구 스튜디오',
        studioEmail: 'hello@sinestudio.kr',
        studioHours: '평일 10:00 – 19:00'
      };
      let works = defaultWorks.map((w) => ({ ...w }));
      let inquiries = [];
      let leads = [];
      let events = { pageViews: 1, workClicks: 0 };
      let siteSettings = { ...defaultSettings };

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (!raw) return;
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed.works) && parsed.works.length > 0) works = parsed.works;
          if (Array.isArray(parsed.inquiries)) inquiries = parsed.inquiries;
            if (Array.isArray(parsed.leads)) leads = parsed.leads;
            if (parsed.siteSettings) { siteSettings = { ...defaultSettings, ...parsed.siteSettings }; applySiteSettings(); }
          if (Array.isArray(parsed.leads)) leads = parsed.leads;
          if (parsed.events) events = { pageViews: Number(parsed.events.pageViews || 1), workClicks: Number(parsed.events.workClicks || 0) };
          if (parsed.siteSettings) siteSettings = { ...defaultSettings, ...parsed.siteSettings };
        } catch (_e) {}
      }

      function saveState() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({ works, inquiries, leads, events, siteSettings }));
        } catch (_e) {}
      }

      function applySiteSettings() {
        const escBr = (s) => String(s || '').replace(/</g, '&lt;').replace(/\n/g, '<br />');
        document.getElementById('siteHeroEyebrow').textContent = siteSettings.heroEyebrow;
        document.getElementById('siteHeroTitle').innerHTML = escBr(siteSettings.heroTitle);
        document.getElementById('siteHeroSubtitle').innerHTML = escBr(siteSettings.heroSubtitle);
        document.getElementById('siteStudioName').textContent = siteSettings.studioName;
        document.getElementById('siteStudioAddress').textContent = siteSettings.studioAddress;
        document.getElementById('studioEmail').textContent = siteSettings.studioEmail;
        document.getElementById('siteStudioHours').textContent = siteSettings.studioHours;
      }

      function downloadCsv(filename, headers, rows) {
        const esc = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
        const lines = [headers.map(esc).join(',')];
        rows.forEach((r) => lines.push(headers.map((h) => esc(r[h])).join(',')));
        const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }

      loadState();

      let activeView = 'home';
      let activeChapter = 0;
      let activeFilter = 'all';
      let activeLogoPart = 'head';
      let activeAdminTab = 'works';
      let pendingUploadDataUrl = '';
      let modalWorkId = null;
      let toastTimer = null;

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
          const isCurrent = btn.dataset.nav === viewName;
          btn.className = isCurrent
            ? 'nav-link text-[12px] font-semibold text-white transition-colors'
            : 'nav-link text-[12px] font-normal text-[#f5f5f7]/65 hover:text-white transition-colors';
        });

        document.querySelectorAll('.mobile-nav-link').forEach((btn) => {
          const isCurrent = btn.dataset.nav === viewName;
          btn.className = isCurrent
            ? 'mobile-nav-link block w-full text-left py-2.5 text-xl font-semibold text-white transition-colors'
            : 'mobile-nav-link block w-full text-left py-2.5 text-xl font-semibold text-[#86868b] hover:text-white transition-colors';
        });

        const mobileNav = document.getElementById('mobileNav');
        mobileNav.classList.add('hidden');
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

        setTimeout(() => {
          quote.textContent = '한 박자 쉬고, 씩 웃습니다.';
          sub.textContent = '입선을 따라 SINE이 드러납니다.';
        }, 760);

        setTimeout(() => {
          quote.textContent = '“오케이, 그 컷이에요.”';
          sub.textContent = '대화에서 시작해 영상으로 완성하다.';
        }, 1420);

        setTimeout(() => {
          img.classList.remove('sini-animate');
        }, 1950);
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
          const idx = Number(tab.dataset.chapter);
          if (idx === activeChapter) {
            tab.className = 'chapter-tab px-5 py-2 rounded-xl sm:rounded-full text-[13px] font-semibold bg-[#f5f5f7] text-[#1d1d1f] transition-all';
          } else {
            tab.className = 'chapter-tab px-5 py-2 rounded-xl sm:rounded-full text-[13px] font-medium text-[#86868b] hover:text-white transition-all';
          }
        });
      }

      function renderLogoPart() {
        const data = logoParts[activeLogoPart];
        document.getElementById('logoBadge').textContent = data.badge;
        document.getElementById('logoDetailText').textContent = data.text;
        document.getElementById('aboutLogoImg').style.transform = data.transform;

        document.querySelectorAll('.logo-part-btn').forEach((btn) => {
          const isCurrent = btn.dataset.part === activeLogoPart;
          btn.className = isCurrent
            ? 'logo-part-btn w-full text-left py-5 px-4 rounded-2xl bg-white transition-colors'
            : 'logo-part-btn w-full text-left py-5 px-4 rounded-2xl hover:bg-black/[0.03] transition-colors';
        });
      }

      function createWorkCardHTML(w) {
        return `
          <article class="group bg-white rounded-[24px] overflow-hidden flex flex-col cursor-pointer" data-open-work="${w.id}">
            <div class="overflow-hidden aspect-video bg-black">
              <img src="${w.image}" alt="${w.title}" class="w-full h-full object-cover apple-media-zoom" />
            </div>
            <div class="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <p class="text-[12px] font-semibold text-[#6e6e73] mb-1">${w.categoryLabel}</p>
                <h3 class="text-[20px] font-bold text-[#1d1d1f] tracking-tight">${w.title}</h3>
                <p class="mt-3 text-[14px] text-[#6e6e73] leading-relaxed">${w.question}</p>
              </div>
              <div class="mt-5">
                <button type="button" data-open-work="${w.id}" class="text-[14px] font-medium text-[#0066cc] group-hover:underline">
                  스토리 보기 ›
                </button>
              </div>
            </div>
          </article>
        `;
      }

      function renderPortfolio() {
        document.getElementById('homePortfolioGrid').innerHTML = works.map(createWorkCardHTML).join('');

        const filtered = activeFilter === 'all' ? works : works.filter((w) => w.category === activeFilter);
        document.getElementById('portfolioGrid').innerHTML = filtered.map(createWorkCardHTML).join('');

        document.querySelectorAll('.filter-btn').forEach((btn) => {
          const isCurrent = btn.dataset.filter === activeFilter;
          btn.className = isCurrent
            ? 'filter-btn px-5 py-2 rounded-full text-[13px] font-semibold bg-[#1d1d1f] text-white transition-all'
            : 'filter-btn px-5 py-2 rounded-full text-[13px] font-medium text-[#6e6e73] hover:text-[#1d1d1f] transition-all';
        });
      }

      function openWorkModal(workId) {
        const w = works.find((item) => item.id === workId);
        if (!w) return;
        modalWorkId = workId;
        document.getElementById('modalImg').src = w.image;
        document.getElementById('modalBadge').textContent = w.categoryLabel;
        document.getElementById('modalClient').textContent = w.client;
        document.getElementById('modalTitle').textContent = w.title;
        document.getElementById('modalRequest').textContent = w.request;
        document.getElementById('modalQuestion').textContent = w.question;
        document.getElementById('modalResult').textContent = w.result;
        events.workClicks = (events.workClicks || 0) + 1;
        saveState();
        document.getElementById('workModal').classList.remove('hidden');
      }

      function closeWorkModal() {
        document.getElementById('workModal').classList.add('hidden');
      }

      document.getElementById('logoBtn').addEventListener('click', () => setView('home'));
      document.querySelectorAll('[data-nav]').forEach((btn) => {
        btn.addEventListener('click', () => setView(btn.dataset.nav));
      });
      document.querySelectorAll('[data-goto]').forEach((btn) => {
        btn.addEventListener('click', () => setView(btn.dataset.goto));
      });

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

      document.querySelectorAll('.chapter-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          activeChapter = Number(tab.dataset.chapter);
          renderChapter();
        });
      });

      document.getElementById('prevChapBtn').addEventListener('click', () => {
        if (activeChapter > 0) {
          activeChapter--;
          renderChapter();
        }
      });

      document.getElementById('nextChapBtn').addEventListener('click', () => {
        if (activeChapter < chapters.length - 1) {
          activeChapter++;
          renderChapter();
        }
      });

      document.querySelectorAll('.logo-part-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeLogoPart = btn.dataset.part;
          renderLogoPart();
        });
      });

      document.querySelectorAll('.filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeFilter = btn.dataset.filter;
          renderPortfolio();
        });
      });

      document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-open-work]');
        if (trigger) {
          openWorkModal(trigger.dataset.openWork);
        }
      });

      document.getElementById('closeModalBtn').addEventListener('click', closeWorkModal);
      document.getElementById('modalCloseSecondary').addEventListener('click', closeWorkModal);
      document.getElementById('workModal').addEventListener('click', (e) => {
        if (e.target.id === 'workModal') closeWorkModal();
      });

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

      document.querySelectorAll('.chip-btn').forEach((chip) => {
        chip.addEventListener('click', () => {
          const textarea = document.getElementById('inputMessage');
          const text = chip.dataset.chip;
          textarea.value = textarea.value.trim()
            ? textarea.value.trim() + '\n' + text
            : text;
          textarea.focus();
        });
      });

      document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('inputName').value.trim();
        const company = document.getElementById('inputCompany').value.trim();
        const contact = document.getElementById('inputContact').value.trim();
        const type = document.getElementById('inputType').value;
        const refWork = document.getElementById('inputRefWork').value.trim();
        const message = document.getElementById('inputMessage').value.trim();
        const err = document.getElementById('formError');

        if (!name || !contact || !message) {
          err.textContent = '성함, 연락처, 전하고 싶은 이야기는 꼭 입력해 주세요.';
          err.classList.remove('hidden');
          return;
        }

        err.classList.add('hidden');
        document.getElementById('submittedSummary').innerHTML = `
          <p><span class="font-semibold text-[#1d1d1f]">담당자:</span> ${name}${company ? ' (' + company + ')' : ''}</p>
          <p><span class="font-semibold text-[#1d1d1f]">연락처:</span> ${contact}</p>
          <p><span class="font-semibold text-[#1d1d1f]">영상 유형:</span> ${type}</p>
          ${refWork ? `<p><span class="font-semibold text-[#1d1d1f]">참고 작품:</span> ${refWork}</p>` : ''}
          <p class="pt-2 border-t border-black/[0.08]"><span class="font-semibold text-[#1d1d1f]">남기고 싶은 기억:</span> ${message.replace(/</g, '&lt;')}</p>
        `;

        const budget = document.getElementById('inputBudget').value;
        const timeline = document.getElementById('inputTimeline').value.trim();
        const marketingConsent = document.getElementById('inputConsent').checked;
        inquiries.unshift({
          id: 'inq_' + Date.now(),
          name,
          company,
          contact,
          type,
          refWork,
          budget,
          timeline,
          marketingConsent,
          message,
          status: 'new',
          memo: '',
          createdAt: new Date().toLocaleString('ko-KR')
        });
        saveState();
        renderAdmin();

      // ==================== EXPRESS + SQLITE BACKEND BRIDGE ====================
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
        } catch (_e) {
          showToast('백엔드 서버에 연결할 수 없습니다.');
          return false;
        }
      }

      async function syncPublicFromServer() {
        try {
          const [wRes, sRes] = await Promise.all([fetch('/api/works'), fetch('/api/settings')]);
          if (wRes.ok) { works = await wRes.json(); renderPortfolio(); }
          if (sRes.ok) { siteSettings = { ...defaultSettings, ...(await sRes.json()) }; applySiteSettings(); }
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
          if (stRes.ok) {
            const st = await stRes.json();
            events = { pageViews: st.totalViews, workClicks: st.workClicks };
          }
          if (inqRes.ok) {
            const rows = await inqRes.json();
            inquiries = rows.map((r) => ({
              id: r.id, name: r.name, company: r.company, contact: r.contact, type: r.type,
              refWork: r.ref_work, budget: r.budget, timeline: r.timeline,
              marketingConsent: Boolean(r.marketing_consent), message: r.message,
              status: r.status, memo: r.memo, createdAt: r.created_at
            }));
          }
          if (leadRes.ok) {
            const rows = await leadRes.json();
            leads = rows.map((r) => ({ id: r.id, email: r.email, company: r.company, source: r.source, createdAt: r.created_at }));
          }
          renderAdmin();
        } catch (_e) {}
      }

      // Track initial page view to SQLite
      fetch('/api/events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ eventType: 'page_view', target: 'home' }) }).catch(() => {});

      // Wire Admin openers with password check
      ['openAdminBtn', 'openAdminFromPortfolio'].forEach((id) => {
        const el = document.getElementById(id);
        const clone = el.cloneNode(true);
        el.parentNode.replaceChild(clone, el);
        clone.addEventListener('click', async () => {
          if (!(await ensureAdminAuth())) return;
          await syncPublicFromServer();
          await syncAdminFromServer();
          openAdminModal(id === 'openAdminFromPortfolio' ? 'works' : 'dashboard');
        });
      });

      // Wire Lead Capture Form -> POST /api/leads
      const lf = document.getElementById('leadForm');
      const lfClone = lf.cloneNode(true);
      lf.parentNode.replaceChild(lfClone, lf);
      lfClone.addEventListener('submit', async (e) => {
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
        const res = await fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, company, source: '회사소개서 요청' })
        });
        if (res.ok) {
          lfClone.reset();
          fb.textContent = '접수되었습니다. SQLite DB에 저장되었어요!';
          fb.className = 'mt-2 text-[12px] font-medium text-[#0066cc]';
          fb.classList.remove('hidden');
          showToast('이메일 리드가 서버 DB에 저장되었습니다.');
        }
      });

      // Wire Contact Form -> POST /api/inquiries
      const cf = document.getElementById('contactForm');
      const cfClone = cf.cloneNode(true);
      cf.parentNode.replaceChild(cfClone, cf);
      cfClone.addEventListener('submit', async (e) => {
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
        await fetch('/api/inquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, company, contact, type, refWork, budget, timeline, marketingConsent, message })
        });
        document.getElementById('submittedSummary').innerHTML = `
          <p><span class="font-semibold text-[#1d1d1f]">담당자:</span> ${name}${company ? ' (' + company + ')' : ''}</p>
          <p><span class="font-semibold text-[#1d1d1f]">연락처:</span> ${contact}</p>
          <p><span class="font-semibold text-[#1d1d1f]">영상 유형:</span> ${type} (${budget})</p>
          ${refWork ? `<p><span class="font-semibold text-[#1d1d1f]">참고 작품:</span> ${refWork}</p>` : ''}
          <p class="pt-2 border-t border-black/[0.08]"><span class="font-semibold text-[#1d1d1f]">남기고 싶은 기억:</span> ${message.replace(/</g, '&lt;')}</p>
        `;
        cfClone.classList.add('hidden');
        document.getElementById('formSuccess').classList.remove('hidden');
      });

      // Wire Admin Portfolio Form -> POST/PUT /api/works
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
        fd.append('request', document.getElementById('adminRequest').value.trim());
        fd.append('question', document.getElementById('adminQuestion').value.trim());
        fd.append('result', document.getElementById('adminResult').value.trim());
        const fileInput = document.getElementById('adminImageFile');
        if (fileInput.files && fileInput.files[0]) fd.append('imageFile', fileInput.files[0]);

        const url = editId ? '/api/works/' + encodeURIComponent(editId) : '/api/works';
        const res = await fetch(url, { method: editId ? 'PUT' : 'POST', headers: { 'x-admin-password': adminPassword }, body: fd });
        if (res.ok) {
          await syncPublicFromServer();
          resetAdminWorkForm();
          renderAdmin();
          showToast(editId ? 'DB에 수정 사항이 저장되었습니다.' : '새 포트폴리오가 DB에 등록되었습니다.');
        }
      });
      document.getElementById('cancelEditWorkBtn').addEventListener('click', resetAdminWorkForm);

      // Wire Site Settings Form -> PUT /api/settings
      const sf = document.getElementById('adminSettingsForm');
      const sfClone = sf.cloneNode(true);
      sf.parentNode.replaceChild(sfClone, sf);
      sfClone.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!(await ensureAdminAuth())) return;
        const payload = {
          heroEyebrow: document.getElementById('setHeroEyebrow').value.trim(),
          heroTitle: document.getElementById('setHeroTitle').value.trim(),
          heroSubtitle: document.getElementById('setHeroSubtitle').value.trim(),
          studioName: document.getElementById('setStudioName').value.trim(),
          studioAddress: document.getElementById('setStudioAddress').value.trim(),
          studioEmail: document.getElementById('setStudioEmail').value.trim(),
          studioHours: document.getElementById('setStudioHours').value.trim()
        };
        const res = await fetch('/api/settings', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', 'x-admin-password': adminPassword },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          siteSettings = await res.json();
          applySiteSettings();
          showToast('사이트 문구가 서버 DB에 저장되었습니다.');
        }
      });

      // Wire server-side deletes & status toggles
      document.getElementById('adminWorksList').addEventListener('click', async (e) => {
        const del = e.target.closest('[data-delete-work]');
        if (!del || !adminPassword) return;
        await fetch('/api/works/' + encodeURIComponent(del.dataset.deleteWork), { method: 'DELETE', headers: { 'x-admin-password': adminPassword } });
        await syncPublicFromServer();
        renderAdmin();
      }, true);

      document.getElementById('adminInquiriesList').addEventListener('click', async (e) => {
        const t = e.target.closest('[data-toggle-inq]');
        if (t && adminPassword) {
          const cur = inquiries.find((i) => i.id === t.dataset.toggleInq);
          await fetch('/api/inquiries/' + encodeURIComponent(t.dataset.toggleInq), {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json', 'x-admin-password': adminPassword },
            body: JSON.stringify({ status: cur && cur.status === 'done' ? 'new' : 'done' })
          });
          await syncAdminFromServer();
          return;
        }
        const d = e.target.closest('[data-delete-inq]');
        if (d && adminPassword) {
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
          navigator.clipboard.writeText(email).then(() => {
            showToast('이메일 주소가 복사되었습니다.');
          }).catch(() => fallbackCopy(email));
        } else {
          fallbackCopy(email);
        }
      });

      function fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          showToast('이메일 주소가 복사되었습니다.');
        } catch (err) {
          showToast('이메일을 직접 선택해 복사해 주세요.');
        }
        document.body.removeChild(ta);
      }

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeWorkModal();
      });

      function openAdminModal(tab) {
        activeAdminTab = tab || 'dashboard';
        renderAdmin();
        document.getElementById('adminModal').classList.remove('hidden');
      }

      function closeAdminModal() {
        document.getElementById('adminModal').classList.add('hidden');
      }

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

        document.querySelectorAll('.admin-tab-btn').forEach((btn) => {
          const isCur = btn.dataset.adminTab === activeAdminTab;
          btn.className = isCur
            ? 'admin-tab-btn px-4 py-1.5 rounded-full text-[13px] font-semibold bg-[#1d1d1f] text-white transition-all'
            : 'admin-tab-btn px-4 py-1.5 rounded-full text-[13px] font-medium text-[#6e6e73] hover:text-[#1d1d1f] transition-all';
        });

        document.getElementById('statViews').textContent = String(events.pageViews || 0);
        document.getElementById('statWorkClicks').textContent = String(events.workClicks || 0);
        document.getElementById('statInquiries').textContent = String(inquiries.length);
        document.getElementById('statLeads').textContent = String(leads.length);
        document.getElementById('adminLeadsCount').textContent = String(leads.length);

        document.getElementById('adminDashboardPanel').classList.toggle('hidden', activeAdminTab !== 'dashboard');
        document.getElementById('adminWorksPanel').classList.toggle('hidden', activeAdminTab !== 'works');
        document.getElementById('adminInquiriesPanel').classList.toggle('hidden', activeAdminTab !== 'inquiries');
        document.getElementById('adminSettingsPanel').classList.toggle('hidden', activeAdminTab !== 'settings');

        // Fill settings form
        document.getElementById('setHeroEyebrow').value = siteSettings.heroEyebrow;
        document.getElementById('setHeroTitle').value = siteSettings.heroTitle;
        document.getElementById('setHeroSubtitle').value = siteSettings.heroSubtitle;
        document.getElementById('setStudioName').value = siteSettings.studioName;
        document.getElementById('setStudioAddress').value = siteSettings.studioAddress;
        document.getElementById('setStudioEmail').value = siteSettings.studioEmail;
        document.getElementById('setStudioHours').value = siteSettings.studioHours;

        const leadsList = document.getElementById('adminLeadsList');
        if (leads.length === 0) {
          leadsList.innerHTML = '<div class="bg-white rounded-2xl p-6 text-center text-[13px] text-[#6e6e73]">수집된 이메일 리드가 아직 없습니다. 홈 하단의 회사소개서 신청 폼에서 테스트해 보세요.</div>';
        } else {
          leadsList.innerHTML = leads.map((ld) => `
            <div class="bg-white rounded-2xl px-4 py-3 flex items-center justify-between gap-3 text-[13px]">
              <div>
                <p class="font-semibold text-[#1d1d1f]">${ld.email}${ld.company ? ' · ' + ld.company : ''}</p>
                <p class="text-[11px] text-[#86868b]">${ld.source} · ${ld.createdAt}</p>
              </div>
              <button type="button" data-delete-lead="${ld.id}" class="px-3 py-1 rounded-full bg-[#f5f5f7] hover:bg-[#ffe5e5] text-[11px] font-medium text-[#d70015]">삭제</button>
            </div>
          `).join('');
        }

        const worksList = document.getElementById('adminWorksList');
        worksList.innerHTML = works.map((w) => `
          <div class="bg-white rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div class="flex items-center gap-3.5 min-w-0">
              <img src="${w.image}" alt="${w.title}" class="w-20 h-12 rounded-lg object-cover bg-black shrink-0" />
              <div class="min-w-0">
                <p class="text-[11px] font-semibold text-[#6e6e73]">${w.categoryLabel}</p>
                <p class="text-[15px] font-bold text-[#1d1d1f] truncate">${w.title}</p>
                <p class="text-[12px] text-[#6e6e73] truncate">${w.client}</p>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0 self-end sm:self-center">
              <button type="button" data-edit-work="${w.id}" class="px-3.5 py-1.5 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[12px] font-medium text-[#1d1d1f] transition-colors">수정</button>
              <button type="button" data-delete-work="${w.id}" class="px-3.5 py-1.5 rounded-full bg-[#f5f5f7] hover:bg-[#ffe5e5] text-[12px] font-medium text-[#d70015] transition-colors">삭제</button>
            </div>
          </div>
        `).join('');

        const inqList = document.getElementById('adminInquiriesList');
        if (inquiries.length === 0) {
          inqList.innerHTML = '<div class="bg-white rounded-2xl p-8 text-center text-[14px] text-[#6e6e73]">아직 접수된 문의가 없습니다. 문의 탭에서 테스트 문의를 남겨보세요.</div>';
        } else {
          inqList.innerHTML = inquiries.map((inq) => `
            <div class="bg-white rounded-2xl p-5 space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${inq.status === 'done' ? 'bg-[#e8f5e9] text-[#1b5e20]' : 'bg-[#e3f2fd] text-[#0066cc]'}">${inq.status === 'done' ? '상담완료' : '신규문의'}</span>
                  <span class="text-[15px] font-bold text-[#1d1d1f]">${inq.name}${inq.company ? ' (' + inq.company + ')' : ''}</span>
                  <span class="text-[12px] text-[#6e6e73]">· ${inq.type}</span>
                </div>
                <span class="text-[11px] text-[#86868b]">${inq.createdAt}</span>
              </div>
              <p class="text-[13px] text-[#6e6e73]">연락처: ${inq.contact}${inq.budget ? ' · 예산: ' + inq.budget : ''}${inq.timeline ? ' · 일정: ' + inq.timeline : ''}${inq.refWork ? ' · 참고: ' + inq.refWork : ''}${inq.marketingConsent ? ' · 소식수신동의' : ''}</p>
              <p class="text-[14px] text-[#1d1d1f] bg-[#f5f5f7] rounded-xl p-3">${inq.message.replace(/</g, '&lt;')}</p>
              <div class="flex justify-end gap-2 pt-1">
                <button type="button" data-toggle-inq="${inq.id}" class="px-3.5 py-1.5 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[12px] font-medium text-[#1d1d1f]">
                  ${inq.status === 'done' ? '신규로 되돌리기' : '상담완료 표시'}
                </button>
                <button type="button" data-delete-inq="${inq.id}" class="px-3.5 py-1.5 rounded-full bg-[#f5f5f7] hover:bg-[#ffe5e5] text-[12px] font-medium text-[#d70015]">삭제</button>
              </div>
            </div>
          `).join('');
        }
      }

      document.getElementById('openAdminBtn').addEventListener('click', () => openAdminModal('dashboard'));
      document.getElementById('openAdminFromPortfolio').addEventListener('click', () => openAdminModal('works'));
      document.getElementById('closeAdminBtn').addEventListener('click', closeAdminModal);
      document.getElementById('adminModal').addEventListener('click', (e) => {
        if (e.target.id === 'adminModal') closeAdminModal();
      });

      document.querySelectorAll('.admin-tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeAdminTab = btn.dataset.adminTab;
          renderAdmin();
        });
      });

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
        const request = document.getElementById('adminRequest').value.trim() || '“우리 브랜드의 결을 잘 담아주세요.”';
        const question = document.getElementById('adminQuestion').value.trim() || '“보고 나서 뭐가 기억에 남으면 좋겠어요?”';
        const result = document.getElementById('adminResult').value.trim() || '대화에서 찾은 핵심 장면을 중심으로 완성했습니다.';

        if (editId) {
          const idx = works.findIndex((w) => w.id === editId);
          if (idx !== -1) {
            works[idx] = {
              ...works[idx],
              title, category, categoryLabel, client, request, question, result,
              image: pendingUploadDataUrl || works[idx].image
            };
          }
          showToast('포트폴리오가 수정되었습니다.');
        } else {
          works.unshift({
            id: 'work_' + Date.now(),
            title, category, categoryLabel, client, request, question, result,
            image: pendingUploadDataUrl || defaultWorks[0].image
          });
          showToast('새 포트폴리오가 등록되었습니다.');
        }

        saveState();
        resetAdminWorkForm();
        renderPortfolio();
        renderAdmin();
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
          saveState();
          renderPortfolio();
          renderAdmin();
          showToast('포트폴리오가 삭제되었습니다.');
        }
      });

      document.getElementById('adminInquiriesList').addEventListener('click', (e) => {
        const toggleBtn = e.target.closest('[data-toggle-inq]');
        if (toggleBtn) {
          const inq = inquiries.find((i) => i.id === toggleBtn.dataset.toggleInq);
          if (inq) {
            inq.status = inq.status === 'done' ? 'new' : 'done';
            saveState();
            renderAdmin();
          }
          return;
        }
        const delBtn = e.target.closest('[data-delete-inq]');
        if (delBtn) {
          inquiries = inquiries.filter((i) => i.id !== delBtn.dataset.deleteInq);
          saveState();
          renderAdmin();
          showToast('문의 내역이 삭제되었습니다.');
        }
      });

      document.getElementById('exportJsonBtn').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify({ works, inquiries, leads, events, siteSettings }, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'sine_studio_db.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast('데이터가 JSON 파일로 백업되었습니다.');
      });

      document.getElementById('importJsonInput').addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || '{}'));
            if (Array.isArray(parsed.works)) works = parsed.works;
            if (Array.isArray(parsed.inquiries)) inquiries = parsed.inquiries;
            saveState();
            renderPortfolio();
            renderAdmin();
            showToast('JSON 데이터를 불러왔습니다.');
          } catch (_err) {
            showToast('올바른 JSON 파일이 아닙니다.');
          }
        };
        reader.readAsText(file);
        e.target.value = '';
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
        leads.unshift({
          id: 'lead_' + Date.now(),
          email,
          company,
          source: '회사소개서 요청',
          createdAt: new Date().toLocaleString('ko-KR')
        });
        saveState();
        renderAdmin();
        document.getElementById('leadForm').reset();
        fb.textContent = '접수되었습니다. 관리자 DB에 저장되었어요!';
        fb.className = 'mt-2 text-[12px] font-medium text-[#0066cc]';
        fb.classList.remove('hidden');
        showToast('회사소개서 요청 이메일이 DB에 수집되었습니다.');
      });

      document.getElementById('adminLeadsList').addEventListener('click', (e) => {
        const del = e.target.closest('[data-delete-lead]');
        if (!del) return;
        leads = leads.filter((l) => l.id !== del.dataset.deleteLead);
        saveState();
        renderAdmin();
        showToast('리드가 삭제되었습니다.');
      });

      document.getElementById('adminSettingsForm').addEventListener('submit', (e) => {
        e.preventDefault();
        siteSettings = {
          heroEyebrow: document.getElementById('setHeroEyebrow').value.trim() || defaultSettings.heroEyebrow,
          heroTitle: document.getElementById('setHeroTitle').value.trim() || defaultSettings.heroTitle,
          heroSubtitle: document.getElementById('setHeroSubtitle').value.trim() || defaultSettings.heroSubtitle,
          studioName: document.getElementById('setStudioName').value.trim() || defaultSettings.studioName,
          studioAddress: document.getElementById('setStudioAddress').value.trim() || defaultSettings.studioAddress,
          studioEmail: document.getElementById('setStudioEmail').value.trim() || defaultSettings.studioEmail,
          studioHours: document.getElementById('setStudioHours').value.trim() || defaultSettings.studioHours
        };
        saveState();
        applySiteSettings();
        showToast('사이트 문구와 연락처가 즉시 반영되었습니다.');
      });

      document.getElementById('exportInquiriesCsvBtn').addEventListener('click', () => {
        downloadCsv('sine_inquiries.csv', ['createdAt', 'status', 'name', 'company', 'contact', 'type', 'budget', 'timeline', 'refWork', 'marketingConsent', 'message'], inquiries);
        showToast('문의 DB가 엑셀용 CSV로 다운로드되었습니다.');
      });

      document.getElementById('exportLeadsCsvBtn').addEventListener('click', () => {
        downloadCsv('sine_leads.csv', ['createdAt', 'email', 'company', 'source'], leads);
        showToast('이메일 리드 DB가 엑셀용 CSV로 다운로드되었습니다.');
      });

      applySiteSettings();
      setView('home');
      renderChapter();
      renderLogoPart();
      renderPortfolio();
      renderAdmin();
    })();
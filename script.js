 (function () {
      'use strict';

      const PAGES = ['inicio', 'login', 'painel', 'mapa'];
      const STORAGE = {
        user: 'escolaria:user', session: 'escolaria:session',
        lunch: 'escolaria:lunch',
        readNotices: 'escolaria:notices:read', readNews: 'escolaria:news:read',
      };
      const DEFAULT_USER = {
        name: 'Duke Cavalcanti', className: 'Teste',
        email: 'aluno@escola.edu.br', photo: null,
        matricula: '2025-00142', validade: '12/2026',
      };

      const WEEKDAYS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
      const WEEKDAY_LABELS = {
        dom: 'Domingo', seg: 'Segunda-feira', ter: 'Terça-feira',
        qua: 'Quarta-feira', qui: 'Quinta-feira', sex: 'Sexta-feira', sab: 'Sábado',
      };

      const SCHEDULE = {
        seg: [
          { n: 1, start: '07:00', end: '07:50', subject: 'Matemática',      room: 'Sala 1' },
          { n: 2, start: '07:50', end: '08:40', subject: 'Matemática',      room: 'Sala 1' },
          { n: 3, start: '09:00', end: '09:50', subject: 'Português',       room: 'Sala 2' },
          { n: 4, start: '09:50', end: '10:40', subject: 'Português',       room: 'Sala 2' },
          { n: 5, start: '10:50', end: '11:40', subject: 'História',        room: 'Sala 3' },
          { n: 6, start: '11:40', end: '12:30', subject: 'Inglês',          room: 'Sala 1' },
        ],
        ter: [
          { n: 1, start: '07:00', end: '07:50', subject: 'Física',          room: 'Laboratório' },
          { n: 2, start: '07:50', end: '08:40', subject: 'Física',          room: 'Laboratório' },
          { n: 3, start: '09:00', end: '09:50', subject: 'Química',         room: 'Laboratório' },
          { n: 4, start: '09:50', end: '10:40', subject: 'Química',         room: 'Laboratório' },
          { n: 5, start: '10:50', end: '11:40', subject: 'Filosofia',       room: 'Sala 2' },
          { n: 6, start: '11:40', end: '12:30', subject: 'Educação física', room: 'Quadra' },
        ],
        qua: [
          { n: 1, start: '07:00', end: '07:50', subject: 'Biologia',        room: 'Laboratório' },
          { n: 2, start: '07:50', end: '08:40', subject: 'Sociologia',      room: 'Sala 3' },
          { n: 3, start: '09:00', end: '09:50', subject: 'Programação web', room: 'Laboratório' },
          { n: 4, start: '09:50', end: '10:40', subject: 'Programação web', room: 'Laboratório' },
          { n: 5, start: '10:50', end: '11:40', subject: 'Geografia',       room: 'Sala 2' },
          { n: 6, start: '11:40', end: '12:30', subject: 'Ciências da natureza', room: 'Laboratório' },
        ],
        qui: [
          { n: 1, start: '07:00', end: '07:50', subject: 'Matemática',      room: 'Sala 1' },
          { n: 2, start: '07:50', end: '08:40', subject: 'Matemática',      room: 'Sala 1' },
          { n: 3, start: '09:00', end: '09:50', subject: 'Português',       room: 'Sala 2' },
          { n: 4, start: '09:50', end: '10:40', subject: 'Artes',           room: 'Sala 3' },
          { n: 5, start: '10:50', end: '11:40', subject: 'História',        room: 'Sala 3' },
          { n: 6, start: '11:40', end: '12:30', subject: 'Inglês',          room: 'Sala 1' },
        ],
        sex: [
          { n: 1, start: '07:00', end: '07:50', subject: 'Geografia',       room: 'Sala 2' },
          { n: 2, start: '07:50', end: '08:40', subject: 'História',        room: 'Sala 3' },
          { n: 3, start: '09:00', end: '09:50', subject: 'Programação web', room: 'Laboratório' },
          { n: 4, start: '09:50', end: '10:40', subject: 'Programação web', room: 'Laboratório' },
          { n: 5, start: '10:50', end: '11:40', subject: 'Biologia',        room: 'Laboratório' },
          { n: 6, start: '11:40', end: '12:30', subject: 'Educação física', room: 'Quadra' },
        ],
      };

      const GRADES = [
        { subject: 'Matemática',           icon: 'i-grades',  b1: 8.5, b2: 7.0, b3: 9.0, b4: 8.0 },
        { subject: 'Português',            icon: 'i-book',    b1: 7.5, b2: 8.0, b3: 7.5, b4: 8.5 },
        { subject: 'Biologia',             icon: 'i-flask',   b1: 9.0, b2: 8.5, b3: 9.5, b4: 9.0 },
        { subject: 'Programação web',      icon: 'i-grades',  b1: 10,  b2: 9.5, b3: 10,  b4: 9.5 },
        { subject: 'Geografia',            icon: 'i-map',     b1: 7.0, b2: 7.5, b3: 8.0, b4: 7.5 },
        { subject: 'História',             icon: 'i-book',    b1: 8.0, b2: 8.5, b3: 7.5, b4: 8.0 },
        { subject: 'Sociologia',           icon: 'i-user',    b1: 8.5, b2: 9.0, b3: 8.5, b4: 9.0 },
        { subject: 'Filosofia',            icon: 'i-book',    b1: 7.5, b2: 8.0, b3: 8.5, b4: 8.0 },
        { subject: 'Física',               icon: 'i-flask',   b1: 6.5, b2: 7.0, b3: 7.5, b4: 8.0 },
        { subject: 'Química',              icon: 'i-flask',   b1: 7.0, b2: 7.5, b3: 8.0, b4: 8.5 },
        { subject: 'Inglês',               icon: 'i-book',    b1: 9.0, b2: 9.5, b3: 9.0, b4: 9.5 },
        { subject: 'Educação física',      icon: 'i-court',   b1: 10,  b2: 10,  b3: 10,  b4: 10 },
        { subject: 'Artes',                icon: 'i-book',    b1: 8.0, b2: 8.5, b3: 9.0, b4: 8.5 },
        { subject: 'Ciências da natureza', icon: 'i-flask',   b1: 8.0, b2: 8.5, b3: 8.0, b4: 8.5 },
      ];

      const ATTENDANCE = {
        total: 160, present: 152,
        absences: [
          { date: '12/04/2025', subject: 'História',  reason: 'Atestado médico' },
          { date: '05/04/2025', subject: 'Física',    reason: 'Falta' },
          { date: '28/03/2025', subject: 'Química',   reason: 'Falta' },
          { date: '20/03/2025', subject: 'Filosofia', reason: 'Falta' },
          { date: '12/03/2025', subject: 'Português', reason: 'Atestado médico' },
          { date: '05/03/2025', subject: 'Matemática', reason: 'Falta' },
          { date: '28/02/2025', subject: 'Geografia', reason: 'Falta' },
          { date: '20/02/2025', subject: 'Inglês',    reason: 'Falta' },
        ],
      };

      const NEWS = [
        { id: 'n1', title: 'Feira de Ciências 2025', date: '24/04/2025',
          summary: 'Inscrições abertas para projetos até 30/04.',
          body: 'A Feira de Ciências anual acontecerá em 15/05 no pátio da escola. Os grupos devem inscrever seus projetos até 30/04 com o professor orientador. Haverá premiação para os três melhores projetos.' },
        { id: 'n2', title: 'Simulado ENEM', date: '22/04/2025',
          summary: 'Prova neste sábado, às 8h.',
          body: 'O simulado do ENEM será aplicado neste sábado às 8h no refeitório. Traga documento com foto e caneta azul ou preta. Duração: 5h30.' },
        { id: 'n3', title: 'Reunião de pais e responsáveis', date: '20/04/2025',
          summary: 'Próxima sexta, 19h, no auditório.',
          body: 'Reunião de pais e responsáveis na próxima sexta-feira às 19h no auditório. Serão discutidos o desempenho do bimestre e o calendário do próximo período.' },
      ];

      const NOTICES = [
        { id: 'a1', title: 'Atualização do calendário',    body: 'O recesso de maio foi antecipado para 12/05.', date: '24/04' },
        { id: 'a2', title: 'Novo horário do laboratório',  body: 'A partir de 02/05 o laboratório abre às 13h.', date: '23/04' },
        { id: 'a3', title: 'Uso do uniforme',              body: 'A partir de segunda, o uso do uniforme completo será obrigatório.', date: '22/04' },
      ];

      const MAP_AREAS = [
        { name: 'Biblioteca',  icon: 'i-book',    x: 1,  y: 1,  w: 22, h: 48, door: 'bottom', info: 'Livros e área de estudo',
          bg: 'repeating-linear-gradient(90deg,#9C7248 0 14px,#F1E3CC 14px 44px)' },
        { name: 'Sala 1',      icon: 'i-book',    x: 23, y: 1,  w: 19, h: 35, door: 'bottom', info: 'Sala de aula',
          bg: 'radial-gradient(ellipse at center,#C9A472 0 45%,transparent 48%) 0 0/44px 36px,#F4EBDD' },
        { name: 'Sala 2',      icon: 'i-book',    x: 42, y: 1,  w: 19, h: 35, door: 'bottom', info: 'Sala de aula',
          bg: 'radial-gradient(ellipse at center,#C9A472 0 45%,transparent 48%) 0 0/44px 36px,#F4EBDD' },
        { name: 'Sala 3',      icon: 'i-book',    x: 61, y: 1,  w: 19, h: 35, door: 'bottom', info: 'Sala de aula',
          bg: 'radial-gradient(ellipse at center,#C9A472 0 45%,transparent 48%) 0 0/44px 36px,#F4EBDD' },
        { name: 'Secretaria',  icon: 'i-office',  x: 80, y: 1,  w: 19, h: 35, door: 'bottom', info: 'Atendimento e documentos',
          bg: 'repeating-linear-gradient(0deg,#C5D5DA 0 1px,transparent 1px 22px),repeating-linear-gradient(90deg,#C5D5DA 0 1px,transparent 1px 22px),#EEF4F5' },
        { name: 'Laboratório', icon: 'i-flask',   x: 23, y: 49, w: 26, h: 24, door: 'top',    info: 'Informática e ciências',
          bg: 'radial-gradient(ellipse at center,#5F8FA3 0 45%,transparent 48%) 0 0/38px 30px,#E3EEF1' },
        { name: 'Banheiros',   icon: 'i-user',    x: 49, y: 49, w: 12, h: 24, door: 'top',    info: 'Sanitários',
          bg: 'repeating-linear-gradient(0deg,#C5D5DA 0 1px,transparent 1px 22px),repeating-linear-gradient(90deg,#C5D5DA 0 1px,transparent 1px 22px),#EEF4F5' },
        { name: 'Refeitório',  icon: 'i-utensils', x: 61, y: 49, w: 38, h: 24, door: 'top',   info: 'Almoço e lanches',
          bg: 'radial-gradient(ellipse at center,#D9A25F 0 45%,transparent 48%) 0 0/56px 44px,#FBF1E2' },
        { name: 'Pátio',       icon: 'i-tree',    x: 1,  y: 73, w: 48, h: 26, door: 'top',    info: 'Área de convivência',
          bg: 'radial-gradient(ellipse at center,#4F8F4A 0 45%,transparent 48%) 0 0/90px 70px,#CFE3BF' },
        { name: 'Quadra',      icon: 'i-court',   x: 61, y: 73, w: 38, h: 26, door: 'top',    info: 'Esportes e eventos',
          bg: 'linear-gradient(90deg,transparent calc(50% - 2px),#fff 0 calc(50% + 2px),transparent 0),radial-gradient(circle,transparent 0 30px,#fff 31px 34px,transparent 35px),#C9704A' },
      ];

      function lsGet(k, f) { try { const r = localStorage.getItem(k); return r == null ? f : JSON.parse(r); } catch { return f; } }
      function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }

      function loadUser() {
        const u = lsGet(STORAGE.user, null);
        return u && typeof u === 'object' ? Object.assign({}, DEFAULT_USER, u) : Object.assign({}, DEFAULT_USER);
      }
      function saveUser() { lsSet(STORAGE.user, state.user); }
      function loadSet(k) { const a = lsGet(k, []); return new Set(Array.isArray(a) ? a : []); }
      function saveSet(k, s) { lsSet(k, [...s]); }
      function saveLunch() { saveSet(STORAGE.lunch, state.lunch); }
      function loadSession() { return lsGet(STORAGE.session, false) === true; }
      function saveSession(on) { lsSet(STORAGE.session, !!on); }

      const state = {
        user: loadUser(),
        lunch: loadSet(STORAGE.lunch),
        readNotices: loadSet(STORAGE.readNotices),
        readNews: loadSet(STORAGE.readNews),
        selectedArea: 0,
        lastFocused: null,
      };

      const $  = (s, r = document) => r.querySelector(s);
      const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

      function icon(name, cls = '') {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'icon' + (cls ? ' ' + cls : ''));
        svg.setAttribute('aria-hidden', 'true');
        const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
        use.setAttribute('href', '#' + name);
        svg.appendChild(use);
        return svg;
      }

      function parseTime(hhmm) { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; }
      function nowMinutes() { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
      function todayKey() { return WEEKDAYS[new Date().getDay()]; }
      function todayISO() {
        const d = new Date(); const p = n => String(n).padStart(2, '0');
        return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
      }
      function formatDateBR(iso) { const [y, m, d] = iso.split('-'); return `${d}/${m}/${y}`; }

      function showPage(page) {
        $$('.page').forEach(el => el.classList.remove('active'));
        const target = $('#page-' + page);
        if (target) target.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'auto' });
        if (page === 'painel') refreshPainel();
        if (page === 'mapa')  refreshMapRoute();
      }
      function go(page) {
        if (window.location.hash === '#' + page) showPage(page);
        else window.location.hash = page;
      }
      window.addEventListener('hashchange', () => {
        const page = window.location.hash.slice(1) || 'inicio';
        if (PAGES.includes(page)) showPage(page);
      });

      /* ---------- Login ---------- */
      function setEmailError(msg) {
        const field = $('#field-email');
        const err   = $('#email-error');
        err.textContent = msg || '';
        field.classList.toggle('has-error', !!msg);
        if (msg) $('#login-email').setAttribute('aria-invalid', 'true');
        else     $('#login-email').removeAttribute('aria-invalid');
      }
      function handleLogin(e) {
        e.preventDefault();
        const email = $('#login-email').value.trim();
        if (!email) {
          setEmailError('Informe seu e-mail ou telefone.');
          $('#login-email').focus();
          return;
        }
        setEmailError('');
        state.user.email = email;
        saveUser();
        saveSession($('#remember-me').checked);
        go('painel'); switchTab('resumo');
        showToast('Login realizado com sucesso!');
      }
      function socialLogin(provider) {
        saveSession(true); go('painel'); switchTab('resumo');
        showToast('Conectado com ' + provider + '.');
      }
      function logout() { saveSession(false); go('login'); showToast('Você saiu do sistema.'); }

      /* ---------- Mostrar/ocultar senha ---------- */
      function togglePassword() {
        const input = $('#login-senha');
        const btn   = $('#toggle-password');
        const use   = $('#toggle-eye');
        const show  = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.setAttribute('aria-label', show ? 'Ocultar senha' : 'Mostrar senha');
        btn.setAttribute('aria-pressed', show ? 'true' : 'false');
        use.setAttribute('href', show ? '#i-eye-off' : '#i-eye');
        input.focus();
      }

      /* ---------- Painel ---------- */
      function switchTab(tab) {
        $$('.painel-section').forEach(el => el.classList.remove('active'));
        const sec = $('#tab-' + tab);
        if (sec) sec.classList.add('active');
        $$('.nav-btn[data-tab]').forEach(btn => {
          const on = btn.dataset.tab === tab;
          btn.classList.toggle('active', on);
          if (on) btn.setAttribute('aria-current', 'true');
          else btn.removeAttribute('aria-current');
        });
        if (tab === 'notas')      renderGrades();
        if (tab === 'frequencia') renderAttendance();
        if (tab === 'id')         renderIdCard();
        if (tab === 'dados')      fillProfileForm();
      }
      function refreshPainel() {
        renderHeader(); renderSchedule(); renderNotices(); renderNews(); renderLunch();
      }

      function initials(name) {
        return name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || '?';
      }
      function paintAvatar(el) {
        el.replaceChildren();
        if (state.user.photo) {
          const img = document.createElement('img'); img.src = state.user.photo; img.alt = '';
          el.appendChild(img);
        } else el.textContent = initials(state.user.name);
      }
      function renderHeader() {
        $('#student-name').textContent = state.user.name;
        $('#student-sub').textContent  = state.user.className;
        paintAvatar($('#student-avatar'));
      }

      function renderSchedule() {
        const container = $('#schedule-rows');
        const titleText = $('#schedule-title-text');
        const day       = todayKey();
        const slots     = SCHEDULE[day] || [];
        titleText.textContent = `Horário · ${WEEKDAY_LABELS[day]}`;
        container.replaceChildren();

        if (!slots.length) {
          const p = document.createElement('p');
          p.style.color = 'var(--muted)'; p.style.padding = '8px 0';
          p.textContent = 'Sem aulas hoje.';
          container.appendChild(p); return;
        }

        const now = nowMinutes();
        let currentIdx = -1, nextIdx = -1;
        for (let i = 0; i < slots.length; i++) {
          const s = parseTime(slots[i].start), e = parseTime(slots[i].end);
          if (now >= s && now < e) { currentIdx = i; break; }
          if (now < s && nextIdx === -1) nextIdx = i;
        }
        if (currentIdx !== -1 && currentIdx + 1 < slots.length) nextIdx = currentIdx + 1;

        slots.forEach((slot, i) => {
          const row = document.createElement('div');
          row.className = 'schedule-row';
          if (i === currentIdx) row.classList.add('now');
          else if (now >= parseTime(slot.end)) row.classList.add('past');
          else if (i === nextIdx) row.classList.add('next');

          const n = document.createElement('strong');
          n.textContent = `${slot.n}ª`; n.style.minWidth = '40px';

          const time = document.createElement('span');
          time.className = 'schedule-time';
          time.append(icon('i-clock', 'icon-sm'), `${slot.start}–${slot.end}`);

          const subj = document.createElement('span');
          subj.style.flex = '1';
          subj.style.display = 'inline-flex';
          subj.style.alignItems = 'center';
          subj.style.gap = '8px';
          subj.append(icon('i-book', 'icon-sm'), slot.subject);

          const room = document.createElement('span');
          room.className = 'schedule-room';
          room.append(icon('i-pin', 'icon-sm'), slot.room);

          row.append(n, time, subj, room);

          if (i === currentIdx) {
            const b = document.createElement('span');
            b.className = 'status-badge now';
            b.append(icon('i-clock', 'icon-sm'), 'Agora');
            row.appendChild(b);
          } else if (i === nextIdx) {
            const b = document.createElement('span');
            b.className = 'status-badge pending';
            b.append(icon('i-chevron-right', 'icon-sm'), 'Próxima');
            row.appendChild(b);
          }
          container.appendChild(row);
        });
      }

      function renderNotices() {
        const list = $('#notices-list'); list.replaceChildren();
        NOTICES.forEach(n => {
          const item = document.createElement('div');
          const unread = !state.readNotices.has(n.id);
          item.className = 'notice-item' + (unread ? ' unread' : '');
          item.setAttribute('role', 'button'); item.tabIndex = 0;

          const ic = document.createElement('div');
          ic.className = 'notice-icon';
          ic.appendChild(icon('i-bell', 'icon-sm'));

          const body = document.createElement('div');
          body.className = 'notice-body';
          const h = document.createElement('h3'); h.textContent = n.title;
          const p = document.createElement('p'); p.textContent = n.body;
          const meta = document.createElement('span');
          meta.className = 'news-meta'; meta.textContent = n.date;
          body.append(h, p, meta);

          item.append(ic, body);

          const toggle = () => {
            if (state.readNotices.has(n.id)) state.readNotices.delete(n.id);
            else state.readNotices.add(n.id);
            saveSet(STORAGE.readNotices, state.readNotices);
            renderNotices();
          };
          item.addEventListener('click', toggle);
          item.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
          });
          list.appendChild(item);
        });
      }

      function renderNews() {
        const list = $('#news-list'); list.replaceChildren();
        NEWS.forEach(n => {
          const item = document.createElement('div');
          const unread = !state.readNews.has(n.id);
          item.className = 'news-item' + (unread ? ' unread' : '');
          item.setAttribute('role', 'button'); item.tabIndex = 0;

          const ic = document.createElement('div');
          ic.className = 'notice-icon';
          ic.appendChild(icon('i-news', 'icon-sm'));

          const body = document.createElement('div');
          body.className = 'news-body';
          const h = document.createElement('h3'); h.textContent = n.title;
          const p = document.createElement('p'); p.textContent = n.summary;
          const meta = document.createElement('span');
          meta.className = 'news-meta'; meta.textContent = n.date;
          body.append(h, p, meta);

          item.append(ic, body);

          const open = () => openNewsModal(n);
          item.addEventListener('click', open);
          item.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
          });
          list.appendChild(item);
        });
      }

      function openNewsModal(news) {
        if (!state.readNews.has(news.id)) {
          state.readNews.add(news.id);
          saveSet(STORAGE.readNews, state.readNews);
          renderNews();
        }
        const wrapper = document.createElement('div');
        const meta = document.createElement('p');
        meta.style.fontSize = '13px'; meta.style.color = 'var(--muted)';
        meta.style.marginBottom = '12px'; meta.textContent = news.date;
        const body = document.createElement('p'); body.textContent = news.body;
        wrapper.append(meta, body);
        openModal('Notícias do dia', wrapper, [
          { label: 'Fechar', variant: 'accent', onClick: closeModal },
        ], 'i-news');
      }

      function renderLunch() {
        const list = $('#lunch-list'); list.replaceChildren();
        const sorted = [...state.lunch].sort();
        if (!sorted.length) {
          const p = document.createElement('p');
          p.style.color = 'var(--muted)'; p.style.fontSize = '13px';
          p.textContent = 'Nenhuma autorização registrada.';
          list.appendChild(p); return;
        }
        sorted.forEach(date => {
          const item = document.createElement('div');
          item.className = 'lunch-item';
          const span = document.createElement('span');
          span.append(icon('i-calendar-check', 'icon-sm'), formatDateBR(date));
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.setAttribute('aria-label', `Remover autorização de ${formatDateBR(date)}`);
          btn.appendChild(icon('i-x', 'icon-sm'));
          btn.addEventListener('click', () => {
            state.lunch.delete(date); saveLunch(); renderLunch();
            showToast('Autorização removida.');
          });
          item.append(span, btn); list.appendChild(item);
        });
      }
      function authorizeLunch() {
        const date = $('#lunch-date').value;
        if (!date) { showToast('Escolha uma data.'); return; }
        if (state.lunch.has(date)) { showToast('Data já autorizada.'); return; }
        state.lunch.add(date); saveLunch(); renderLunch();
        showToast(`Almoço autorizado para ${formatDateBR(date)}.`);
      }

      function renderGrades() {
        const tbody = $('#grades-body'); tbody.replaceChildren();
        GRADES.forEach(g => {
          const avg = (g.b1 + g.b2 + g.b3 + g.b4) / 4;
          const tr = document.createElement('tr');

          const tdSubj = document.createElement('td');
          const wrap = document.createElement('span');
          wrap.className = 'subject-cell';
          wrap.append(icon(g.icon, 'icon-sm'), g.subject);
          tdSubj.appendChild(wrap);
          tr.appendChild(tdSubj);

          [g.b1, g.b2, g.b3, g.b4, avg].forEach((v, i) => {
            const td = document.createElement('td');
            td.textContent = v.toFixed(1);
            if (i === 4) td.style.fontWeight = '700';
            tr.appendChild(td);
          });

          const tdStatus = document.createElement('td');
          const badge = document.createElement('span');
          badge.className = avg >= 6 ? 'status-badge' : 'status-badge pending';
          badge.append(icon(avg >= 6 ? 'i-check' : 'i-absences', 'icon-sm'),
                       avg >= 6 ? 'Aprovado' : 'Recuperação');
          tdStatus.appendChild(badge);
          tr.appendChild(tdStatus);

          tbody.appendChild(tr);
        });
      }

      function renderAttendance() {
        const pct = Math.round((ATTENDANCE.present / ATTENDANCE.total) * 100);
        $('#attendance-pct').textContent      = pct + '%';
        $('#attendance-present').textContent  = ATTENDANCE.present;
        $('#attendance-total').textContent    = ATTENDANCE.total;
        $('#attendance-absences').textContent = ATTENDANCE.total - ATTENDANCE.present;
        $('#quick-attendance').textContent    = `Frequência · ${pct}%`;

        const list = $('#absences-list'); list.replaceChildren();
        ATTENDANCE.absences.forEach(a => {
          const row = document.createElement('div');
          row.className = 'schedule-row';
          const date = document.createElement('strong');
          date.textContent = a.date; date.style.minWidth = '96px';
          const subj = document.createElement('span');
          subj.style.flex = '1';
          subj.style.display = 'inline-flex';
          subj.style.alignItems = 'center';
          subj.style.gap = '8px';
          subj.append(icon('i-book', 'icon-sm'), a.subject);
          const reason = document.createElement('span');
          reason.className = 'status-badge' + (a.reason === 'Falta' ? ' pending' : '');
          reason.append(icon(a.reason === 'Falta' ? 'i-absences' : 'i-check', 'icon-sm'), a.reason);
          row.append(date, subj, reason);
          list.appendChild(row);
        });
      }

      function renderIdCard() {
        $('#id-card-name').textContent      = state.user.name;
        $('#id-card-class').textContent     = 'Turma: ' + state.user.className;
        $('#id-card-matricula').textContent = 'Matrícula: ' + state.user.matricula;
        $('#id-card-validade').textContent  = 'Validade: ' + state.user.validade;
        paintAvatar($('#id-card-avatar'));
      }

      function fillProfileForm() {
        $('#profile-name').value  = state.user.name;
        $('#profile-sub').value   = state.user.className;
        $('#profile-email').value = state.user.email;
        paintAvatar($('#profile-avatar'));
      }
      function saveProfile(e) {
        e.preventDefault();
        const name = $('#profile-name').value.trim() || DEFAULT_USER.name;
        const cls  = $('#profile-sub').value.trim()  || DEFAULT_USER.className;
        const mail = $('#profile-email').value.trim();
        state.user.name = name; state.user.className = cls; state.user.email = mail;
        saveUser(); refreshPainel(); renderIdCard();
        showToast('Dados atualizados com sucesso!');
        switchTab('resumo');
      }
      function handlePhotoFile(file) {
        if (!file) return;
        if (!/^image\//.test(file.type)) { showToast('Selecione um arquivo de imagem.'); return; }
        if (file.size > 1024 * 1024) { showToast('Imagem acima de 1 MB.'); return; }
        const reader = new FileReader();
        reader.onload = () => {
          state.user.photo = String(reader.result);
          saveUser(); refreshPainel(); renderIdCard();
          paintAvatar($('#profile-avatar'));
          showToast('Foto atualizada.');
        };
        reader.readAsDataURL(file);
      }
      function removePhoto() {
        if (!state.user.photo) return;
        state.user.photo = null; saveUser(); refreshPainel(); renderIdCard();
        paintAvatar($('#profile-avatar'));
        showToast('Foto removida.');
      }

      function getFocusable(root) {
        return root.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), ' +
          'select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
      }
      function onModalKeydown(e) {
        if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
        if (e.key !== 'Tab') return;
        const box = $('.modal-box');
        const f = Array.from(getFocusable(box));
        if (!f.length) { e.preventDefault(); return; }
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      function openModal(title, bodyContent, actions, iconName) {
        state.lastFocused = document.activeElement;
        $('#modal-title-text').textContent = title;
        if (iconName) {
          const svg = $('#modal-title svg use');
          if (svg) svg.setAttribute('href', '#' + iconName);
        }

        const bodyEl = $('#modal-body');
        bodyEl.replaceChildren();
        if (typeof bodyContent === 'string')   bodyEl.innerHTML = bodyContent;
        else if (bodyContent instanceof Node)  bodyEl.appendChild(bodyContent);
        else if (Array.isArray(bodyContent))   bodyContent.forEach(n => bodyEl.appendChild(n));

        const actionsEl = $('#modal-actions');
        actionsEl.replaceChildren();
        (actions || []).forEach(act => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = act.variant === 'accent' ? 'btn-accent' : 'btn-outline';
          btn.textContent = act.label;
          if (typeof act.onClick === 'function') btn.addEventListener('click', act.onClick);
          actionsEl.appendChild(btn);
        });

        const backdrop = $('#modal-backdrop');
        backdrop.classList.add('open');
        backdrop.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        const box = $('.modal-box');
        (Array.from(getFocusable(box))[0] || box).focus();

        document.removeEventListener('keydown', onModalKeydown);
        document.addEventListener('keydown', onModalKeydown);
      }
      function closeModal() {
        const backdrop = $('#modal-backdrop');
        backdrop.classList.remove('open');
        backdrop.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        document.removeEventListener('keydown', onModalKeydown);
        if (state.lastFocused && typeof state.lastFocused.focus === 'function') state.lastFocused.focus();
        state.lastFocused = null;
      }

      function generatePassword(len = 10) {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789@#';
        const buf = new Uint32Array(len);
        if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(buf);
        else for (let i = 0; i < len; i++) buf[i] = Math.floor(Math.random() * 0xffffffff);
        let out = '';
        for (let i = 0; i < len; i++) out += chars[buf[i] % chars.length];
        return out;
      }
      function openPasswordModal() {
        const pwd = generatePassword();
        const wrapper = document.createElement('div');
        const p1 = document.createElement('p');
        p1.textContent = 'Use a senha gerada abaixo para acessar sua conta:';
        const code = document.createElement('p');
        code.className = 'generated-password'; code.textContent = pwd;
        wrapper.append(p1, code);

        openModal('Gerar senha temporária', wrapper, [
          { label: 'Fechar', variant: 'outline', onClick: closeModal },
          { label: 'Usar senha', variant: 'accent', onClick: () => {
              $('#login-senha').value = pwd; closeModal();
              showToast('Senha preenchida no campo de login.');
            },
          },
        ], 'i-id');
      }

      let toastTimer = null;
      function showToast(msg) {
        const t = $('#toast');
        $('#toast-text').textContent = msg;
        t.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
      }

      function buildMap() {
        const canvas = $('#map-canvas');
        canvas.querySelectorAll('.map-area').forEach(el => el.remove());
        MAP_AREAS.forEach((area, i) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'map-area' + (i === state.selectedArea ? ' selected' : '');
          btn.dataset.index = String(i);
          btn.setAttribute('aria-pressed', i === state.selectedArea ? 'true' : 'false');
          btn.style.left = area.x + '%'; btn.style.top = area.y + '%';
          btn.style.width = area.w + '%'; btn.style.height = area.h + '%';
          btn.style.background = area.bg;

          const door = document.createElement('span');
          door.className = 'map-door'; door.setAttribute('aria-hidden', 'true');
          door.style[area.door === 'top' ? 'top' : 'bottom'] = '-4px';

          const label = document.createElement('span');
          label.className = 'map-area-label';
          label.append(icon(area.icon, 'icon-sm'), area.name);

          btn.append(door, label);
          canvas.appendChild(btn);
        });
        if (!canvas.dataset.listenerBound) {
          canvas.addEventListener('click', onMapClick);
          canvas.dataset.listenerBound = 'true';
        }
        updateAreaInfo();
      }
      function onMapClick(e) {
        const btn = e.target.closest('.map-area');
        if (!btn) return;
        selectArea(Number(btn.dataset.index));
      }
      function selectArea(index) {
        if (index === state.selectedArea) return;
        state.selectedArea = index;
        $$('#map-canvas .map-area').forEach((el, i) => {
          const on = i === index;
          el.classList.toggle('selected', on);
          el.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        updateAreaInfo();
      }
      function updateAreaInfo() {
        const a = MAP_AREAS[state.selectedArea];
        $('#map-area-name').textContent = a.name;
        $('#map-area-info').textContent = a.info;
        const pin = $('#map-route strong svg') || null;
        // o ícone do título do mapa é fixo (pin); os detalhes textuais bastam
      }
      function filterMap(query) {
        const q = query.toLowerCase().trim();
        $$('#map-canvas .map-area').forEach((el, i) => {
          const a = MAP_AREAS[i];
          const hay = (a.name + ' ' + a.info).toLowerCase();
          el.classList.toggle('dim', !!q && !hay.includes(q));
        });
      }
      function refreshMapRoute() {
        const box = $('#map-route');
        const txt = $('#map-route-text');
        const day = todayKey();
        const slots = SCHEDULE[day] || [];
        const now = nowMinutes();

        let next = null;
        for (const s of slots) {
          if (parseTime(s.start) > now) { next = s; break; }
        }
        if (!next && slots.length && now < parseTime(slots[0].start)) next = slots[0];
        if (!next) { box.hidden = true; return; }

        const area = MAP_AREAS.find(a => a.name.toLowerCase() === next.room.toLowerCase());
        box.hidden = false;
        txt.textContent = `${next.subject} · ${next.start}–${next.end} · ${next.room}`;
        if (area) selectArea(MAP_AREAS.indexOf(area));
      }

      document.addEventListener('click', (e) => {
        const el = e.target.closest('[data-tab], [data-page], [data-action], [data-provider]');
        if (!el) return;
        if (el.dataset.tab)      { switchTab(el.dataset.tab); return; }
        if (el.dataset.page)     { e.preventDefault(); go(el.dataset.page); return; }
        if (el.dataset.provider) { socialLogin(el.dataset.provider); return; }
        if (el.dataset.action === 'logout') { logout(); return; }
        if (el.dataset.action === 'skip') {
          e.preventDefault();
          const active = $('.page.active');
          if (active) { active.setAttribute('tabindex', '-1'); active.focus(); }
        }
      });

      function init() {
        buildMap();

        $('#login-form').addEventListener('submit', handleLogin);
        $('#login-email').addEventListener('input', () => setEmailError(''));
        $('#link-generate-password').addEventListener('click', (e) => {
          e.preventDefault(); openPasswordModal();
        });
        $('#toggle-password').addEventListener('click', togglePassword);

        $('#profile-form').addEventListener('submit', saveProfile);
        $('#photo-input').addEventListener('change', (e) => handlePhotoFile(e.target.files[0]));
        $('#btn-remove-photo').addEventListener('click', removePhoto);

        const lunchInput = $('#lunch-date');
        lunchInput.min = todayISO();
        lunchInput.value = todayISO();
        $('#btn-lunch').addEventListener('click', authorizeLunch);

        $('#modal-backdrop').addEventListener('click', (e) => {
          if (e.target === e.currentTarget) closeModal();
        });

        $('#map-search').addEventListener('input', (e) => filterMap(e.target.value));
        $('#btn-map-clear').addEventListener('click', () => {
          $('#map-search').value = ''; filterMap('');
          $('#map-search').focus();
        });

        fillProfileForm();
        renderHeader();
        renderAttendance();
        renderGrades();

        const hash = window.location.hash.slice(1);
        const hasSession = loadSession();
        if (hasSession && (!hash || hash === 'login')) {
          window.location.hash = 'painel';
        } else if (hash && PAGES.includes(hash)) {
          showPage(hash);
        } else {
          showPage(hasSession ? 'painel' : 'inicio');
        }

        setInterval(() => {
          if ($('#page-painel').classList.contains('active') &&
              $('#tab-resumo').classList.contains('active')) {
            renderSchedule();
          }
        }, 60 * 1000);
      }

      init();
    })();
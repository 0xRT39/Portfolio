/*
 * Page behaviour: project list and filters, the single project / post view,
 * the small-screen menu, the contact form and optional blog likes.
 *
 * No dependencies. Projects and posts come from content/site-content.js,
 * which scripts/build.js generates from the Markdown files in content/.
 */
(function () {
    'use strict';

    // ---------- Settings ----------

    // Blog likes are optional and off by default. To turn them on, create a
    // Firebase project with a Realtime Database, paste its web config object
    // here (Firebase console > Project settings > Your apps) and deploy.
    // While this is null no like button is shown and nothing loads from Firebase.
    const FIREBASE_CONFIG = null;
    // Optional: a reCAPTCHA v3 site key, to protect the database with App Check.
    const RECAPTCHA_V3_SITE_KEY = '';
    const FIREBASE_SDK = 'https://www.gstatic.com/firebasejs/10.14.1/';
    const NETWORK_TIMEOUT_MS = 8000;

    // ---------- Content ----------

    const content = window.SITE_CONTENT || null;
    const projects = content && Array.isArray(content.projects) ? content.projects : [];
    const posts = content && Array.isArray(content.posts) ? content.posts : [];
    const LISTS = { project: projects, post: posts };
    const WORDS = {
        project: { one: 'project', many: 'projects', section: 'projects', all: 'All projects' },
        post: { one: 'post', many: 'posts', section: 'blog', all: 'All posts' }
    };

    // ---------- Small helpers ----------

    const byId = id => document.getElementById(id);

    // el('a', { class: 'x', href: '#y' }, 'text', childNode)
    function el(tag, attrs, ...children) {
        const node = document.createElement(tag);
        for (const [name, value] of Object.entries(attrs || {})) {
            if (value === null || value === undefined || value === false) continue;
            if (name === 'class') node.className = value;
            else node.setAttribute(name, value === true ? '' : String(value));
        }
        node.append(...children.filter(child => child !== null && child !== undefined && child !== false));
        return node;
    }

    function hiddenText(text) {
        return el('span', { class: 'visually-hidden' }, text);
    }

    // Replaces everything inside a node.
    function fill(node, ...children) {
        while (node.firstChild) node.removeChild(node.firstChild);
        node.append(...children);
    }

    // Each feature starts on its own, so a failure in one never takes down the rest.
    function start(name, fn) {
        try {
            fn();
        } catch (error) {
            console.error(`Could not set up ${name}:`, error);
        }
    }

    function jumpTo(top) {
        try {
            window.scrollTo({ top, left: 0, behavior: 'instant' });
        } catch (error) {
            window.scrollTo(0, top);
        }
    }

    // Links to Education show it in the middle of the window; the stylesheet
    // works out where from its height.
    function measureEducation() {
        const section = byId('education');
        if (section && section.offsetHeight) section.style.setProperty('--own-h', `${section.offsetHeight}px`);
    }

    // A role or card inside a sideways row is lined up at the start of its
    // row: that is one of the row's snap points, so the browser does not
    // snap it partly out of view again.
    function scrollToSection(section) {
        if (section.id === 'education') measureEducation();
        const inRow = Boolean(section.closest && section.closest('.hscroll-view'));
        try {
            section.scrollIntoView({ behavior: 'instant', block: 'start', inline: inRow ? 'start' : 'nearest' });
        } catch (error) {
            section.scrollIntoView(true);
        }
    }

    // A media query to check now and to follow (onChange). Never matches in a
    // browser without matchMedia.
    function watchMedia(query, onChange) {
        const media = window.matchMedia ? window.matchMedia(query) : { matches: false };
        if (onChange && media.addEventListener) media.addEventListener('change', onChange);
        else if (onChange && media.addListener) media.addListener(onChange);
        return media;
    }

    // Where the page's sticky header ends, from the top of the window.
    function headerEnd() {
        const header = document.querySelector('.site-header');
        return header ? header.getBoundingClientRect().bottom : 0;
    }

    // When the page last scrolled, and whether a finger is on the glass: the
    // page only rearranges itself when neither is going on.
    let scrolledAt = 0;
    let fingers = 0;
    window.addEventListener('scroll', () => { scrolledAt = performance.now(); }, { passive: true });
    for (const type of ['touchstart', 'touchend', 'touchcancel']) {
        document.addEventListener(type, event => { fingers = event.touches.length; }, { passive: true });
    }

    // Runs `then` once the page is still: at once, if it already is.
    function whenStill(then) {
        if (!fingers && performance.now() - scrolledAt > 150) then();
        else requestAnimationFrame(() => whenStill(then));
    }

    // Takes the page smoothly to the start of `node`. The visitor's own
    // scrolling comes first: the moment they scroll up or down, it stops.
    function bringIntoView(node, smooth) {
        const types = ['touchstart', 'touchmove', 'wheel'];
        const stop = () => types.forEach(type => document.removeEventListener(type, notice));
        let start = null;
        function notice(event) {
            const finger = event.touches && event.touches[0];
            const at = finger ? { x: finger.clientX, y: finger.clientY } : { x: event.deltaX, y: event.deltaY };
            if (finger && (!start || event.type === 'touchstart')) {
                start = at;
                return;
            }
            const across = Math.abs(finger ? at.x - start.x : at.x);
            const down = Math.abs(finger ? at.y - start.y : at.y);
            if (down <= across || down < 6) return;
            stop();
            jumpTo(window.scrollY);
        }
        types.forEach(type => document.addEventListener(type, notice, { passive: true }));
        node.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
        scrolledAt = performance.now();
        whenStill(stop);
    }

    // Makes a change that moves everything after `node` up or down the page,
    // and lets it glide to its new place (and `also`, if that moves with it).
    // The page is laid out once; the gliding is a transform, which the
    // graphics chip does on its own, so it stays smooth on a slow phone and in
    // the middle of a swipe. A new glide goes on from where the last one was.
    let glides = [];
    function glide(node, change, also) {
        const parts = [...also];
        for (let at = node; at && at !== document.body; at = at.parentElement) {
            for (let next = at.nextElementSibling; next; next = next.nextElementSibling) {
                if (next.getClientRects().length) parts.push(next);
            }
        }
        const were = parts.map(part => part.getBoundingClientRect().top);
        for (const run of glides) run.cancel();
        change();
        const boxes = parts.map(part => part.getBoundingClientRect());
        glides = [];
        parts.forEach((part, i) => {
            const by = were[i] - boxes[i].top;
            const seen = Math.min(were[i], boxes[i].top) < window.innerHeight && Math.max(boxes[i].bottom, boxes[i].bottom + by) > 0;
            if (Math.abs(by) < 1 || !seen || !part.animate) return;
            glides.push(part.animate(
                [{ transform: `translateY(${by}px)` }, { transform: 'none' }],
                { duration: 280, easing: 'cubic-bezier(0, 0, 0.2, 1)' }
            ));
        });
    }

    function focusQuietly(node) {
        if (!node || !node.isConnected) return;
        try {
            node.focus({ preventScroll: true });
        } catch (error) {
            node.focus();
        }
    }

    function withTimeout(promise, ms) {
        return new Promise((resolve, reject) => {
            const timer = setTimeout(() => reject(new Error(`No response after ${ms} ms`)), ms);
            Promise.resolve(promise).then(
                value => { clearTimeout(timer); resolve(value); },
                error => { clearTimeout(timer); reject(error); }
            );
        });
    }

    // ---------- Icons ----------

    // The same set as in index.html: a 16-unit grid, 1.5px strokes with square
    // ends, styled by .icon in assets/site.css.
    const ICON_PATHS = {
        left: 'M7.5 3.5 3 8l4.5 4.5M3.5 8H13',
        right: 'M8.5 3.5 13 8l-4.5 4.5M12.5 8H3',
        down: 'M3.5 6 8 10.5 12.5 6',
        close: 'M4 4l8 8M12 4l-8 8',
        // The sort icons: an arrow on the left (see sortIcon) beside lines
        // that shorten, for the dates, or A over Z, for the titles.
        'sort-arrow': 'M4 2.5V12M1.5 10.5 4 13l2.5-2.5',
        'sort-date': 'M9 4h6M9 8h4.5M9 12h3',
        'sort-title': 'M9.5 7.25 11.75 2 14 7.25M10.25 5.5h3M9.5 9.25H14l-4.5 5H14'
    };
    function icon(name) {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', `icon icon-${name}`);
        svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('focusable', 'false');
        svg.setAttribute('width', '16');
        svg.setAttribute('height', '16');
        svg.setAttribute('viewBox', '0 0 16 16');
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', ICON_PATHS[name]);
        svg.append(path);
        return svg;
    }

    // A sort toggle's icon: the lines or the letters stay as they are, and
    // only the arrow turns (CSS), down for the usual order, up for its reverse.
    function sortIcon(name) {
        const svg = icon(name);
        svg.lastChild.setAttribute('class', 'sort-glyph');
        const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        arrow.setAttribute('class', 'sort-arrow');
        arrow.setAttribute('d', ICON_PATHS['sort-arrow']);
        svg.prepend(arrow);
        return svg;
    }

    // ---------- Lists of projects and posts ----------

    function entryNode(type, item) {
        const link = el('a', { href: `#${type}-${item.slug}` }, el('span', { class: 'entry-name' }, item.title));
        const title = el('h3', { class: 'entry-title' }, link);
        const row = el('li', { class: 'entry' }, title);

        // Second line: the subtitle when there is one (it is part of the title),
        // otherwise the one-line summary.
        if (item.subtitle) {
            link.append(el('span', { class: 'entry-subtitle' }, hiddenText(': '), item.subtitle));
        } else if (item.summary) {
            row.append(el('p', { class: 'entry-summary' }, item.summary));
        }

        if (type === 'project' && item.dates) {
            row.append(el('p', { class: 'entry-date' },
                el('span', { 'aria-hidden': 'true' }, item.dates.label),
                hiddenText(item.dates.spoken)));
        } else if (type === 'post' && item.date) {
            row.append(el('p', { class: 'entry-date' }, el('time', { datetime: item.date.iso }, item.date.label)));
        }

        const tags = Array.isArray(item.tags) ? item.tags : [];
        if (tags.length) {
            row.append(el('ul', { class: 'entry-tags', role: 'list' }, ...tags.map(tag => el('li', null, tag))));
        }
        return row;
    }

    // ---------- Projects: a grid with filters and a sort order ----------

    // Two toggles, each showing the order it gives: by date, Newest or Oldest,
    // and by title, A–Z or Z–A. Newest: the latest finish first (then the
    // latest start). Oldest: the earliest start first (then the earliest
    // finish). Ties keep the order set in content/projects. The choice is
    // remembered.
    const byTitle = (a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base', numeric: true });
    const SORTS = {
        newest: {
            label: 'Newest', spoken: 'newest first', icon: 'sort-date',
            compare: (a, b) => cmp(b.dates && b.dates.end, a.dates && a.dates.end) || cmp(b.dates && b.dates.start, a.dates && a.dates.start)
        },
        oldest: {
            label: 'Oldest', spoken: 'oldest first', icon: 'sort-date',
            compare: (a, b) => cmp(a.dates && a.dates.start, b.dates && b.dates.start) || cmp(a.dates && a.dates.end, b.dates && b.dates.end)
        },
        // Their names keep the visible "A–Z" and "Z–A" so speech input can say them (WCAG 2.5.3).
        title: {
            label: 'A–Z', spoken: 'A to Z', more: ', alphabetical', icon: 'sort-title',
            compare: byTitle
        },
        'title-desc': {
            label: 'Z–A', spoken: 'Z to A', more: ', reverse alphabetical', icon: 'sort-title',
            compare: (a, b) => byTitle(b, a)
        }
    };
    // Each toggle's two orders, the one it starts on first.
    const SORT_TOGGLES = [['newest', 'oldest'], ['title', 'title-desc']];
    const DEFAULT_SORT = 'newest';

    // Dates are "YYYY-MM" strings, so they compare as text; a missing date sorts last.
    function cmp(a, b) {
        if (a === b) return 0;
        if (!a) return 1;
        if (!b) return -1;
        return a < b ? -1 : 1;
    }

    function readSort() {
        try {
            const saved = localStorage.getItem('projectSort');
            return saved && SORTS[saved] ? saved : DEFAULT_SORT;
        } catch (error) {
            return DEFAULT_SORT;
        }
    }

    function sortedProjects(key) {
        const sort = SORTS[key] || SORTS[DEFAULT_SORT];
        return projects
            .map((project, index) => ({ project, index }))
            .sort((a, b) => sort.compare(a.project, b.project) || a.index - b.index)
            .map(entry => entry.project);
    }

    function setupProjects() {
        const list = byId('projects-list');
        if (!list) return;

        if (!projects.length) {
            const message = content
                ? 'Projects will appear here once they are added to content/projects.'
                : 'The project list did not load. Reload the page to try again.';
            list.replaceWith(el('p', { class: 'notice' }, message));
            return;
        }

        const nodes = new Map(projects.map(project => [project.slug, entryNode('project', project)]));
        const status = byId('projects-status');
        const state = { sort: readSort(), tag: null };

        function show({ announce = false } = {}) {
            const order = sortedProjects(state.sort);
            // Previous / next on a project page follow the same order.
            LISTS.project = order;
            let visible = 0;
            for (const project of order) {
                const node = nodes.get(project.slug);
                const match = state.tag === null || (project.tags || []).includes(state.tag);
                node.hidden = !match;
                if (match) visible += 1;
            }
            list.append(...order.map(project => nodes.get(project.slug)));   // moves the cards, keeping them
            if (announce && status) {
                const what = state.tag === null
                    ? `all ${projects.length} projects`
                    : `${visible} of ${projects.length} projects: ${state.tag}`;
                status.textContent = `Showing ${what}, ${SORTS[state.sort].spoken}`;
            }
        }

        setupSort(state, () => show({ announce: true }));
        setupFilters(state, () => show({ announce: true }));
        show();
    }

    function setupSort(state, changed) {
        const box = byId('projects-sort');
        if (!box || projects.length < 2) return;
        // A toggle shows the order it gives. Pressing the one in use flips it
        // to its other order, and the arrow in its icon points the other
        // way; pressing the other one switches to the order it shows. The
        // other order's word sits unseen under this one, so the button keeps
        // its width when it flips.
        const toggles = SORT_TOGGLES.map(orders => {
            const glyph = sortIcon(SORTS[orders[0]].icon);
            const word = el('span');
            const alt = el('span', { class: 'sort-word-alt', 'aria-hidden': 'true' });
            const button = el('button', { type: 'button', class: 'sort-option' }, glyph, el('span', { class: 'sort-word' }, word, alt));
            return { orders, shown: orders.includes(state.sort) ? state.sort : orders[0], button, glyph, word, alt };
        });

        function draw(toggle) {
            const sort = SORTS[toggle.shown];
            const other = SORTS[toggle.orders.find(key => key !== toggle.shown)];
            const inUse = toggle.shown === state.sort;
            toggle.button.setAttribute('aria-pressed', inUse ? 'true' : 'false');
            // The name is the word plus, for A–Z and Z–A, a few words for
            // screen readers. (Given as a hidden span, they came out as
            // "A–Z , alphabetical", with a space before the comma.)
            toggle.button.setAttribute('aria-label', sort.label + (sort.more || ''));
            // The tooltip says what a press does.
            toggle.button.title = `Sort ${(inUse ? other : sort).spoken}`;
            toggle.glyph.classList.toggle('is-up', toggle.shown !== toggle.orders[0]);
            toggle.word.textContent = sort.label;
            toggle.alt.textContent = other.label;
        }

        for (const toggle of toggles) {
            toggle.button.addEventListener('click', () => {
                if (toggle.shown === state.sort) toggle.shown = toggle.orders.find(key => key !== toggle.shown);
                state.sort = toggle.shown;
                try { localStorage.setItem('projectSort', state.sort); } catch (error) { /* not kept: fine */ }
                for (const each of toggles) draw(each);
                changed();
            });
            draw(toggle);
        }
        box.append(el('span', { class: 'sort-options' }, ...toggles.map(toggle => toggle.button)));
        box.hidden = false;
    }

    function setupFilters(state, changed) {
        const box = byId('projects-filters');
        if (!box) return;

        const counts = new Map();
        for (const project of projects) {
            for (const tag of project.tags || []) counts.set(tag, (counts.get(tag) || 0) + 1);
        }
        if (counts.size < 2) return;   // nothing worth filtering

        const tags = [...counts.keys()].sort((a, b) => counts.get(b) - counts.get(a) || a.localeCompare(b));
        const buttons = [null, ...tags].map(tag => {
            const button = el('button', { type: 'button', class: 'filter', 'aria-pressed': tag === null ? 'true' : 'false' },
                tag === null ? 'All' : tag,
                el('span', { class: 'count' }, hiddenText('('), String(tag === null ? projects.length : counts.get(tag)), hiddenText(')')));
            button.addEventListener('click', () => {
                state.tag = tag;
                for (const entry of buttons) entry.button.setAttribute('aria-pressed', entry.tag === tag ? 'true' : 'false');
                changed();
            });
            return { tag, button };
        });

        box.append(...buttons.map(entry => entry.button));
        box.hidden = false;
    }

    // The Blog section and its menu link stay hidden until there is a post.
    function setupPosts() {
        const list = byId('posts-list');
        const section = byId('blog');
        const navItem = byId('nav-blog');
        const heroItem = byId('hero-blog');
        if (!list || !section || !posts.length) return;
        list.append(...posts.map(post => entryNode('post', post)));
        section.hidden = false;
        if (navItem) navItem.hidden = false;
        if (heroItem) heroItem.hidden = false;
    }

    // ---------- Single project / post view ----------

    const homeView = byId('home-view');
    const detailView = byId('detail-view');
    const detail = {
        back: byId('detail-back'),
        backLabel: byId('detail-back-label'),
        meta: byId('detail-meta'),
        title: byId('detail-title'),
        subtitle: byId('detail-subtitle'),
        figure: byId('detail-figure'),
        toc: byId('detail-toc'),
        tocList: byId('detail-toc-list'),
        body: byId('detail-body'),
        pager: byId('detail-pager')
    };
    const baseTitle = document.title;
    const brand = document.querySelector('.brand');
    const siteName = brand ? brand.textContent.trim() : baseTitle;

    let view = 'home';
    let homeHash = '';        // the address the visitor left the main page from
    let homeScrollY = 0;      // ...and how far down they were
    let homeRows = [];        // ...and how far along each sideways row
    const rowFits = [];       // ends each sideways row under the role it shows (setupRows)
    let lastTrigger = null;   // ...and the link they used, if they clicked one
    let homeSaved = false;    // whether the four above describe the latest visit to a page
    let routedHash = '';      // the address the page was showing before the latest change
    let shown = null;         // { type, slug } of the item on screen, if any

    function parseHash(hash) {
        const match = /^#(project|post)-([a-z0-9]+(?:-[a-z0-9]+)*)$/.exec(hash);
        return match ? { type: match[1], slug: match[2] } : null;
    }

    function setText(node, text) {
        node.textContent = text || '';
        node.hidden = !text;
    }

    function addMeta(label, ...value) {
        detail.meta.append(el('div', null, el('dt', null, label), el('dd', null, ...value)));
    }

    // Every project page reads like a blog post, whatever its Markdown holds:
    // a centred header with the title, the subtitle and a row of facts
    // (Timeline, Tools, Discipline, from the case study's facts table and the
    // project's dates and tags); the lead picture; the opening paragraphs as a
    // lede; the sections in one reading column as wide as the widest pictures
    // (see "Projects and posts read like blog posts"); then the way on.
    // A Role or Team column in a facts table is recognised but not shown:
    // project pages leave roles and the team out.
    const FACT_LABELS = { role: 'Role', roles: 'Role', team: 'Team', when: 'Timeline', timeline: 'Timeline', tools: 'Tools' };
    const HIDDEN_FACTS = new Set(['Role', 'Team']);

    // Takes the opening paragraphs, the facts table and the lead picture out
    // of a rendered case study, so they can sit in the page's own places.
    function liftIntro(body) {
        const intro = [];
        while (body.firstElementChild && body.firstElementChild.matches('p, ul, ol') && !isPicture(body.firstElementChild)) {
            intro.push(body.firstElementChild);
            body.firstElementChild.remove();
        }
        const facts = [];
        const first = body.firstElementChild;
        const table = first && (first.matches('table') ? first : first.querySelector(':scope > table'));
        const heads = table ? [...table.querySelectorAll('thead th')].map(th => th.textContent.trim().toLowerCase()) : [];
        if (table && heads.length && heads.every(h => FACT_LABELS[h])) {
            const cells = [...table.querySelectorAll('tbody tr:first-child td')];
            heads.forEach((h, i) => { if (cells[i] && !HIDDEN_FACTS.has(FACT_LABELS[h])) facts.push([FACT_LABELS[h], cells[i].textContent.trim()]); });
            first.remove();
        }
        let lead = null;
        let leadTitle = null;
        let next = body.firstElementChild;
        // A heading written straight above the lead picture is the picture's
        // title, and goes with it.
        if (next && next.matches('h2, h3') && next.nextElementSibling && isPicture(next.nextElementSibling)) {
            leadTitle = next;
            next = next.nextElementSibling;
        }
        if (next && isPicture(next)) {
            const { notes, caption } = wordsUnder(next);
            lead = [next, notes, caption];
            lead.forEach(node => { if (node) node.remove(); });
            if (leadTitle) leadTitle.remove();
        }
        return { intro, facts, lead, leadTitle };
    }

    function pagerLink(type, item, direction) {
        const label = `${direction === 'prev' ? 'Previous' : 'Next'} ${WORDS[type].one}`;
        return el('a', { class: `pager-${direction}`, href: `#${type}-${item.slug}` },
            el('span', { class: 'pager-label' }, direction === 'prev' ? icon('left') : null, label, direction === 'next' ? icon('right') : null),
            hiddenText(': '),
            el('span', { class: 'pager-title' }, item.title),
            item.subtitle ? el('span', { class: 'pager-sub' }, item.subtitle) : null);
    }

    function renderDetail(type, slug) {
        const words = WORDS[type];
        const list = LISTS[type];
        const index = list.findIndex(item => item.slug === slug);
        const item = list[index];

        fill(detail.meta);
        fill(detail.pager);
        detail.pager.hidden = true;
        fill(detail.figure);
        detail.figure.hidden = true;
        fill(detail.tocList);
        detail.toc.hidden = true;
        hideLike();

        // With no posts the Blog section is hidden, so "back" goes to the top instead.
        const hasList = list.length > 0;
        detail.back.setAttribute('href', hasList ? `#${words.section}` : '#home');
        detail.backLabel.textContent = hasList ? words.all : 'Home';

        if (!item) {
            const name = words.one.charAt(0).toUpperCase() + words.one.slice(1);
            detail.title.textContent = `${name} not found`;
            setText(detail.subtitle, '');
            fill(detail.body, el('p', null,
                content
                    ? `This address does not match a ${words.one} on this site. It may have been renamed or removed.`
                    : 'The content for this page did not load. Reload the page to try again.'));
            document.title = `${name} not found | ${siteName}`;
            return;
        }

        detail.title.textContent = item.title;

        // Rendered from this repository's own Markdown by scripts/build.js.
        detail.body.innerHTML = item.html || '';
        const { intro, facts, lead, leadTitle } = type === 'project' ? liftIntro(detail.body) : { intro: [], facts: [], lead: null, leadTitle: null };

        // The title, and the subtitle under it (a project without one uses its
        // summary there).
        const subtitle = item.subtitle || (type === 'project' ? item.summary : '');
        setText(detail.subtitle, subtitle);

        // The opening paragraphs lead the article in a larger size; a project
        // with none of its own opens with its summary, unless that is already
        // the subtitle.
        const lede = intro.length ? intro
            : type === 'project' && item.summary && item.summary !== subtitle ? [el('p', null, item.summary)] : [];
        if (lede.length) detail.body.prepend(el('div', { class: 'post-lede' }, ...lede));

        if (type === 'project') {
            for (const [label, value] of facts) addMeta(label, value);
            if (item.dates && !facts.some(([label]) => label === 'Timeline')) {
                addMeta('Timeline', el('span', { 'aria-hidden': 'true' }, item.dates.label), hiddenText(item.dates.spoken));
            }
        }
        if (type === 'post' && item.date) {
            addMeta('Published', el('time', { datetime: item.date.iso }, item.date.label));
        }
        if (Array.isArray(item.tags) && item.tags.length) {
            addMeta(type === 'project' ? 'Discipline' : 'Topics', item.tags.join(', '));
        }

        // The facts sit in one row, up to four across.
        detail.meta.style.setProperty('--facts', String(Math.min(4, detail.meta.childElementCount || 1)));

        // The lead picture (or a post's cover picture, named in its
        // frontmatter) opens the article, wider than the text.
        if (lead) {
            const figure = makeFigure(...lead);
            figure.classList.add('is-lead');
            if (leadTitle) {
                leadTitle.classList.add('lead-title');
                detail.figure.append(leadTitle);
            }
            detail.figure.append(figure);
            detail.figure.hidden = false;
        } else if (item.image) {
            detail.figure.append(el('figure', { class: 'post-figure is-lead' }, el('img', { class: 'detail-image', src: item.image, alt: item.imageAlt || '' })));
            detail.figure.hidden = false;
        }

        arrangeArticle(detail.body);
        buildContents(detail.body);
        darkSource(detail.body);
        darkSource(detail.figure);
        markLightArt(detail.body);
        markLightArt(detail.figure);

        const previous = list[index - 1];
        const next = list[index + 1];
        if (previous) detail.pager.append(pagerLink(type, previous, 'prev'));
        if (next) detail.pager.append(pagerLink(type, next, 'next'));
        detail.pager.setAttribute('aria-label', `More ${words.many}`);
        detail.pager.hidden = !previous && !next;

        document.title = `${item.title} | ${siteName}`;
        if (type === 'post') showLike(item.slug);
        scheduleArticle();
    }

    function markCurrent(sectionId) {
        document.querySelectorAll('#nav-list a').forEach(link => {
            if (sectionId && link.getAttribute('href') === `#${sectionId}`) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
    }

    // Remembers where the visitor is on the main page as they leave it.
    function saveHome(trigger, hash) {
        lastTrigger = trigger;
        homeHash = hash;
        homeScrollY = window.scrollY;
        homeRows = rowsNow();
        homeSaved = true;
    }

    // How far along each sideways row is, to put it back later.
    function rowsNow() {
        return [...document.querySelectorAll('.hscroll-view')].map(row => [row, row.scrollLeft]);
    }

    // Puts the rows back, then the page: on phones a row ends under the role
    // it shows (setupRows), and with that everything below it moves.
    function restorePlace(rows, top) {
        for (const [row, left] of rows) row.scrollLeft = left;
        for (const fit of rowFits) fit();
        jumpTo(top);
    }

    // A link to another place on the main page (a role in the skill results,
    // say) can change the page above it: it moves a row, or opens the
    // internships. The browser's Back only remembers how far down the page
    // was. So the rows' places, and where the link was in the window, are
    // kept with the history entry being left, and put back on Back.
    const places = new Map();
    function keepPlace(link) {
        const id = Date.now();   // never the same twice, not even after a reload
        places.set(id, {
            rows: rowsNow(),
            top: window.scrollY,
            link: homeView.contains(link) ? link : null,   // a link in the header is always in the same place
            at: link.getBoundingClientRect().top
        });
        try {
            history.replaceState({ place: id }, '');
        } catch (error) {
            // Back still works; it may only be a little off.
        }
    }

    function returnToPlace() {
        const place = history.state && places.get(history.state.place);
        if (!place) return;
        try {
            history.replaceState(null, '');   // used once: from here on the visitor may move
        } catch (error) {
            return;
        }
        restorePlace(place.rows, place.top);
        if (!place.link || !place.link.isConnected || !place.link.getClientRects().length) return;
        const drift = place.link.getBoundingClientRect().top - place.at;
        if (Math.abs(drift) >= 1) jumpTo(window.scrollY + drift);
    }

    function openDetail(target, isFirstLoad) {
        // Opened without a click (a typed address, Forward, a script): the
        // page has not moved yet, so the position is still the visitor's.
        // The address has already changed by now, so use the one the page showed.
        if (view === 'home' && !isFirstLoad && !homeSaved) saveHome(null, routedHash);
        shown = target;
        renderDetail(target.type, target.slug);
        homeView.hidden = true;
        detailView.hidden = false;
        view = 'detail';
        markCurrent(WORDS[target.type].section);
        jumpTo(0);
        if (!isFirstLoad) focusQuietly(detail.title);
    }

    function openHome(hash, isFirstLoad) {
        let id = hash.slice(1);
        try {
            id = decodeURIComponent(id);
        } catch (error) {
            id = '';
        }
        const wasDetail = view === 'detail';
        if (wasDetail) {
            detailView.hidden = true;
            homeView.hidden = false;
            view = 'home';
            shown = null;
            hideLike();
            document.title = baseTitle;
            markCurrent(null);
        }

        // Worked out only now that the main page is showing again.
        const section = id ? byId(id) : null;
        const reachable = Boolean(section) && homeView.contains(section) && !section.closest('[hidden]');

        if (wasDetail) {
            // Back to the list the visitor came from: put them where they were.
            const cameFromHere = Boolean(lastTrigger) && lastTrigger.isConnected &&
                (hash === homeHash || (reachable && section.contains(lastTrigger)));
            if (cameFromHere) {
                restorePlace(homeRows, homeScrollY);
                focusQuietly(lastTrigger);
            } else if (reachable) {
                scrollToSection(section);
            } else if (homeSaved && hash === homeHash) {
                // Back to where they left the page, even if they did not get
                // there through a link on it.
                restorePlace(homeRows, homeScrollY);
            } else {
                jumpTo(0);
            }
            homeSaved = false;
        } else if (isFirstLoad && reachable) {
            settleAnchor(section, hash);
        } else if (!isFirstLoad) {
            returnToPlace();
        }
    }

    // Web fonts can shift the layout just after load. If the page opened at a
    // section link and the visitor has not started using it, line the section up again.
    function settleAnchor(section, hash) {
        if (!document.fonts || !document.fonts.ready) return;
        let touched = false;
        const touch = () => { touched = true; };
        ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(type =>
            window.addEventListener(type, touch, { once: true, passive: true }));
        document.fonts.ready.then(() => {
            if (!touched && view === 'home' && location.hash === hash) scrollToSection(section);
        });
    }

    function route(isFirstLoad) {
        const hash = location.hash;
        const target = parseHash(hash);
        if (target) openDetail(target, isFirstLoad);
        else openHome(hash, isFirstLoad);
        routedHash = hash;
    }

    function setupRouting() {
        if (!homeView || !detailView || Object.values(detail).some(node => !node)) return;
        // Remember where the visitor left the main page: the link they used, the
        // address and how far down they were. This is read at the click itself,
        // because by the time the address changes on Back or Forward the browser
        // may already have moved the page.
        document.addEventListener('click', event => {
            const link = event.target.closest && event.target.closest('a[href^="#"]');
            if (!link || view !== 'home') return;
            if (link.matches('[href^="#project-"], [href^="#post-"]')) saveHome(link, location.hash);
            else if (link.hash !== location.hash && !event.defaultPrevented && !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) keepPlace(link);
        });
        window.addEventListener('hashchange', () => route(false));
        route(true);
    }

    // ---------- Blog likes (optional, see Settings) ----------

    const likes = { db: null, counts: new Map(), busy: new Set() };
    const likeBox = byId('detail-like');
    const likeButton = byId('like-button');
    const likeCount = byId('like-count');
    const likeStatus = byId('like-status');

    function loadScript(src) {
        return withTimeout(new Promise((resolve, reject) => {
            const script = el('script', { src });
            script.onload = resolve;
            script.onerror = () => reject(new Error(`Could not load ${src}`));
            document.head.append(script);
        }), NETWORK_TIMEOUT_MS);
    }

    function hasLiked(slug) {
        try {
            return localStorage.getItem(`liked-${slug}`) === 'true';
        } catch (error) {
            return false;   // storage unavailable (private mode and similar)
        }
    }

    function rememberLiked(slug, liked) {
        try {
            localStorage.setItem(`liked-${slug}`, liked ? 'true' : 'false');
        } catch (error) {
            // Nothing to do: the like still counts, it just is not remembered here.
        }
    }

    function hideLike() {
        if (likeBox) likeBox.hidden = true;
    }

    function drawLike(slug) {
        if (!likeBox || !shown || shown.type !== 'post' || shown.slug !== slug || !likes.counts.has(slug)) return;
        const liked = hasLiked(slug);
        const count = likes.counts.get(slug);
        likeButton.textContent = liked ? 'Liked' : 'Like';
        likeButton.setAttribute('aria-pressed', liked ? 'true' : 'false');
        likeButton.disabled = likes.busy.has(slug);
        likeCount.textContent = `${count} ${count === 1 ? 'like' : 'likes'}`;
        likeBox.hidden = false;
    }

    // Shows the like button once the count has arrived. A slow or unreachable
    // database only means no button; the post itself never waits for it.
    async function showLike(slug) {
        if (!likes.db) return;
        try {
            const snapshot = await withTimeout(likes.db.child(slug).child('count').once('value'), NETWORK_TIMEOUT_MS);
            const value = snapshot.val();
            likes.counts.set(slug, typeof value === 'number' ? value : 0);
            drawLike(slug);
        } catch (error) {
            console.warn('Like count unavailable:', error);
        }
    }

    async function toggleLike() {
        if (!likes.db || !shown || shown.type !== 'post') return;
        const slug = shown.slug;
        if (likes.busy.has(slug)) return;
        likes.busy.add(slug);
        drawLike(slug);
        const wasLiked = hasLiked(slug);
        let message = '';
        try {
            // Add or remove one like atomically; never go below zero.
            const result = await withTimeout(likes.db.child(slug).child('count').transaction(current => {
                const next = (typeof current === 'number' ? current : 0) + (wasLiked ? -1 : 1);
                return next < 0 ? undefined : next;
            }), NETWORK_TIMEOUT_MS);
            if (result && result.committed) {
                rememberLiked(slug, !wasLiked);
                likes.counts.set(slug, result.snapshot.val());
                message = wasLiked ? 'Like removed' : 'Liked';
            }
        } catch (error) {
            console.warn('Could not save the like:', error);
            message = 'Your like could not be saved. Try again in a moment.';
        }
        likes.busy.delete(slug);
        drawLike(slug);
        if (likeStatus) likeStatus.textContent = message;
    }

    async function setupLikes() {
        if (!FIREBASE_CONFIG || !posts.length || !likeBox || !likeButton || !likeCount) return;
        try {
            await loadScript(`${FIREBASE_SDK}firebase-app-compat.js`);
            await loadScript(`${FIREBASE_SDK}firebase-database-compat.js`);
            if (RECAPTCHA_V3_SITE_KEY) await loadScript(`${FIREBASE_SDK}firebase-app-check-compat.js`);
            const firebase = window.firebase;
            firebase.initializeApp(FIREBASE_CONFIG);
            if (RECAPTCHA_V3_SITE_KEY && typeof firebase.appCheck === 'function') {
                firebase.appCheck().activate(RECAPTCHA_V3_SITE_KEY, true);
            }
            likes.db = firebase.database().ref('blog-likes');
            likeButton.addEventListener('click', toggleLike);
            if (shown && shown.type === 'post') showLike(shown.slug);
        } catch (error) {
            console.warn('Blog likes are unavailable:', error);
        }
    }

    // ---------- Menu (small screens) ----------

    function setupMenu() {
        const toggle = document.querySelector('.nav-toggle');
        const list = byId('nav-list');
        if (!toggle || !list) return;

        const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
        const setOpen = open => {
            list.classList.toggle('is-open', open);
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            const word = toggle.querySelector('span');
            if (word) word.textContent = open ? 'Close' : 'Menu';   // the icon follows aria-expanded (assets/site.css)
        };

        toggle.addEventListener('click', () => setOpen(!isOpen()));
        list.addEventListener('click', event => {
            if (event.target.closest('a')) setOpen(false);
        });
        document.addEventListener('click', event => {
            if (isOpen() && !event.target.closest('.site-header')) setOpen(false);
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && isOpen()) {
                setOpen(false);
                toggle.focus();
            }
        });

        // Leaving the small-screen layout closes the menu.
        const wide = window.matchMedia('(min-width: 56.0625rem)');   // matches the stylesheet's menu breakpoint
        const onChange = event => { if (event.matches) setOpen(false); };
        if (wide.addEventListener) wide.addEventListener('change', onChange);
        else if (wide.addListener) wide.addListener(onChange);
    }

    // ---------- Display choices: dark mode and dyslexia-friendly font ----------

    // Both choices are kept in the browser, and applied before first paint by
    // the small script in the page head. Dark is the default.
    function setupPrefs() {
        const root = document.documentElement;
        const themeButton = byId('theme-toggle');
        const fontButton = byId('font-toggle');
        const themeColor = document.querySelector('meta[name="theme-color"]');
        const save = (key, value) => {
            try {
                localStorage.setItem(key, value);
            } catch (error) {
                // Storage unavailable: the choice lasts for this visit only.
            }
        };

        function drawTheme() {
            const dark = root.getAttribute('data-theme') !== 'light';
            // The theme button is a switch: on means dark mode. Its name stays
            // "Dark mode"; the tooltip on hover says what a click will do.
            if (themeButton) {
                themeButton.setAttribute('aria-checked', dark ? 'true' : 'false');
                themeButton.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
            }
            if (themeColor) themeColor.setAttribute('content', dark ? '#000000' : '#ffffff');
        }
        function drawFont() {
            const on = root.getAttribute('data-font') === 'dyslexic';
            if (fontButton) fontButton.setAttribute('aria-pressed', on ? 'true' : 'false');
        }

        if (themeButton) {
            themeButton.addEventListener('click', () => {
                const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
                root.setAttribute('data-theme', next);
                save('theme', next);
                drawTheme();
                darkSource(document);
            });
        }
        if (fontButton) {
            fontButton.addEventListener('click', () => {
                const on = root.getAttribute('data-font') !== 'dyslexic';
                if (on) root.setAttribute('data-font', 'dyslexic');
                else root.removeAttribute('data-font');
                save('font', on ? 'dyslexic' : 'default');
                drawFont();
            });
        }
        drawTheme();
        drawFont();
    }

    // ---------- Skills: press one to see where it was used ----------

    // Every role, every point under a role (data-skills in index.html) and every
    // project (the "skills" line in its .md file) lists the skills it involved,
    // spelled exactly as in the Skills section. A skill used somewhere becomes a
    // button; pressing it lists that work in a panel that opens right under it.
    // On phones the groups of skills are dropdowns (see the end of this function).
    function setupSkills() {
        const chips = [...document.querySelectorAll('#skills .chips > li')];
        if (!chips.length) return;
        const listed = node => (node.getAttribute('data-skills') || '').split('|').map(name => name.trim()).filter(Boolean);
        const text = node => (node ? node.textContent.trim() : '');

        // Work roles first, then internships: on the page the internships come
        // first, in their drawer under the Experience title, but results read
        // best from the most recent work.
        const allRoles = [...document.querySelectorAll('#experience .role')];
        const isInternship = role => Boolean(role.closest('.track-internships'));
        const roles = [...allRoles.filter(role => !isInternship(role)), ...allRoles.filter(isInternship)].map(role => ({
            id: role.id,
            title: text(role.querySelector('.role-name')),
            org: text(role.querySelector('.role-org')),
            dates: role.querySelector('.role-dates'),
            internship: isInternship(role),
            skills: listed(role),
            points: [...role.querySelectorAll('.points li')].map(point => ({ node: point, skills: listed(point) }))
        }));

        function find(skill) {
            const inRoles = roles
                .map(role => ({ role, points: role.points.filter(point => point.skills.includes(skill)) }))
                .filter(match => match.points.length || match.role.skills.includes(skill));
            const inProjects = projects.filter(project => Array.isArray(project.skills) && project.skills.includes(skill));
            return { inRoles, inProjects, total: inRoles.length + inProjects.length };
        }

        const status = el('p', { class: 'visually-hidden', role: 'status' });
        const panel = el('div', { class: 'skill-results', hidden: true });
        // The panel opens right under the pressed skill: it sits in an item of
        // its own in the skills list, placed after the last skill on the
        // pressed skill's line, so the skills above stay where they are and
        // the lines below move down to make room. (An item, not a bare box:
        // a list may only hold items.) Closed, it stays where it was, hidden.
        const slot = el('li', { class: 'skill-slot', hidden: true }, panel);
        let active = null;   // { skill, button }
        let notchX = null;   // where the point on the panel's top edge is, in px from the list's left

        // Opening, closing and moving the panel are animated, unless the
        // visitor asks for less motion (or the browser cannot animate).
        const DURATION = 280;
        const EASE = 'cubic-bezier(0.2, 0, 0, 1)';
        const moving = () => typeof slot.animate === 'function'
            && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        let growing = null;   // the panel's running height animation

        // The last skill on the same line as `item`, as the skills fall with
        // the panel (and any copy of it still folding away) out of their line.
        function lineEnd(item) {
            const list = item.parentElement;
            const aside = [...list.children].filter(node => node.classList.contains('skill-slot'));
            aside.forEach(node => node.classList.add('is-measuring'));
            const items = [...list.children].filter(node => !node.classList.contains('skill-slot'));
            const top = item.offsetTop;
            let end = item;
            for (let i = items.indexOf(item) + 1; i < items.length && Math.abs(items[i].offsetTop - top) < 2; i++) end = items[i];
            aside.forEach(node => node.classList.remove('is-measuring'));
            return end;
        }

        // Puts the point on the panel's top edge under the pressed skill. It
        // slides there when the panel stays on the same line, and is simply
        // put there otherwise.
        function placeNotch(button, slide) {
            const list = slot.parentElement;
            if (!list) return;
            const box = list.getBoundingClientRect();
            const skill = button.getBoundingClientRect();
            const x = Math.round(Math.min(box.width - 18, Math.max(18, skill.left + skill.width / 2 - box.left)));
            if (x === notchX) return;
            notchX = x;
            if (!slide) slot.classList.add('is-placing');
            panel.style.setProperty('--notch-x', `${x}px`);
            if (!slide) {
                void panel.offsetWidth;   // takes the new place before the slide is allowed again
                slot.classList.remove('is-placing');
            }
        }

        function stopGrowing() {
            if (!growing) return;
            const animation = growing;
            growing = null;
            animation.cancel();
            slot.classList.remove('is-moving');
        }

        // Takes the panel from the height it had to the height it needs now,
        // clipped on the way; the lines below follow it.
        function grow(from) {
            if (!moving()) return;
            const to = slot.getBoundingClientRect().height;
            if (Math.abs(to - from) < 1) return;
            slot.classList.add('is-moving');
            const animation = slot.animate([{ height: `${from}px` }, { height: `${to}px` }], { duration: DURATION, easing: EASE });
            growing = animation;
            const done = () => {
                if (growing !== animation) return;
                growing = null;
                slot.classList.remove('is-moving');
            };
            animation.onfinish = done;
            animation.oncancel = done;
        }

        // New contents fade in as the panel opens or changes.
        function fadeIn() {
            if (!moving()) return;
            for (const child of panel.children) {
                child.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, delay: 40, easing: 'ease-out', fill: 'backwards' });
            }
        }

        // Leaves a copy of the open panel in its place, to fold up and go,
        // while the panel itself closes or moves at once. The copy is hidden
        // from assistive technology and cannot be used.
        function leaveCopy() {
            if (!slot.isConnected || slot.hidden || panel.hidden) return;
            const height = slot.getBoundingClientRect().height;
            stopGrowing();
            if (!moving() || height < 1) return;
            const copy = slot.cloneNode(true);
            copy.classList.remove('is-placing');
            copy.classList.add('is-leaving');
            copy.setAttribute('aria-hidden', 'true');
            copy.setAttribute('inert', '');
            const inner = copy.querySelector('.skill-results');
            if (inner) inner.className = 'skill-results-ghost';   // only the panel itself answers to .skill-results
            slot.before(copy);
            const fold = copy.animate([{ height: `${height}px` }, { height: '0px' }], { duration: DURATION, easing: EASE, fill: 'forwards' });
            if (inner) inner.animate([{ opacity: 1 }, { opacity: 0 }], { duration: Math.round(DURATION * 0.75), easing: 'ease-in', fill: 'forwards' });
            const gone = () => copy.remove();
            fold.onfinish = gone;
            fold.oncancel = gone;
        }

        // Keeps the pressed skill where it is on the screen while a copy
        // above it folds up (the page would otherwise slide up under the
        // pointer). Anything else that moves the page takes over at once:
        // the visitor scrolling, pressing a key or the pointer, a link being
        // followed, or another skill being pressed.
        let stillRun = 0;
        function keepStill(node, top) {
            const run = ++stillRun;
            // The browser's own scroll anchoring would correct the same drift
            // with an anchor of its own choosing; it is off meanwhile (on the
            // body: Chrome ignores it on the root element here).
            const root = document.body;
            let expected = window.scrollY;
            const fix = () => {
                const drift = node.getBoundingClientRect().top - top;
                if (Math.abs(drift) >= 0.5) jumpTo(window.scrollY + drift);
                expected = window.scrollY;
            };
            fix();
            if (!moving()) {
                root.style.removeProperty('overflow-anchor');
                return;
            }
            const until = performance.now() + DURATION + 60;
            let done = false;
            const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
            const leaving = ['hashchange', 'popstate'];
            const finish = () => {
                if (done) return;
                done = true;
                if (run === stillRun) root.style.removeProperty('overflow-anchor');
                inputs.forEach(name => window.removeEventListener(name, takeOver, true));
                leaving.forEach(name => window.removeEventListener(name, finish));
            };
            // The visitor scrolls, presses a key or the pointer: what is still
            // folding up above the skill goes at once, the page held where it
            // is, and their scroll or press carries on from there.
            function takeOver() {
                if (done) return;
                document.querySelectorAll('#skills .skill-slot.is-leaving').forEach(copy => {
                    if (copy.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) copy.remove();
                });
                if (Math.abs(window.scrollY - expected) <= 1) fix();
                finish();
            }
            root.style.setProperty('overflow-anchor', 'none');
            inputs.forEach(name => window.addEventListener(name, takeOver, { capture: true, passive: true }));
            leaving.forEach(name => window.addEventListener(name, finish));
            const step = now => {
                if (done) return;
                // Something else moved the page (a link followed, a script):
                // that stands.
                if (run !== stillRun || Math.abs(window.scrollY - expected) > 1) { finish(); return; }
                fix();
                if (now < until) requestAnimationFrame(step);
                else finish();
            };
            requestAnimationFrame(step);
        }

        // Brings a skill back into view after its panel closes, if it is out
        // of sight (under the header or its group's pinned title, or below the
        // window).
        function showSkill(button) {
            if (!button || !button.isConnected) return;
            const box = button.getBoundingClientRect();
            const menu = phone.matches && menus.find(entry => entry.list.contains(button));
            const top = Math.max(headerEnd(), menu ? menu.title.getBoundingClientRect().bottom : 0);
            if (box.top >= top && box.bottom <= window.innerHeight) return;
            try {
                button.scrollIntoView({ block: 'nearest', behavior: moving() ? 'smooth' : 'instant' });
            } catch (error) {
                button.scrollIntoView(false);
            }
        }

        function close() {
            if (active) active.button.setAttribute('aria-pressed', 'false');
            active = null;
            leaveCopy();
            slot.hidden = true;
            panel.hidden = true;
            status.textContent = '';
        }

        const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
        const joinList = parts => (parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}` : parts[0] || '');

        // A role in the results: its dates (newest first, as on the timeline),
        // title, organisation, and the points that used the skill.
        function roleResult({ role, points }) {
            const item = el('li', { class: 'result-role' });
            if (role.dates) item.append(role.dates.cloneNode(true));
            item.append(el('a', { class: 'result-title', href: `#${role.id}` }, role.title));
            if (role.org) item.append(el('p', { class: 'result-where' }, role.org));
            if (points.length) {
                const list = el('ul', { class: 'points', role: 'list' });
                for (const point of points) {
                    const copy = el('li');
                    copy.innerHTML = point.node.innerHTML;   // this page's own markup
                    list.append(copy);
                }
                item.append(list);
            }
            return item;
        }

        // A project in the results: a small card like the ones in Projects.
        function projectResult(project) {
            return el('li', null, el('a', { class: 'result-card', href: `#project-${project.slug}` },
                el('span', { class: 'result-title' }, project.title),
                project.subtitle ? el('span', { class: 'result-subtitle' }, hiddenText(': '), project.subtitle) : null,
                project.dates ? el('span', { class: 'result-date' }, el('span', { 'aria-hidden': 'true' }, project.dates.label), hiddenText(`, ${project.dates.spoken}`)) : null));
        }

        function group(title, items, list) {
            return el('section', { class: 'skill-results-group' },
                el('h5', { class: 'skill-results-label' }, title, el('span', { class: 'count' }, hiddenText(', '), String(items))),
                list);
        }

        function open(skill, button, found) {
            const top = button.getBoundingClientRect().top;
            const end = lineEnd(button.closest('li'));
            // Another skill on the same line: the panel stays and changes.
            // Anywhere else: a copy folds up where it was, and it opens here.
            const stays = slot.isConnected && !slot.hidden && !panel.hidden && slot.previousElementSibling === end;
            const from = stays ? slot.getBoundingClientRect().height : 0;
            if (!stays) leaveCopy();
            stopGrowing();

            if (active) active.button.setAttribute('aria-pressed', 'false');
            active = { skill, button };
            button.setAttribute('aria-pressed', 'true');

            const work = found.inRoles.filter(match => !match.role.internship);
            const internships = found.inRoles.filter(match => match.role.internship);
            const parts = [];
            if (work.length) parts.push(count(work.length, 'work role'));
            if (internships.length) parts.push(count(internships.length, 'internship'));
            if (found.inProjects.length) parts.push(count(found.inProjects.length, 'project'));

            const closeButton = el('button', { type: 'button', class: 'btn skill-results-close', 'aria-label': 'Close', title: 'Close' }, icon('close'));
            closeButton.addEventListener('click', () => {
                const last = active && active.button;
                close();
                focusQuietly(last);
                showSkill(last);
            });
            fill(panel, el('div', { class: 'skill-results-head' },
                closeButton,
                el('div', { class: 'skill-results-heading' },
                    el('h4', { class: 'skill-results-title' }, skill),
                    el('p', { class: 'skill-results-summary' }, `Used in ${joinList(parts)}`))));

            if (work.length) {
                panel.append(group('Work experience', work.length,
                    el('ul', { class: 'skill-results-roles', role: 'list' }, ...work.map(roleResult))));
            }
            if (internships.length) {
                panel.append(group('Internships', internships.length,
                    el('ul', { class: 'skill-results-roles', role: 'list' }, ...internships.map(roleResult))));
            }
            if (found.inProjects.length) {
                panel.append(group('Projects', found.inProjects.length,
                    el('ul', { class: 'skill-results-projects', role: 'list' }, ...found.inProjects.map(projectResult))));
            }

            if (!stays) {
                end.after(slot);
                notchX = null;
            }
            slot.hidden = false;
            panel.hidden = false;
            placeNotch(button, stays);
            grow(from);
            fadeIn();
            keepStill(button, top);
            status.textContent = `${skill}: used in ${joinList(parts)}, listed below it`;
        }

        // When the skills fall differently (another window width, the other
        // typeface, a larger text size), the open panel moves to the end of
        // the pressed skill's line again, and anything still folding away
        // goes at once. Changes in height alone (the panel itself opening)
        // are left alone.
        function reposition() {
            if (!active || slot.hidden || !slot.isConnected || !slot.parentElement.offsetWidth) return;
            const end = lineEnd(active.button.closest('li'));
            if (slot.previousElementSibling !== end) {
                document.querySelectorAll('#skills .skill-slot.is-leaving').forEach(copy => copy.remove());
                const focused = slot.contains(document.activeElement) ? document.activeElement : null;
                stopGrowing();
                end.after(slot);
                if (focused) focusQuietly(focused);
            }
            placeNotch(active.button, false);
        }
        if ('ResizeObserver' in window) {
            const widths = new WeakMap();
            const watch = new ResizeObserver(entries => {
                const relaid = entries.some(entry => {
                    if (!entry.target.classList.contains('chips')) return true;   // a skill changed size
                    const width = Math.round(entry.contentRect.width);
                    const before = widths.get(entry.target);
                    widths.set(entry.target, width);
                    return before !== width;
                });
                if (relaid) reposition();
            });
            for (const list of document.querySelectorAll('#skills .chips')) watch.observe(list);
            for (const chip of chips) watch.observe(chip);
        }

        // Escape closes the results, unless the visitor is typing in a field.
        // Focus goes back to the skill if it was on the skill or in the results
        // (some browsers, such as Firefox and Safari on a Mac, do not focus a
        // button when it is clicked, so focus may be elsewhere).
        document.addEventListener('keydown', event => {
            if (event.key !== 'Escape' || !active) return;
            if (event.target.closest && event.target.closest('input, textarea, select')) return;
            const last = active.button;
            const focusWasHere = panel.contains(document.activeElement) || document.activeElement === last;
            close();
            if (focusWasHere) {
                focusQuietly(last);
                showSkill(last);
            }
        });

        for (const chip of chips) {
            const skill = text(chip);
            const found = find(skill);
            if (!found.total) continue;   // not tied to a role or project: stays a plain label
            const button = el('button', { type: 'button', class: 'chip-button', 'aria-pressed': 'false' },
                skill, el('span', { class: 'count' }, hiddenText('('), String(found.total), hiddenText(')')));
            button.addEventListener('click', () => {
                if (active && active.button === button) close();
                else open(skill, button, found);
            });
            fill(chip, button);
            chip.classList.add('has-button');
        }
        const body = document.querySelector('#skills .section-body');
        if (body) body.append(status);

        // ----- Phones: a dropdown for each group -----

        // There are so many skills that on a phone they ran to ten screens of
        // buttons. There each group's title is a dropdown like the Internships
        // one, closed to begin with, with the number of skills it holds. On
        // wider screens, on paper and without JavaScript the titles are plain
        // headings and every skill shows. A phone on its side counts too.
        const phone = watchMedia('screen and (max-width: 40rem), screen and (max-width: 60rem) and (max-height: 30rem)', drawMenus);
        const menus = [...document.querySelectorAll('#skills .skill-group')].map((group, i) => {
            const title = group.querySelector('.skill-title');
            const list = group.querySelector('.chips');
            const name = text(title);
            const held = list.querySelectorAll(':scope > li:not(.skill-slot)').length;
            if (!list.id) list.id = `skills-group-${i + 1}`;
            const button = el('button', { type: 'button', class: 'track-toggle skill-toggle', 'aria-expanded': 'false', 'aria-controls': list.id },
                el('span', { class: 'track-toggle-count' }, String(held)),
                el('span', { class: 'track-toggle-label' }, ' ', name, hiddenText(' skills')),
                el('span', { class: 'track-toggle-icon' }, icon('down')));
            const menu = { group, title, list, name, button, open: false };
            button.addEventListener('click', () => toggleMenu(menu));
            list.addEventListener('animationend', () => list.classList.remove('is-dropping'));
            return menu;
        });

        function drawMenu(menu) {
            menu.group.classList.toggle('is-open', phone.matches && menu.open);
            menu.button.setAttribute('aria-expanded', menu.open ? 'true' : 'false');
            menu.list.hidden = phone.matches && !menu.open;
        }

        // The skills drop into place under their title. Closing a group closes
        // the results open in it too. The title stays where it is on the
        // screen, also when it was pinned to the top of a long group.
        function toggleMenu(menu) {
            const top = menu.button.getBoundingClientRect().top;
            if (menu.open && active && menu.list.contains(active.button)) close();
            menu.open = !menu.open;
            menu.list.classList.toggle('is-dropping', menu.open && moving());
            drawMenu(menu);
            keepStill(menu.button, top);
        }

        // Dropdowns on phones, plain headings elsewhere. A group whose results
        // are open when the window becomes that narrow stays open.
        function drawMenus() {
            for (const menu of menus) {
                if (phone.matches && active && menu.list.contains(active.button)) menu.open = true;
                menu.group.classList.toggle('is-menu', phone.matches);
                if (!phone.matches) fill(menu.title, menu.name);
                else if (!menu.title.contains(menu.button)) fill(menu.title, menu.button);
                drawMenu(menu);
            }
        }
        drawMenus();
    }

    // ---------- Name and section links in the header ----------

    // The name is shown once at a time: large in the intro, or small in the
    // header after the intro's name has scrolled up behind it. The section
    // links work the same way: as buttons under the intro, then in the header
    // (on small screens, behind the Menu button) once those buttons have
    // scrolled up behind it. Until then the header's copies stay out of sight;
    // buttons still further down the window, on a short screen, count as not
    // yet reached. On a project or post page the intro is not shown, so the
    // header keeps both.
    function setupBrand() {
        const root = document.documentElement;
        const name = byId('hero-name');
        const tabs = byId('hero-tabs');
        const header = document.querySelector('.site-header');
        if (!name || !tabs || !header || !('IntersectionObserver' in window)) {
            root.classList.remove('name-in-view', 'tabs-in-view');
            return;
        }
        // The header is 4.25rem tall plus its 1px rule (assets/site.css). Worked
        // out from the font size rather than measured, so the page is not laid
        // out early just to read it.
        const headerHeight = Math.round(parseFloat(getComputedStyle(root).fontSize) * 4.25) + 1;
        // Each is past once its bottom has gone up behind the header (or it is
        // not shown at all, as on a project page). Worked out from where the
        // two actually are, not from the observer's report alone: an observer
        // only speaks when something crosses the window's edge, so a jump from
        // above the buttons to far below them (a link to a section, find in
        // page, a search result's link, or a zoomed-in or landscape phone
        // window where the buttons start below the fold) went unnoticed and
        // left the header's links hidden.
        let frame = 0;
        const update = () => {
            frame = 0;
            root.classList.toggle('name-in-view', name.getBoundingClientRect().bottom > headerHeight);
            root.classList.toggle('tabs-in-view', tabs.getBoundingClientRect().bottom > headerHeight);
        };
        const soon = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        const observer = new IntersectionObserver(soon, { rootMargin: `-${headerHeight}px 0px 0px 0px` });
        observer.observe(name);
        observer.observe(tabs);
        window.addEventListener('scroll', soon, { passive: true });
        window.addEventListener('resize', soon);
        window.addEventListener('hashchange', soon);
        window.addEventListener('pageshow', soon);
    }

    // The intro's section buttons are all as wide as the widest label, and
    // wrap into even rows (three and two rather than four and one). On phones
    // the stylesheet sets them two to a row instead. Measured again when the
    // window, the fonts or the dyslexia-friendly font change.
    function setupHeroTabs() {
        const tabs = byId('hero-tabs');
        if (!tabs) return;
        const phone = window.matchMedia('(max-width: 30rem)');
        let frame = 0;
        const fit = () => {
            frame = 0;
            tabs.style.removeProperty('--tab-w');
            tabs.style.removeProperty('max-width');
            const buttons = [...tabs.querySelectorAll(':scope > li:not([hidden]) > .btn')];
            if (phone.matches || !buttons.length || tabs.closest('[hidden]')) return;
            tabs.style.setProperty('--tab-w', '0px');
            const widest = Math.ceil(Math.max(...buttons.map(button => button.getBoundingClientRect().width)));
            const gap = parseFloat(getComputedStyle(tabs).columnGap) || 0;
            const room = tabs.parentElement.getBoundingClientRect().width;
            const perLine = Math.max(1, Math.min(buttons.length, Math.floor((room + gap) / (widest + gap))));
            const even = Math.ceil(buttons.length / Math.ceil(buttons.length / perLine));
            tabs.style.setProperty('--tab-w', `${widest}px`);
            tabs.style.maxWidth = `${even * widest + (even - 1) * gap + 1}px`;
        };
        const schedule = () => { if (!frame) frame = requestAnimationFrame(fit); };
        fit();
        window.addEventListener('resize', schedule);
        window.addEventListener('hashchange', schedule);   // back from a project, the intro is laid out again
        if (document.fonts) {
            if (document.fonts.ready) document.fonts.ready.then(schedule);
            document.fonts.addEventListener('loadingdone', schedule);
        }
        new MutationObserver(schedule).observe(document.documentElement, { attributes: true, attributeFilter: ['data-font'] });
    }

    // ---------- Sideways rows (Experience) ----------

    // Each row scrolls sideways on its own (assets/site.css). Its two arrow
    // buttons float at its sides and move it by as many whole cards as fit.
    // They only show when the row is wider than the space; at either end the
    // arrow with nowhere to go is marked disabled, and the stylesheet fades
    // it away. On phones and tablets a row ends under the role it shows, so
    // what follows comes right after.
    function setupRows() {
        const lessMotion = Boolean(window.matchMedia) && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const narrow = watchMedia('(max-width: 56rem)');   // matches the stylesheet: --row-end

        // Each pair of arrow buttons names the row it moves (aria-controls).
        document.querySelectorAll('.hscroll-steps').forEach(steps => {
            const buttons = [...steps.querySelectorAll('[data-step]')];
            const view = buttons.length ? byId(buttons[0].getAttribute('aria-controls')) : null;
            if (!view) return;

            // Moves by as many whole cards as fit between the row's side insets
            // (its snap padding, which is the same on both sides).
            function cardStep() {
                const track = view.firstElementChild;
                const card = track && [...track.children].find(child => !child.hidden);
                if (!card) return view.clientWidth;
                const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
                const style = getComputedStyle(view);
                const inset = side => parseFloat(style[`scrollPadding${side}`]) || parseFloat(style[`padding${side}`]) || 0;
                const room = view.clientWidth - inset('Left') - inset('Right');
                const width = card.getBoundingClientRect().width + gap;
                return Math.max(1, Math.floor((room + gap) / width)) * width;
            }

            function update() {
                // While a project page is open the row is hidden and has no width;
                // leave the arrows as they were so nothing shifts on the way back.
                if (!view.clientWidth) return;
                const max = view.scrollWidth - view.clientWidth;
                steps.hidden = max <= 1;
                // Lets the stylesheet fade a side only while there is more of the row that way.
                view.toggleAttribute('data-more-before', view.scrollLeft > 1);
                view.toggleAttribute('data-more-after', view.scrollLeft < max - 1);
                for (const button of buttons) {
                    const atEnd = String(Number(button.dataset.step) < 0 ? view.scrollLeft <= 1 : view.scrollLeft >= max - 1);
                    if (button.getAttribute('aria-disabled') !== atEnd) button.setAttribute('aria-disabled', atEnd);
                }
            }

            // ----- Phones and tablets: the row ends under the role on show -----

            // The roles are not equally long and a row is as tall as its
            // longest, which left a screen or more of nothing under the
            // others. So on narrow screens the row's frame is cut off where
            // the role on show ends (--row-end, in the stylesheet).
            //
            // Nothing changes size while the row is moving: the phone would
            // have to lay the page out again for every frame, and the swipe
            // stutters. A longer role gets its room in one go as soon as it
            // starts to come in, so it is never cut off, and the room that a
            // shorter one leaves over closes once the row is at rest.
            const frame = view.parentElement;
            const cards = view.firstElementChild ? [...view.firstElementChild.children] : [];
            const slivers = new Map();   // how much of each role shows at rest
            let end = 0;              // where the frame is cut off now, in px from its top
            let moving = false;       // the row is on its way
            let bringing = false;     // the page is on its way to the start of a role
            let hold = null;          // where the row and the finger were when the visitor took hold
            let resting = 0;

            // Under the longest role on show, now or `by` px further along the
            // row. The sliver of a next one that shows at rest does not count,
            // until it starts to grow.
            function endOfRoles(by = 0) {
                const port = view.getBoundingClientRect();
                let longest = 0;
                let shown = 0;
                for (const card of cards) {
                    const box = card.getBoundingClientRect();
                    const wide = Math.max(0, Math.min(port.right, box.right - by) - Math.max(port.left, box.left - by));
                    if (!moving) slivers.set(card, wide);
                    longest = Math.max(longest, box.height);
                    if (wide > 24 || (!by && wide > slivers.get(card) + 2)) shown = Math.max(shown, box.height);
                }
                return Math.ceil(port.height - longest + (shown || longest));
            }

            function setEnd(to, gliding) {
                if (to === end) return;
                const box = frame.getBoundingClientRect();
                const cut = box.top + Math.min(end || box.height, to);   // the first line that changes
                const change = () => {
                    end = to;
                    frame.style.setProperty('--row-end', `${to}px`);
                };
                if (cut < headerEnd()) {
                    // They have scrolled on past it: what they see stays put.
                    change();
                    const by = frame.getBoundingClientRect().bottom - box.bottom;
                    if (Math.abs(by) >= 1) jumpTo(window.scrollY + by);
                } else if (gliding && cut < window.innerHeight && !lessMotion) {
                    glide(frame, change, buttons);
                } else {
                    change();
                }
            }

            // Closes the room that is left over under the roles on show.
            function close() {
                if (!moving && !bringing && view.clientWidth) setEnd(endOfRoles(), true);
            }

            function fitRow() {
                if (!narrow.matches || cards.length < 2 || !view.clientWidth) return;
                const to = endOfRoles();
                if (!moving) setEnd(to, false);
                else if (to > end) setEnd(to, true);
                if (moving && !fingers && !lessMotion) bringAlong();
            }
            rowFits.push(() => {
                moving = false;
                hold = null;
                fitRow();
            });

            // Moving on from far down a long role can leave a shorter one
            // above the window, out of sight. The page then goes to where that
            // role starts, as soon as the role is halfway in. Only after the
            // visitor's own swipe or press: never when the page itself moved
            // the row, and never when they have gone on to something else
            // (scrolled up or down, touched another place).
            function bringAlong() {
                const way = hold ? view.scrollLeft - hold.left : 0;
                if (Math.abs(way) < 24) return;
                const max = view.scrollWidth - view.clientWidth;
                const first = cards[0].getBoundingClientRect().left;
                const stops = cards.map(card => Math.min(max, card.getBoundingClientRect().left - first));
                const to = way > 0 ? stops.find(stop => stop >= view.scrollLeft - 1) : [...stops].reverse().find(stop => stop <= view.scrollLeft + 1);
                if (to === undefined || Math.abs(to - view.scrollLeft) > Math.abs(to - hold.left) / 2) return;
                bring(to - view.scrollLeft);
            }

            function bring(by) {
                const start = view.getBoundingClientRect().top;
                const top = headerEnd();
                if (start >= top || start + endOfRoles(by) >= top + (window.innerHeight - top) * 0.35) return;
                hold = null;
                bringing = true;
                bringIntoView(view, !lessMotion);
                whenStill(() => {
                    bringing = false;
                    close();
                });
            }

            // The row has come to rest: the browser says so (scrollend), or
            // nothing has moved for a moment and no finger holds it.
            function rest() {
                clearTimeout(resting);
                if (fingers) {
                    restSoon();
                    return;
                }
                const swiped = moving && hold && Math.abs(view.scrollLeft - hold.left) > 24;
                moving = false;
                if (narrow.matches && cards.length > 1 && view.clientWidth) {
                    if (swiped) bring(0);
                    whenStill(close);
                }
                hold = null;   // a tap, or a key that moved nothing, is over too
            }

            function restSoon() {
                clearTimeout(resting);
                resting = setTimeout(rest, 140);
            }
            view.addEventListener('scrollend', rest);

            const takeHold = (x = 0, y = 0) => { hold = { left: view.scrollLeft, x, y }; };
            document.addEventListener('touchstart', event => {
                hold = null;
                if (view.contains(event.target)) takeHold(event.touches[0].clientX, event.touches[0].clientY);
            }, { passive: true });
            view.addEventListener('touchend', event => {
                const finger = event.changedTouches[0];
                if (hold && Math.abs(finger.clientY - hold.y) > Math.abs(finger.clientX - hold.x)) hold = null;
                restSoon();
            }, { passive: true });
            view.addEventListener('keydown', event => {
                if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                takeHold();
                restSoon();
            });

            for (const button of buttons) {
                button.addEventListener('click', () => {
                    if (button.getAttribute('aria-disabled') === 'true') return;
                    takeHold();
                    const left = Number(button.dataset.step) * cardStep();
                    try {
                        view.scrollBy({ left, behavior: lessMotion ? 'auto' : 'smooth' });
                    } catch (error) {
                        view.scrollLeft += left;
                    }
                });
            }

            // A card reached with Tab comes fully into view, lined up at the
            // start of the row (a snap point). Left to themselves, browsers
            // scroll a focused card only just into view and the row's snapping
            // can then pull it partly out again.
            view.addEventListener('focusin', event => {
                const track = view.firstElementChild;
                const card = track && [...track.children].find(child => child.contains(event.target));
                if (!card) return;
                const box = card.getBoundingClientRect(), port = view.getBoundingClientRect();
                const style = getComputedStyle(view);
                const left = port.left + (parseFloat(style.scrollPaddingLeft) || 0);
                const right = port.right - (parseFloat(style.scrollPaddingRight) || 0);
                if (box.left >= left - 1 && box.right <= right + 1) return;
                try {
                    card.scrollIntoView({ behavior: lessMotion ? 'auto' : 'smooth', block: 'nearest', inline: 'start' });
                } catch (error) {
                    view.scrollLeft += box.left - left;
                }
            });

            let next = 0;
            const refresh = () => {
                cancelAnimationFrame(next);
                next = requestAnimationFrame(() => {
                    update();
                    fitRow();
                });
            };
            view.addEventListener('scroll', () => {
                moving = true;
                refresh();
                restSoon();
            }, { passive: true });
            // The observer also runs once the row is first laid out, so the
            // arrows are set before the first paint without forcing a layout
            // while the page is still being built. The cards are watched too:
            // the row ends where they do (a font arriving, larger text).
            if ('ResizeObserver' in window) {
                new ResizeObserver(update).observe(view);
                const sizes = new ResizeObserver(refresh);
                for (const card of cards) sizes.observe(card);
            } else {
                window.addEventListener('resize', refresh);
                refresh();
            }
        });
    }

    // ---------- Internships: a collapsible track ----------

    // The internships track, right below the work roles, starts collapsed:
    // its heading becomes a button that shows or hides the row (and its
    // arrows) beneath it. Without JavaScript it simply stays open. A link to anything inside it (a role link in the skill
    // results, or a shared address) opens it first, so the page can scroll
    // there; this listener is added before the router's for that reason.
    function setupInternships() {
        const track = document.querySelector('.track-internships');
        const title = byId('internships-title');
        const row = byId('internships-row');
        if (!track || !title || !row) return;
        const arrow = document.querySelector('.hscroll-step[aria-controls="internships-row"]');
        const steps = arrow ? arrow.closest('.hscroll-steps') : null;   // the internships' floating arrows
        const count = row.querySelectorAll('.role').length;

        // A dropdown button: the number first ("2 Internships"), then a
        // chevron in its own segment.
        const button = el('button', { type: 'button', class: 'track-toggle', 'aria-expanded': 'false', 'aria-controls': 'internships-row' },
            el('span', { class: 'track-toggle-count' }, String(count)),
            el('span', { class: 'track-toggle-label' }, ' ', title.textContent.trim()),
            el('span', { class: 'track-toggle-icon' }, icon('down')));
        fill(title, button);

        // Closed, the row's arrows go with it; open, they come back once the
        // row has been measured again (setupRows).
        function setOpen(open) {
            button.setAttribute('aria-expanded', open ? 'true' : 'false');
            row.hidden = !open;
            if (steps && !open) steps.hidden = true;
            track.classList.toggle('is-collapsed', !open);
        }
        button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));

        // Opens the track if the address points inside it; returns the target
        // if the track had to be opened for it.
        function openFor(hash) {
            let id = (hash || '').slice(1);
            try {
                id = decodeURIComponent(id);
            } catch (error) {
                id = '';
            }
            const target = id ? byId(id) : null;
            if (!target || !row.contains(target) || !row.hidden) return null;
            setOpen(true);
            return target;
        }
        // A click on a link opens the track before the browser jumps to the
        // link's target, so the jump lands on it.
        document.addEventListener('click', event => {
            const link = event.target.closest && event.target.closest('a[href^="#"]');
            if (link) openFor(link.getAttribute('href'));
        }, true);
        // Back, Forward or a typed address: the browser has already tried to
        // jump while the target was hidden, so go there once it is shown.
        window.addEventListener('hashchange', () => {
            const target = openFor(location.hash);
            if (target) scrollToSection(target);
        });
        setOpen(false);
        openFor(location.hash);
    }

    // ---------- Header links follow the reading position ----------

    // On the main page, the header link for the section being read is marked
    // current (aria-current="location"), which the stylesheet makes glow. A
    // project or post page marks its own section instead.
    //
    // The section being read is the one crossing a line in the window. Every
    // section has a place: where the page stands once its link has been
    // followed, as near as the end of the page allows. There the line runs a
    // quarter of the way down the window, or through the top of a section that
    // starts lower than that (Education in the middle, Contact at the end of a
    // short page). From one place to the next the line moves along evenly, so
    // every section gets its turn, however short it is.
    function setupSectionNav() {
        const entries = [...document.querySelectorAll('#nav-list a[href^="#"]')]
            .map(link => ({ link, section: byId(link.getAttribute('href').slice(1)) }))
            .filter(entry => entry.section);
        if (!homeView || !entries.length) return;

        function reading() {
            const y = window.scrollY;
            const header = headerEnd();
            const quarter = header + (window.innerHeight - header) / 4;
            const last = document.documentElement.scrollHeight - window.innerHeight;
            const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
            const spots = entries.filter(({ section }) => !section.hidden).map(entry => {
                const box = entry.section.getBoundingClientRect();
                const top = box.top + y;
                const margin = parseFloat(getComputedStyle(entry.section).scrollMarginTop) || 0;
                const place = Math.max(0, Math.min(last, top - padding - margin));
                const line = top - place > quarter ? top - place + box.height / 4 : quarter;
                return { entry, place, line, top, bottom: top + box.height };
            });
            if (!spots.length) return null;
            if (y > 0 && y >= last - 2) return spots[spots.length - 1].entry;   // the very end of the page

            let line = spots[0].line;
            spots.forEach((spot, i) => {
                if (spot.place > y) return;
                const next = spots[i + 1];
                const way = next && next.place > spot.place ? Math.min(1, (y - spot.place) / (next.place - spot.place)) : 0;
                line = spot.line + (next ? (next.line - spot.line) * way : 0);
            });
            const at = spots.find(({ top, bottom }) => top <= y + line && bottom > y + line);
            return at ? at.entry : null;
        }

        // A section reached by its own link is lit until the page moves on,
        // also where two sections share the end of the page.
        let arrived = null;
        const arrive = (hash, time) => {
            const entry = entries.find(({ section }) => hash === `#${section.id}`);
            if (entry) arrived = { entry, top: window.scrollY, until: performance.now() + time };
        };

        let frame = 0;
        function update() {
            frame = 0;
            if (homeView.hidden) return;
            if (arrived && performance.now() < arrived.until) arrived.top = window.scrollY;   // still on its way there
            else if (arrived && Math.abs(window.scrollY - arrived.top) > 2) arrived = null;
            const current = arrived ? arrived.entry : reading();
            for (const { link } of entries) {
                if (current && link === current.link) link.setAttribute('aria-current', 'location');
                else if (link.getAttribute('aria-current') === 'location') link.removeAttribute('aria-current');
            }
        }
        const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        window.addEventListener('hashchange', schedule);   // runs after the page has switched views
        document.addEventListener('click', event => {
            const link = event.target.closest && event.target.closest('a[href^="#"]');
            if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            if (link.hash === '#education') measureEducation();   // the browser goes there right after this
            arrive(link.hash, 400);
            schedule();
        });
        arrive(location.hash, 1000);   // the page opened at a section

        // The observer also runs once the page is first laid out.
        if ('ResizeObserver' in window) {
            new ResizeObserver(measureEducation).observe(byId('education') || homeView);
        } else {
            window.addEventListener('resize', measureEducation);
            measureEducation();
        }
        schedule();
    }

    // ---------- Skip link ----------

    // Moves focus to the content without changing the address (which would
    // otherwise close an open project). The content area is only focusable for
    // that moment, so ordinary clicks inside it do not steal focus.
    function setupSkipLink() {
        const link = document.querySelector('.skip-link');
        const main = byId('main');
        if (!link || !main) return;
        link.addEventListener('click', event => {
            event.preventDefault();
            main.setAttribute('tabindex', '-1');
            main.focus();
            main.addEventListener('blur', () => main.removeAttribute('tabindex'), { once: true });
        });
    }

    // ---------- Contact form ----------

    // There is no server behind this site, so the form hands the message to
    // the visitor's own email app. It never claims a message was sent.
    function setupContactForm() {
        const form = byId('contact-form');
        const status = byId('contact-status');
        if (!form || !status) return;
        const address = (form.getAttribute('action') || '').replace(/^mailto:/i, '');
        if (!address) return;

        const nameField = form.elements.name;
        const messageField = form.elements.message;
        // An empty field gets its own message under it, tied to it with
        // aria-describedby and marked aria-invalid, and keeps it until it is
        // filled in (WCAG 3.3.1). The browser's own pop-up check is off
        // (novalidate) because it vanishes and can't be styled or kept.
        const mark = (field, empty) => {
            const error = byId(`${field.id}-error`);
            if (error) error.hidden = !empty;
            if (empty) field.setAttribute('aria-invalid', 'true');
            else field.removeAttribute('aria-invalid');
        };
        for (const field of [nameField, messageField]) {
            field.addEventListener('input', () => {
                if (field.getAttribute('aria-invalid') === 'true' && field.value.trim()) mark(field, false);
            });
        }

        form.addEventListener('submit', event => {
            event.preventDefault();
            const name = nameField.value.trim();
            const message = messageField.value.trim();
            mark(nameField, !name);
            mark(messageField, !message);
            if (!name || !message) {
                status.textContent = !name && !message ? 'Add your name and a message first.' : !name ? 'Add your name first.' : 'Add a message first.';
                (name ? messageField : nameField).focus();
                return;
            }
            const subject = encodeURIComponent(`Portfolio message from ${name}`);
            const body = encodeURIComponent(`${message}\n\n${name}`);
            const url = `mailto:${address}?subject=${subject}&body=${body}`;
            // Very long addresses are dropped by some email apps and browsers.
            if (url.length > 1900) {
                status.textContent = `This message is too long to hand to an email app. Copy it and send it to ${address} instead.`;
                return;
            }
            window.location.href = url;
            // Some browsers block that hand-off, so the same draft is also offered as a link.
            fill(status,
                'A draft should now be open in your email app. If nothing opened, ',
                el('a', { href: url }, 'open the draft'),
                ` or write to ${address} directly.`);
        });
    }

    // ---------- Footer ----------

    function setupFooter() {
        const year = byId('footer-year');
        if (year) year.textContent = String(new Date().getFullYear());
    }

    // ---------- Pictures follow the theme ----------

    // Diagrams, charts and app screens drawn on white are shown inverted in
    // dark mode (see img.is-light-art in site.css), so they sit in the page
    // instead of glaring out of it; light mode shows them as they are.
    // Photos, game screenshots and pictures that are already dark are left
    // alone. Which is which is measured from the picture itself: drawn small
    // onto a canvas, a picture counts as light art when at least 60% of it
    // is light (measured on the case-study pictures: diagrams and screens
    // come out at 0.63 to 1, photos and dark screens at 0.58 or less).
    const LIGHT_ART = 0.6;
    const lightArt = new Map();   // picture address -> true / false

    function measureLightArt(image) {
        const key = image.currentSrc || image.src;
        if (lightArt.has(key)) return lightArt.get(key);
        let light = false;
        try {
            const size = 48;
            const canvas = document.createElement('canvas');
            canvas.width = size; canvas.height = size;
            const context = canvas.getContext('2d', { willReadFrequently: true });
            context.drawImage(image, 0, 0, size, size);
            const data = context.getImageData(0, 0, size, size).data;
            let count = 0;
            for (let i = 0; i < data.length; i += 4) {
                if ((data[i] + data[i + 1] + data[i + 2]) / 3 > 200) count += 1;
            }
            light = count / (size * size) >= LIGHT_ART;
        } catch (error) {
            light = false;   // a picture that can't be read is shown as it is
        }
        lightArt.set(key, light);
        return light;
    }

    function markLightArt(root) {
        for (const image of root.querySelectorAll('img:not([data-dark])')) {
            const mark = () => image.classList.toggle('is-light-art', measureLightArt(image));
            if (image.complete && image.naturalWidth) mark();
            else image.addEventListener('load', mark, { once: true });
        }
    }

    // Some pictures have a dark-mode version made ahead of time
    // (scripts/dark-pictures.py), named in data-dark: the same inversion,
    // except where plain inversion goes wrong (photos of people kept as they
    // are, phone frames kept black, dimmed screens kept darker than their
    // pop-ups, shadows kept as shadows). Dark mode shows that version in
    // place of the filter; light mode and printing show the original.
    let printing = false;
    function darkSource(scope) {
        const dark = !printing && document.documentElement.getAttribute('data-theme') !== 'light';
        for (const image of scope.querySelectorAll('img[data-dark]')) {
            if (!image.dataset.light) image.dataset.light = image.getAttribute('src');
            const want = dark ? image.dataset.dark : image.dataset.light;
            if (image.getAttribute('src') !== want) image.setAttribute('src', want);
        }
    }
    window.addEventListener('beforeprint', () => { printing = true; darkSource(document); });
    window.addEventListener('afterprint', () => { printing = false; darkSource(document); });

    // ---------- Projects and posts read like blog posts ----------
    //
    // The text runs in one centred reading column, with the pictures between
    // the paragraphs. Each picture and the italic line under it become a
    // figure and its caption; a list between the two becomes subtitles, one
    // under each screen in the picture. Landscape pictures with pixels to spare, strips
    // of screens and wide tables run wider than the text (.is-wide); other
    // pictures keep to the text's width. Pictures that follow one another sit
    // side by side in a row, all the same height. A long article gets a list
    // of its sections in the margin on wide screens, marking the one being
    // read, and a thin line under the header shows how far through it the
    // reader is.
    const WIDE_RATIO = 1;        // a landscape or square picture...
    const WIDE_PIXELS = 900;     // ...with at least this many pixels across
    const STRIP_RATIO = 2.2;     // a strip of screens side by side
    const CONTENTS_FROM = 3;     // sections needed for a contents list

    function isPicture(node) {
        return node.matches('p') && node.querySelector(':scope > img, :scope > a > img') !== null && node.textContent.trim() === '';
    }

    function isCaption(node) {
        return node.matches('p') && node.children.length === 1 && node.firstElementChild.matches('em')
            && node.textContent.trim() === node.firstElementChild.textContent.trim();
    }

    // The words that belong to a picture, written right under it: a list with
    // a line for each screen in it (its subtitles), then the italic caption.
    // A list only counts when a caption follows it, so an ordinary list after
    // a picture stays in the text.
    function wordsUnder(picture) {
        const first = picture.nextElementSibling;
        const second = first && first.nextElementSibling;
        if (first && isCaption(first)) return { notes: null, caption: first };
        if (first && first.matches('ol, ul') && second && isCaption(second)) return { notes: first, caption: second };
        return { notes: null, caption: null };
    }

    // A picture's subtitles: one under each screen, lined up with it, as real
    // text instead of words drawn into the picture. Numbered lists keep their
    // numbers (they match markers in the picture, or the screens from left to
    // right). The screens share the width evenly unless the picture's title in
    // the Markdown says otherwise: "columns 1 1.4" sets their shares, and "-"
    // leaves a column empty (scripts/build.js turns it into data-columns).
    function makeNotes(list, columns) {
        const items = [...list.children];
        const shares = columns ? columns.split(' ') : items.map(() => '1');
        const notes = el(list.matches('ol') ? 'ol' : 'ul', { class: 'shot-notes' });
        // Two halves of about the same width stay side by side on a phone.
        const widths = shares.map(Number);
        if (items.length === 2 && Math.min(...widths) / Math.max(...widths) > 0.55) notes.classList.add('is-pair');
        notes.style.setProperty('--cols', shares.map(share => `minmax(0, ${share === '-' ? 1 : share}fr)`).join(' '));
        notes.style.setProperty('--from', String(shares.findIndex(share => share !== '-') + 1));
        for (const item of items) {
            // "**Name:** what to notice". The name goes on a line of its own;
            // its colon is still there for screen readers.
            const words = el('div', null, ...item.childNodes);
            const name = words.firstElementChild;
            if (name && name.matches('strong') && name.textContent.trim().endsWith(':')) {
                name.textContent = name.textContent.trim().slice(0, -1);
                name.append(hiddenText(': '));
            }
            notes.append(el('li', null, words));
        }
        return el('div', { class: 'shot-notes-box' }, notes);
    }

    // Width over height, from the size written into the page (so it is known
    // before the picture has loaded).
    function aspectOf(image) {
        const w = Number(image.getAttribute('width')) || image.naturalWidth;
        const h = Number(image.getAttribute('height')) || image.naturalHeight;
        return w && h ? w / h : 1.5;
    }

    // A picture (a paragraph holding one image), its subtitles and its
    // caption, as a figure. The originals are left where they are, for the
    // caller to remove.
    function makeFigure(picture, notes, caption) {
        const image = picture.querySelector('img');
        const figure = el('figure', { class: 'post-figure' }, image);
        const aspect = aspectOf(image);
        const pixels = Number(image.getAttribute('width')) || image.naturalWidth || 0;
        // Its shape and size, so its space is kept before it loads.
        figure.style.setProperty('--a', aspect.toFixed(4));
        if (pixels) figure.style.setProperty('--w', String(pixels));
        if (aspect > STRIP_RATIO) figure.classList.add('is-strip');
        if (aspect > STRIP_RATIO || (aspect >= WIDE_RATIO && pixels >= WIDE_PIXELS)) figure.classList.add('is-wide');
        if (notes) figure.append(makeNotes(notes, image.dataset.columns));
        if (caption) {
            // The caption's words without the italic wrapper: the whole caption
            // is set in italics.
            const words = caption.firstElementChild && caption.firstElementChild.matches('em') ? caption.firstElementChild : caption;
            figure.append(el('figcaption', null, ...words.childNodes));
        }
        return figure;
    }

    function arrangeArticle(body) {
        const nodes = [...body.children];
        for (let i = 0; i < nodes.length; i += 1) {
            if (!isPicture(nodes[i])) continue;
            // The run of pictures starting here, each with its own words.
            const run = [];
            let j = i;
            while (j < nodes.length && isPicture(nodes[j])) {
                const { notes, caption } = wordsUnder(nodes[j]);
                run.push([nodes[j], notes, caption]);
                j += 1 + (notes ? 1 : 0) + (caption ? 1 : 0);
            }
            const anchor = nodes[i];
            // Strips stand alone; the pictures between them sit in rows.
            let row = [];
            const placeRow = () => {
                if (row.length === 1) anchor.before(row[0]);
                if (row.length > 1) {
                    const sum = row.reduce((total, figure) => total + Number(figure.style.getPropertyValue('--a')), 0);
                    const box = el('div', { class: 'post-row is-wide' }, ...row);
                    box.style.setProperty('--n', String(row.length));
                    box.style.setProperty('--sum', sum.toFixed(3));
                    for (const figure of row) figure.classList.remove('is-wide');
                    anchor.before(box);
                }
                row = [];
            };
            for (const parts of run) {
                const figure = makeFigure(...parts);
                if (figure.classList.contains('is-strip')) {
                    placeRow();
                    anchor.before(figure);
                } else {
                    row.push(figure);
                }
            }
            placeRow();
            for (const parts of run) {
                for (const node of parts) if (node) node.remove();
            }
            i = j - 1;
        }
        // Tables of four columns or more run wide.
        for (const table of body.querySelectorAll(':scope > .table-scroll, :scope > table')) {
            const head = table.querySelector('tr');
            if (head && head.children.length >= 4) table.classList.add('is-wide');
        }
    }

    // The article's sections, listed in the margin (wide screens only; the
    // stylesheet decides). Each heading gets an id for its link; the links
    // scroll the page themselves, since the address names the project.
    function buildContents(body) {
        fill(detail.tocList);
        const headings = [...body.querySelectorAll(':scope > h2')];
        detail.toc.hidden = headings.length < CONTENTS_FROM;
        if (detail.toc.hidden) return;
        const used = new Set();
        for (const heading of headings) {
            const base = `section-${heading.textContent.trim().toLowerCase().normalize('NFKD').replace(/[^a-z0-9\s-]/g, '').trim().replace(/[\s-]+/g, '-') || 'part'}`;
            let id = base;
            for (let n = 2; used.has(id) || document.getElementById(id); n += 1) id = `${base}-${n}`;
            used.add(id);
            heading.id = id;
            heading.tabIndex = -1;
            detail.tocList.append(el('li', null, el('a', { href: `#${id}`, 'data-target': id }, heading.textContent.trim())));
        }
    }

    // How far through the article the reader is, and which section they are in.
    let articleFrame = 0;
    function updateArticle() {
        articleFrame = 0;
        const view = byId('detail-view');
        const progress = byId('read-progress');
        if (!view || view.hidden) {
            if (progress) progress.hidden = true;
            return;
        }
        if (progress) {
            // Shown only when the article runs well past the window.
            const end = detail.body.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
            progress.hidden = end <= window.innerHeight * 0.25;
            if (end > 0) progress.style.setProperty('--read', Math.min(1, Math.max(0, window.scrollY / end)).toFixed(4));
        }
        if (!detail.toc.hidden) {
            const line = window.innerHeight * 0.3;
            let current = null;
            for (const link of detail.tocList.querySelectorAll('a')) {
                const heading = byId(link.dataset.target);
                if (heading && heading.getBoundingClientRect().top <= line) current = link;
            }
            for (const link of detail.tocList.querySelectorAll('a')) {
                if (link === current) link.setAttribute('aria-current', 'location');
                else link.removeAttribute('aria-current');
            }
        }
    }

    function scheduleArticle() {
        if (!articleFrame) articleFrame = requestAnimationFrame(updateArticle);
    }

    function setupArticle() {
        window.addEventListener('scroll', scheduleArticle, { passive: true });
        window.addEventListener('resize', scheduleArticle);
        window.addEventListener('hashchange', scheduleArticle);
        detail.toc.addEventListener('click', event => {
            const link = event.target.closest('a[data-target]');
            if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            const heading = byId(link.dataset.target);
            if (!heading) return;
            event.preventDefault();
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            heading.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
            heading.focus({ preventScroll: true });
        });
    }


    // ---------- Start ----------

    start('the display choices', setupPrefs);
    start('the header name', setupBrand);
    start('the menu', setupMenu);
    start('the skip link', setupSkipLink);
    start('the contact form', setupContactForm);
    start('the footer', setupFooter);
    start('the project list', setupProjects);
    start('the blog list', setupPosts);
    start('the section buttons', setupHeroTabs);
    start('the article view', setupArticle);   // after the blog list, which may add a button
    start('the sideways rows', setupRows);
    start('the skills', setupSkills);
    start('the internships track', setupInternships);   // before routing, so links into it can open it first
    start('page navigation', setupRouting);
    start('the section links in the header', setupSectionNav);
    setupLikes();
})();

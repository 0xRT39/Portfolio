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

    // A role or card inside a sideways row is lined up at the start of its
    // row: that is one of the row's snap points, so the browser does not
    // snap it partly out of view again.
    function scrollToSection(section) {
        const inRow = Boolean(section.closest && section.closest('.hscroll-view'));
        try {
            section.scrollIntoView({ behavior: 'instant', block: 'start', inline: inRow ? 'start' : 'nearest' });
        } catch (error) {
            section.scrollIntoView(true);
        }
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
        close: 'M4 4l8 8M12 4l-8 8'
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

    // Newest: the latest finish first (then the latest start). Oldest: the
    // earliest start first (then the earliest finish). A–Z: by title. Ties keep
    // the order set in content/projects. The choice is remembered.
    const SORTS = {
        newest: {
            label: 'Newest', spoken: 'newest first',
            compare: (a, b) => cmp(b.dates && b.dates.end, a.dates && a.dates.end) || cmp(b.dates && b.dates.start, a.dates && a.dates.start)
        },
        oldest: {
            label: 'Oldest', spoken: 'oldest first',
            compare: (a, b) => cmp(a.dates && a.dates.start, b.dates && b.dates.start) || cmp(a.dates && a.dates.end, b.dates && b.dates.end)
        },
        title: {
            label: 'A–Z', spoken: 'A to Z', name: 'A to Z',
            compare: (a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base', numeric: true })
        }
    };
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
        const buttons = Object.entries(SORTS).map(([key, sort]) => {
            const button = el('button', { type: 'button', class: 'sort-option', 'aria-pressed': key === state.sort ? 'true' : 'false' },
                sort.name ? el('span', { 'aria-hidden': 'true' }, sort.label) : sort.label,
                sort.name ? hiddenText(sort.name) : null);
            button.addEventListener('click', () => {
                if (state.sort === key) return;
                state.sort = key;
                try { localStorage.setItem('projectSort', key); } catch (error) { /* not kept: fine */ }
                for (const entry of buttons) entry.button.setAttribute('aria-pressed', entry.key === key ? 'true' : 'false');
                changed();
            });
            return { key, button };
        });
        box.append(el('span', { class: 'sort-options' }, ...buttons.map(entry => entry.button)));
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
        summary: byId('detail-summary'),
        figure: byId('detail-figure'),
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

    // Every project page follows the same frame, whatever its Markdown holds:
    // a centred header with the title, subtitle and opening paragraphs above
    // a row of facts (Role, Team, Timeline, Tools, Discipline, from the case
    // study's facts table and the project's dates and tags); the sections,
    // with the lead picture beside the first one; then the way on.
    const FACT_LABELS = { role: 'Role', team: 'Team', when: 'Timeline', timeline: 'Timeline', tools: 'Tools' };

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
            heads.forEach((h, i) => { if (cells[i]) facts.push([FACT_LABELS[h], cells[i].textContent.trim()]); });
            first.remove();
        }
        let lead = null;
        const next = body.firstElementChild;
        if (next && isPicture(next)) {
            const caption = next.nextElementSibling && isCaption(next.nextElementSibling) ? next.nextElementSibling : null;
            if (caption) caption.classList.add('caption');
            lead = [next, caption].filter(Boolean);
            lead.forEach(node => node.remove());
        }
        return { intro, facts, lead };
    }

    function pagerLink(type, item, direction) {
        const label = `${direction === 'prev' ? 'Previous' : 'Next'} ${WORDS[type].one}`;
        return el('a', { class: `pager-${direction}`, href: `#${type}-${item.slug}` },
            el('span', { class: 'pager-label' }, direction === 'prev' ? icon('left') : null, label, direction === 'next' ? icon('right') : null),
            hiddenText(': '),
            el('span', { class: 'pager-title' }, item.title));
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
        fill(detail.summary);
        detail.summary.hidden = true;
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
        const { intro, facts, lead } = type === 'project' ? liftIntro(detail.body) : { intro: [], facts: [], lead: null };

        // Title and subtitle (a project without a subtitle uses its summary
        // there), then the opening paragraphs, or the summary when the page
        // has none of its own.
        const subtitle = item.subtitle || (type === 'project' ? item.summary : '');
        setText(detail.subtitle, subtitle);
        if (intro.length) detail.summary.append(...intro);
        else if (type === 'project' && item.summary && item.summary !== subtitle) detail.summary.append(el('p', null, item.summary));
        detail.summary.hidden = !detail.summary.childElementCount;

        if (type === 'project') {
            for (const [label, value] of facts) addMeta(label, value);
            if (item.dates && !facts.some(([label]) => label === 'Timeline')) {
                addMeta('Timeline', el('span', { 'aria-hidden': 'true' }, item.dates.label), hiddenText(item.dates.spoken));
            }
        }
        if (type === 'post' && item.date) {
            addMeta('Published', el('time', { datetime: item.date.iso }, item.date.label));
            addMeta('Reading time', `${item.readingMinutes} min`);
        }
        if (Array.isArray(item.tags) && item.tags.length) {
            addMeta(type === 'project' ? 'Discipline' : 'Topics', item.tags.join(', '));
        }

        detail.meta.style.setProperty('--facts', String(detail.meta.childElementCount || 1));

        if (!lead && item.image) {   // a post's cover picture named in the frontmatter
            detail.figure.append(el('img', { class: 'detail-image', src: item.image, alt: item.imageAlt || '' }));
            detail.figure.hidden = false;
        }

        layoutPictures(detail.body, lead);
        // Measured once the page is showing, again when it has settled, and as
        // each picture arrives.
        requestAnimationFrame(() => fitPictures(detail.body));
        refitPictures();
        for (const image of detail.body.querySelectorAll('img')) {
            if (!image.complete) image.addEventListener('load', refitPictures, { once: true });
        }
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
        homeRows = [...document.querySelectorAll('.hscroll-view')].map(row => [row, row.scrollLeft]);
        homeSaved = true;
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
                for (const [row, left] of homeRows) row.scrollLeft = left;
                jumpTo(homeScrollY);
                focusQuietly(lastTrigger);
            } else if (reachable) {
                scrollToSection(section);
            } else if (homeSaved && hash === homeHash) {
                // Back to where they left the page, even if they did not get
                // there through a link on it.
                for (const [row, left] of homeRows) row.scrollLeft = left;
                jumpTo(homeScrollY);
            } else {
                jumpTo(0);
            }
            homeSaved = false;
        } else if (isFirstLoad && reachable) {
            settleAnchor(section, hash);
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
            const link = event.target.closest && event.target.closest('a[href^="#project-"], a[href^="#post-"]');
            if (link && view === 'home') saveHome(link, location.hash);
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
            if (themeButton) themeButton.setAttribute('aria-pressed', dark ? 'true' : 'false');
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
    // button; pressing it lists that work right under its group.
    function setupSkills() {
        const chips = [...document.querySelectorAll('#skills .chips li')];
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
        let active = null;   // { skill, button }

        function close() {
            if (active) active.button.setAttribute('aria-pressed', 'false');
            active = null;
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
            if (active) active.button.setAttribute('aria-pressed', 'false');
            active = { skill, button };
            button.setAttribute('aria-pressed', 'true');

            const work = found.inRoles.filter(match => !match.role.internship);
            const internships = found.inRoles.filter(match => match.role.internship);
            const parts = [];
            if (work.length) parts.push(count(work.length, 'work role'));
            if (internships.length) parts.push(count(internships.length, 'internship'));
            if (found.inProjects.length) parts.push(count(found.inProjects.length, 'project'));

            const closeButton = el('button', { type: 'button', class: 'btn skill-results-close' }, icon('close'), 'Close');
            closeButton.addEventListener('click', () => {
                const last = active && active.button;
                close();
                focusQuietly(last);
            });
            fill(panel, el('div', { class: 'skill-results-head' },
                el('div', null,
                    el('h4', { class: 'skill-results-title' }, skill),
                    el('p', { class: 'skill-results-summary' }, `Used in ${joinList(parts)}`)),
                closeButton));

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

            // Show the results right under the group the skill belongs to.
            button.closest('.skill-group').append(panel);
            panel.hidden = false;
            status.textContent = `${skill}: used in ${joinList(parts)}, listed below the group`;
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
            if (focusWasHere) focusQuietly(last);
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
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                const past = !entry.isIntersecting && entry.boundingClientRect.top < headerHeight;
                root.classList.toggle(entry.target === name ? 'name-in-view' : 'tabs-in-view', !past);
            }
        }, { rootMargin: `-${headerHeight}px 0px 0px 0px` });
        observer.observe(name);
        observer.observe(tabs);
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

    // ---------- Sideways rows (Experience and Projects) ----------

    // Each row scrolls sideways on its own (assets/site.css). The two arrow
    // buttons above it move by as many whole cards as fit, and grey out at
    // either end; they only show when the row is wider than the space.
    function setupRows() {
        const lessMotion = Boolean(window.matchMedia) && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const docks = [];

        // Each pair of arrow buttons names the row it moves (aria-controls).
        document.querySelectorAll('.hscroll-steps').forEach(steps => {
            const buttons = [...steps.querySelectorAll('[data-step]')];
            const view = buttons.length ? byId(buttons[0].getAttribute('aria-controls')) : null;
            if (!view) return;

            // The arrows stay within reach while the row is being read: once
            // they have scrolled up out of sight, a copy waits at the top of the
            // window, under the header, named after the row (.row-dock in
            // assets/site.css). The copy is for pointers and touch only; the
            // keyboard has the arrows themselves and the row's arrow keys.
            const copies = buttons.map(button => {
                const copy = el('button', { type: 'button', class: 'hscroll-step', tabindex: '-1', 'data-step': button.dataset.step });
                const glyph = button.querySelector('svg');
                if (glyph) copy.append(glyph.cloneNode(true));
                copy.addEventListener('click', () => button.click());
                return copy;
            });
            const dock = el('div', { class: 'row-dock', 'aria-hidden': 'true' },
                el('div', { class: 'row-dock-inner' },
                    view.dataset.label ? el('span', { class: 'row-dock-label' }, view.dataset.label) : null,
                    ...copies));
            view.before(dock);
            docks.push({ dock, steps, view });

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
                buttons.forEach((button, index) => {
                    const atEnd = Number(button.dataset.step) < 0 ? view.scrollLeft <= 1 : view.scrollLeft >= max - 1;
                    button.setAttribute('aria-disabled', atEnd ? 'true' : 'false');
                    copies[index].setAttribute('aria-disabled', atEnd ? 'true' : 'false');
                });
            }

            for (const button of buttons) {
                button.addEventListener('click', () => {
                    if (button.getAttribute('aria-disabled') === 'true') return;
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

            let frame = 0;
            view.addEventListener('scroll', () => {
                cancelAnimationFrame(frame);
                frame = requestAnimationFrame(update);
            }, { passive: true });
            // The observer also runs once the row is first laid out, so the
            // arrows are set before the first paint without forcing a layout
            // while the page is still being built.
            if ('ResizeObserver' in window) {
                new ResizeObserver(update).observe(view);
            } else {
                window.addEventListener('resize', update);
                update();
            }
        });

        // Shows the copy for the row being read, if its own arrows are out of
        // sight: at most one at a time.
        const header = document.querySelector('.site-header');
        let frame = 0;
        function placeDocks() {
            frame = 0;
            const top = header ? header.getBoundingClientRect().bottom : 0;
            let shown = false;
            for (const { dock, steps, view } of docks) {
                const row = view.getBoundingClientRect();
                const usable = !steps.hidden && row.width > 0 && !view.closest('[hidden]');
                const arrowsGone = steps.getBoundingClientRect().bottom < top + 4;
                const reading = row.top < top + 24 && row.bottom > top + 160;
                const show = usable && arrowsGone && reading && !shown;
                if (show) shown = true;
                dock.classList.toggle('is-shown', show);
            }
        }
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(placeDocks);
        };
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        window.addEventListener('hashchange', schedule);
        document.addEventListener('click', schedule);   // a filter or the internships button can change a row
        schedule();
    }

    // ---------- Internships: a collapsible track ----------

    // The internships track starts collapsed: its heading becomes a button
    // that shows or hides the row and its arrows. Without JavaScript it simply
    // stays open. A link to anything inside it (a role link in the skill
    // results, or a shared address) opens it first, so the page can scroll
    // there; this listener is added before the router's for that reason.
    function setupInternships() {
        const track = document.querySelector('.track-internships');
        const title = byId('internships-title');
        const row = byId('internships-row');
        if (!track || !title || !row) return;
        const bar = document.querySelector('.internships-bar');   // the internships' arrows, on the title's line
        const end = track.querySelector('.track-end');               // the line closing the open drawer
        const workArrow = document.querySelector('.hscroll-step[aria-controls="experience-row"]');
        const workSteps = workArrow ? workArrow.closest('.hscroll-steps') : null;
        const workBar = workSteps ? workSteps.parentElement : null;
        const count = row.querySelectorAll('.role').length;

        // A dropdown button: the number first ("2 Internships"), then a
        // chevron in its own segment.
        const button = el('button', { type: 'button', class: 'track-toggle', 'aria-expanded': 'false', 'aria-controls': 'internships-row' },
            el('span', { class: 'track-toggle-count' }, String(count)),
            el('span', { class: 'track-toggle-label' }, ' ', title.textContent.trim()),
            el('span', { class: 'track-toggle-icon' }, icon('down')));
        fill(title, button);

        // Each row's arrows sit right above it: open, the title's line carries
        // the internships' arrows and the line closing the drawer carries the
        // work roles'; closed, the work roles' come back up to the title's line.
        function setOpen(open) {
            button.setAttribute('aria-expanded', open ? 'true' : 'false');
            row.hidden = !open;
            if (bar) bar.hidden = !open;
            if (end) end.hidden = !open;
            if (workSteps && end && workBar) (open ? end : workBar).append(workSteps);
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
    // current (aria-current="location"), which the stylesheet makes glow. The
    // section being read is the one crossing a line a quarter of the way down
    // the window, below the header; at the very bottom of the page it is the
    // last section. A project or post page marks its own section instead.
    function setupSectionNav() {
        const header = document.querySelector('.site-header');
        const entries = [...document.querySelectorAll('#nav-list a[href^="#"]')]
            .map(link => ({ link, section: byId(link.getAttribute('href').slice(1)) }))
            .filter(entry => entry.section);
        if (!homeView || !entries.length) return;

        let frame = 0;
        function update() {
            frame = 0;
            if (homeView.hidden) return;
            const line = (header ? header.getBoundingClientRect().bottom : 0) + window.innerHeight * 0.25;
            const shown = entries.filter(({ section }) => !section.hidden);
            let current = shown.find(({ section }) => {
                const box = section.getBoundingClientRect();
                return box.top <= line && box.bottom > line;
            });
            const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
            if (atBottom && shown.length && window.scrollY > 0) current = shown[shown.length - 1];
            for (const { link } of entries) {
                if (current && link === current.link) link.setAttribute('aria-current', 'location');
                else if (link.getAttribute('aria-current') === 'location') link.removeAttribute('aria-current');
            }
        }
        const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        window.addEventListener('hashchange', schedule);   // runs after the page has switched views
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

        form.addEventListener('submit', event => {
            event.preventDefault();
            const nameField = form.elements.name;
            const messageField = form.elements.message;
            const name = nameField.value.trim();
            const message = messageField.value.trim();
            if (!name || !message) {
                status.textContent = 'Add your name and a message first.';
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
        for (const image of root.querySelectorAll('img')) {
            const mark = () => image.classList.toggle('is-light-art', measureLightArt(image));
            if (image.complete && image.naturalWidth) mark();
            else image.addEventListener('load', mark, { once: true });
        }
    }

    // ---------- Pictures beside the text they illustrate ----------

    // ---------- Pictures in case studies ----------
    //
    // Every picture (with the italic caption under it) sits beside the text
    // it belongs to, with that text wrapping round it, alternately on the
    // right and on the left down the page. Pictures that follow one another
    // sit side by side in a row as wide as the page, all the same height.
    // Strips of screens (wider than 2.2:1) run across the page when they fit
    // its width without being too tall, and otherwise sit beside the text
    // like the rest. layoutPictures arranges a page once; fitPictures sizes
    // everything for the window, so each picture ends with its text and no
    // empty band opens beside or under it. On narrow screens a picture simply
    // comes before its text.
    const PAIR_TEXT = new Set(['P', 'UL', 'OL', 'BLOCKQUOTE', 'DL']);
    const FLOAT_FROM = '(min-width: 64rem)';
    const SIDE_MAX = 0.48;     // a picture beside text: at most this share of the column
    const SIDE_MIN = 0.3;      // and at least this share, so it stays legible
    const SIDE_RESCUE = 0.22;  // a lone picture may go this small rather than stand apart
    const STRIP_MAX = 0.62;    // a strip of screens beside text
    const STRIP_MIN = 0.42;
    const PICTURE_H = 0.44;    // no picture taller than this share of the window
    const ROW_H = 0.56;        // nor a row of pictures
    const STRIP_H = 0.5;       // a strip runs across the page only if no taller than this
    const CELL_GAP = 1.5;      // between short points set side by side, in ems

    function isPicture(node) {
        return node.matches('p') && node.querySelector(':scope > img, :scope > a > img') !== null && node.textContent.trim() === '';
    }

    function isCaption(node) {
        return node.matches('p') && node.children.length === 1 && node.firstElementChild.matches('em')
            && node.textContent.trim() === node.firstElementChild.textContent.trim();
    }

    function isPairText(node) {
        return node && PAIR_TEXT.has(node.tagName) && !isPicture(node) && !node.classList.contains('caption');
    }

    // Width over height, from the size written into the page (so it is known
    // before the picture has loaded).
    function aspectOf(image) {
        const w = Number(image.getAttribute('width')) || image.naturalWidth;
        const h = Number(image.getAttribute('height')) || image.naturalHeight;
        return w && h ? w / h : 1.5;
    }

    function isStrip(picture) {
        return aspectOf(picture.querySelector('img')) > 2.2;
    }

    function captionAfter(picture) {
        const next = picture.nextElementSibling;
        return next && isCaption(next) ? next : null;
    }

    // `lead` is the picture (and caption) lifted from the top of a project:
    // it opens the first section, beside that section's text.
    function layoutPictures(body, lead) {
        if (lead && lead.length) {
            const firstText = [...body.children].find(isPairText);
            if (firstText) firstText.before(...lead);
            else body.prepend(...lead);
        }
        const leadPicture = lead && lead.length ? lead[0] : null;

        // No stray spaces between list items, so points set side by side
        // (fitPictures) measure exactly.
        for (const list of body.querySelectorAll(':scope > ul, :scope > ol')) {
            for (const node of [...list.childNodes]) if (node.nodeType === Node.TEXT_NODE && !node.textContent.trim()) node.remove();
        }

        // Pictures that follow one another, with only their captions between
        // them, make a row.
        let run = [];
        const flush = () => {
            if (run.length >= 2 && !run.includes(leadPicture)) {
                const row = el('div', { class: 'picture-row' });
                run[0].before(row);
                for (const picture of run) {
                    const caption = captionAfter(picture);
                    if (caption) caption.classList.add('caption');
                    const item = el('div', { class: 'picture-row-item' }, picture, caption);
                    item.style.setProperty('--a', aspectOf(picture.querySelector('img')).toFixed(3));
                    row.append(item);
                }
            }
            run = [];
        };
        for (const node of [...body.children]) {
            if (run.length && captionAfter(run[run.length - 1]) === node) continue;
            if (isPicture(node) && !isStrip(node)) run.push(node);
            else flush();
        }
        flush();

        // Every other picture goes beside its text: the paragraphs and lists
        // just before it (since the last picture or heading), or, when there
        // are none, the text right after it. Planned on the page as written,
        // so no picture claims another's text.
        const plan = [];
        let pending = [];
        const kids = [...body.children];
        for (let i = 0; i < kids.length; i += 1) {
            const node = kids[i];
            if (isPicture(node)) {
                const caption = captionAfter(node);
                let anchor = pending[0] || null;
                if (!anchor) {
                    const after = kids[i + (caption ? 2 : 1)];
                    if (isPairText(after)) anchor = after;
                }
                plan.push({ picture: node, caption, anchor, origin: pending.length ? pending[pending.length - 1] : null });
                pending = [];
                if (caption) i += 1;
            } else if (isPairText(node)) {
                pending.push(node);
            } else {
                pending = [];
            }
        }
        for (const { picture, caption, anchor, origin } of plan) {
            const figure = el('div', { class: 'side-figure' });
            if (origin) ORIGINS.set(figure, origin);
            if (isStrip(picture)) figure.classList.add('is-strip');
            if (picture === leadPicture) figure.classList.add('is-lead');
            if (!anchor) figure.classList.add('is-alone');
            (anchor || picture).before(figure);
            if (caption) caption.classList.add('caption');
            figure.append(picture);
            if (caption) figure.append(caption);
        }
        // Each picture's place, to come back to: the first thing after it
        // that is not another picture.
        const placed = [...body.querySelectorAll(':scope > .side-figure')];
        for (const figure of placed) {
            let home = figure.nextElementSibling;
            while (home && home.matches('.side-figure')) home = home.nextElementSibling;
            if (home) HOMES.set(figure, home);
        }
        ORDERS.set(body, placed);
    }

    // Where each picture was placed by layoutPictures, so a later arrangement
    // can put it back before trying again: the first thing after it that is
    // not another picture (HOMES), the order they were placed in (ORDERS),
    // and, for a picture moved up to the top of the text before it, the last
    // of that text (ORIGINS), so a strip running across the page can go back
    // under its text.
    const HOMES = new WeakMap();
    const ORIGINS = new WeakMap();
    const ORDERS = new WeakMap();
    const BREAKS = '.picture-row, .side-figure.is-full, .side-figure.is-across, table, .table-scroll, hr';

    function isBreak(node) {
        return node.matches(BREAKS);
    }

    // How many section headings come before a node: its section.
    function sectionIndex(node) {
        let count = 0;
        for (let prev = node.previousElementSibling; prev; prev = prev.previousElementSibling) {
            if (prev.matches('h2')) count += 1;
        }
        return count;
    }

    // The last text of a picture's own section after it (other pictures
    // beside the same text are passed over).
    function ownTextEnd(figure) {
        let last = null;
        for (let node = figure.nextElementSibling; node; node = node.nextElementSibling) {
            if (node.matches('h2') || isBreak(node)) break;
            if (!node.matches('.side-figure')) last = node;
        }
        return last;
    }

    // The last text before the next row, strip, table or the end of the page:
    // the furthest a picture beside text may run.
    function regionTextEnd(figure) {
        let last = null;
        for (let node = figure.nextElementSibling; node; node = node.nextElementSibling) {
            if (isBreak(node)) break;
            if (!node.matches('.side-figure')) last = node;
        }
        return last;
    }

    // Where a section ends: before the next heading, row, strip or table.
    function sectionStop(node) {
        for (let next = node.nextElementSibling; next; next = next.nextElementSibling) {
            if (next.matches('h2') || isBreak(next)) return next;
        }
        return null;
    }

    function nextBreak(node) {
        for (let next = node.nextElementSibling; next; next = next.nextElementSibling) {
            if (isBreak(next)) return next;
        }
        return null;
    }

    function previousBreak(node) {
        for (let prev = node.previousElementSibling; prev; prev = prev.previousElementSibling) {
            if (isBreak(prev)) return prev;
        }
        return null;
    }

    function precedes(a, b) {
        return Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    }

    function widestFitting(figure, last, low, high) {
        const fits = () => figure.getBoundingClientRect().bottom <= last.getBoundingClientRect().bottom + 2;
        figure.style.width = `${high}px`;
        if (fits()) return high;
        figure.style.width = `${low}px`;
        if (!fits()) return null;
        for (let step = 0; step < 6; step += 1) {
            const mid = (low + high) / 2;
            figure.style.width = `${mid}px`;
            if (fits()) low = mid; else high = mid;
        }
        return Math.floor(low);
    }

    // The shape of a row item or a picture beside text: width over height.
    function shapeOf(item) {
        return aspectOf(item.querySelector('img'));
    }

    // A row is as wide as the page unless that would make it too tall.
    function capRows(body, column, tall) {
        for (const row of body.querySelectorAll(':scope > .picture-row')) {
            row.style.maxWidth = '';
            const items = [...row.children];
            const sum = items.reduce((total, item) => total + shapeOf(item), 0);
            const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
            const gaps = gap * (items.length - 1);
            if ((column - gaps) / sum > tall * ROW_H) row.style.maxWidth = `${Math.floor(tall * ROW_H * sum + gaps)}px`;
        }
    }

    // Sizes every picture beside text, in order, each as large as it can be
    // while ending with its own section's text; one that cannot, even at its
    // smallest, carries on beside the text that follows. Returns the first
    // picture that ends up away from its own text or running past the text
    // it has (so something must change), or null when all is well.
    function arrange(body, column, tall) {
        capRows(body, column, tall);
        const floats = [...body.querySelectorAll(':scope > .side-figure')].filter(figure => !isBreak(figure));
        for (const figure of floats) figure.style.width = '';
        let previous = null;
        for (const figure of floats) {
            // Pictures alternate sides down the page, except one that starts
            // right where the one before it ends: that goes on the same side,
            // so no line of text is squeezed between the two.
            const flip = previous ? !previous.classList.contains('is-left') : false;
            figure.classList.toggle('is-left', flip);
            const image = figure.querySelector('img');
            const aspect = aspectOf(image);
            const strip = figure.classList.contains('is-strip');
            const natural = Number(image.getAttribute('width')) || image.naturalWidth || column;
            const high = Math.min(column * (strip ? STRIP_MAX : SIDE_MAX), tall * PICTURE_H * aspect, natural);
            const least = figure.dataset.rescue ? SIDE_RESCUE : strip ? STRIP_MIN : SIDE_MIN;
            const low = Math.min(high, column * least);
            const end = ownTextEnd(figure);
            const width = end ? widestFitting(figure, end, low, high) : null;
            figure.style.width = `${width === null ? low : width}px`;
            if (previous) {
                const above = previous.getBoundingClientRect().bottom + parseFloat(getComputedStyle(previous).marginBottom);
                const top = figure.getBoundingClientRect().top - parseFloat(getComputedStyle(figure).marginTop);
                if (top <= above + 4) figure.classList.toggle('is-left', previous.classList.contains('is-left'));
            }
            previous = figure;
        }
        for (const figure of floats) {
            const box = figure.getBoundingClientRect();
            const end = ownTextEnd(figure);
            if (end && box.top > end.getBoundingClientRect().bottom - 8) return figure;
            const stop = regionTextEnd(figure);
            if (!stop || box.bottom > stop.getBoundingClientRect().bottom + 2) return figure;
        }
        return null;
    }

    // Pictures that cannot sit beside text join others in a row: those of
    // the same section, the picture of the section before or after, or a row
    // already next to their text. Of the possible rows, the one that fills
    // the page's width at no more than the row height wins (the fewest
    // pictures, then the largest); failing that, the one that comes closest.
    // A picture with nothing to join first tries once more at a smaller size
    // beside its text, then sits on its own above it.
    function regroup(body, figure, column, tall) {
        const floats = [...body.querySelectorAll(':scope > .side-figure')].filter(item => !isBreak(item));
        const section = sectionIndex(figure);
        const clear = (a, b) => {
            for (let node = a.nextElementSibling; node && node !== b; node = node.nextElementSibling) {
                if (isBreak(node)) return false;
            }
            return true;
        };
        const own = floats.filter(item => sectionIndex(item) === section);
        if (!own.includes(figure)) own.push(figure);
        const first = own[0];
        const last = own[own.length - 1];
        const before = floats[floats.indexOf(first) - 1];
        const after = floats[floats.indexOf(last) + 1];
        const nearBefore = before && clear(before, first) && sectionIndex(before) >= section - 1 ? before : null;
        const nearAfter = after && clear(last, after) && sectionIndex(after) <= section + 1 ? after : null;
        const options = [];
        if (own.length >= 2) options.push({ figures: own });
        if (nearBefore) options.push({ figures: [nearBefore, ...own] });
        if (nearAfter) options.push({ figures: [...own, nearAfter] });
        if (nearBefore && nearAfter) options.push({ figures: [nearBefore, ...own, nearAfter] });
        // A strip of screens running across the page next to their text can
        // become a row with them, too.
        const breakAfter = nextBreak(last);
        if (breakAfter && breakAfter.matches('.side-figure.is-full') && sectionIndex(breakAfter) <= section + 1 && (!after || precedes(breakAfter, after))) {
            options.push({ figures: [...own, breakAfter] });
        }
        const breakBefore = previousBreak(first);
        if (breakBefore && breakBefore.matches('.side-figure.is-full') && sectionIndex(breakBefore) >= section - 1 && (!before || precedes(before, breakBefore))) {
            options.push({ figures: [breakBefore, ...own] });
        }
        const rowAfter = nextBreak(last);
        if (rowAfter && rowAfter.matches('.picture-row') && sectionIndex(rowAfter) <= section + 1 && (!after || precedes(rowAfter, after))) {
            options.push({ figures: own, row: rowAfter, at: 'start' });
        }
        const rowBefore = previousBreak(first);
        if (rowBefore && rowBefore.matches('.picture-row') && sectionIndex(rowBefore) >= section - 1 && (!before || precedes(before, rowBefore))) {
            options.push({ figures: own, row: rowBefore, at: 'end' });
        }
        if (!options.length && !figure.dataset.rescue) {
            figure.dataset.rescue = 'yes';   // try once more, a little smaller
            return;
        }
        if (!options.length) {
            figure.style.width = '';
            figure.classList.remove('is-left');
            figure.classList.add('is-across');
            return;
        }
        const gap = 1.5 * parseFloat(getComputedStyle(document.documentElement).fontSize);
        const limit = tall * ROW_H;
        // Rows that fill the width win; then rows of this section's own
        // pictures; then the fewest pictures; then the largest.
        const measure = option => {
            const items = [...option.figures, ...(option.row ? [...option.row.children] : [])];
            const sum = items.reduce((total, item) => total + shapeOf(item), 0);
            const height = (column - gap * (items.length - 1)) / sum;
            const foreign = items.filter(item => sectionIndex(item.closest('#detail-body > *')) !== section).length;
            return height <= limit ? [0, foreign, items.length, -height] : [height - limit, foreign, items.length, 0];
        };
        options.sort((x, y) => {
            const [a, b] = [measure(x), measure(y)];
            return a[0] - b[0] || a[1] - b[1] || a[2] - b[2] || a[3] - b[3];
        });
        const choice = options[0];
        let row = choice.row;
        if (!row) {
            const stop = sectionStop(choice.figures[0]);
            if (stop && stop.matches('.picture-row')) {
                row = stop;
                choice.at = 'start';
            } else {
                row = el('div', { class: 'picture-row is-made' });
                if (stop) stop.before(row); else body.append(row);
                choice.at = 'end';
            }
        }
        const items = choice.figures;
        for (const item of items) {
            item.style.width = '';
            item.classList.remove('is-left', 'is-across', 'is-full');
            item.classList.add('picture-row-item');
            item.style.setProperty('--a', shapeOf(item).toFixed(3));
        }
        if (choice.at === 'start') row.prepend(...items); else row.append(...items);
    }

    // Short points as cells of one width, side by side, every line full (or
    // all of them on one line). A cell may be narrower than its longest
    // point, which then wraps inside it, but not much narrower. Returns how
    // many sit on a line in `room`, or 0 when they cannot be laid out so.
    function cellsPerLine(list, room) {
        const size = parseFloat(getComputedStyle(list).fontSize);
        const gap = CELL_GAP * size;
        const count = list.children.length;
        const longest = Number(list.dataset.cell);
        const least = Math.min(longest, Math.max(0.6 * longest, 10 * size));
        for (let per = count; per >= 2; per -= 1) {
            if (per !== count && count % per !== 0) continue;
            if ((room + gap) / per - gap >= least) return per;
        }
        return 0;
    }

    function setCells(list, room, per) {
        const gap = CELL_GAP * parseFloat(getComputedStyle(list).fontSize);
        list.style.setProperty('--cell', `${Math.floor((room + gap) / per - gap) - 1}px`);
    }

    function fitPictures(body) {
        // Undo the last arrangement: every picture back where layoutPictures
        // put it, rows made last time gone.
        for (const figure of ORDERS.get(body) || []) {
            figure.classList.remove('picture-row-item', 'is-left', 'is-across', 'is-full');
            figure.style.removeProperty('--a');
            figure.style.width = '';
            delete figure.dataset.rescue;
            const home = HOMES.get(figure);
            if (home && home.isConnected) home.before(figure); else body.append(figure);
        }
        for (const row of [...body.querySelectorAll(':scope > .picture-row.is-made')]) row.remove();
        for (const row of body.querySelectorAll(':scope > .picture-row')) row.style.maxWidth = '';
        const figures = [...body.querySelectorAll(':scope > .side-figure')];
        const lists = [...body.querySelectorAll(':scope > ul, :scope > ol')];
        for (const list of lists) {
            list.classList.remove('is-cols', 'is-beside', 'is-cells', 'is-flip');
            list.style.removeProperty('--cell');
            delete list.dataset.cell;
        }
        if (!window.matchMedia(FLOAT_FROM).matches) return;

        const column = body.getBoundingClientRect().width;
        const tall = window.innerHeight;

        // Strips of screens that fit the page's width without being too tall
        // run across it, under the text they belong to.
        for (const figure of figures) {
            if (figure.classList.contains('is-strip') && column / shapeOf(figure) <= tall * STRIP_H) {
                figure.classList.add('is-across', 'is-full');
                const origin = ORIGINS.get(figure);
                if (origin && origin.isConnected) origin.after(figure);
            }
        }

        // Lists first, as they change how much text there is: short points
        // sit side by side in cells when every line can be full; the rest are
        // marked to sit beside a picture for now.
        const widths = new Map();
        for (const list of lists) list.classList.add('is-measure');
        for (const list of lists) widths.set(list, Math.max(...[...list.children].map(item => item.getBoundingClientRect().width)));
        for (const list of lists) list.classList.remove('is-measure');
        for (const list of lists) {
            const cell = widths.get(list);
            list.dataset.cell = String(Math.ceil(cell));
            const per = list.children.length >= 2 && !list.querySelector('li ul, li ol') && cell <= column * 0.45 ? cellsPerLine(list, column) : 0;
            if (per >= 2) {
                list.classList.add('is-cells');
                setCells(list, column, per);
            } else {
                list.classList.add('is-beside');
                delete list.dataset.cell;
            }
        }

        // Pictures, then lists in the room the pictures leave, again until
        // nothing changes; then the pictures once more for the lists' final
        // heights, and only changes to the lists that keep the pictures
        // ending with their text.
        const placeAll = () => {
            for (let round = 0; round < 40; round += 1) {
                const trouble = arrange(body, column, tall);
                if (!trouble) break;
                regroup(body, trouble, column, tall);
            }
        };
        let last = '';
        for (let pass = 0; pass < 4; pass += 1) {
            placeAll();
            settleLists(body, lists, column);
            const now = layoutSignature(body, lists);
            if (now === last) break;
            last = now;
        }
        placeAll();
        tidyLists(body, lists, column);
        capRows(body, column, tall);
    }

    function layoutSignature(body, lists) {
        const figures = [...body.querySelectorAll('.side-figure')].map(figure => `${figure.className}:${figure.style.width}:${figure.parentElement === body}`);
        const points = lists.map(list => `${list.className}:${list.style.getPropertyValue('--cell')}`);
        return figures.join('|') + '#' + points.join('|');
    }

    // After the last placing: a list in two columns beside a picture that now
    // ends before it goes back to wrapping under the picture, and short points
    // take the room as it now is. Both only ever make the text longer or keep
    // it as it is, so the pictures still end with their text.
    function tidyLists(body, lists, column) {
        const floats = [...body.querySelectorAll(':scope > .side-figure')].filter(figure => !isBreak(figure));
        for (const list of lists) {
            const box = list.getBoundingClientRect();
            const near = floats.filter(figure => {
                const r = figure.getBoundingClientRect();
                return r.top < box.bottom && r.bottom > box.top;
            });
            if (list.classList.contains('is-cols') && near.length) {
                const bottom = Math.max(...near.map(figure => figure.getBoundingClientRect().bottom));
                if (box.bottom > bottom + 2) list.classList.replace('is-cols', 'is-beside');
            }
            if (list.classList.contains('is-cells')) {
                let room = column;
                for (const figure of near) {
                    const r = figure.getBoundingClientRect();
                    const style = getComputedStyle(figure);
                    room = Math.min(room, column - r.width - parseFloat(style.marginLeft) - parseFloat(style.marginRight));
                }
                const per = cellsPerLine(list, room);
                const now = Math.round(list.getBoundingClientRect().height);
                setCells(list, room, per || 1);
                if (Math.round(list.getBoundingClientRect().height) < now) setCells(list, room, 1);
            }
        }
    }

    // Short points take the room beside any picture next to them, every line
    // full; beside a picture on the left their spacing goes on the other
    // side, so they line up with the text. Other lists run in two columns
    // when no picture is beside them, or when they sit wholly beside one;
    // a list that runs past the end of a picture beside it wraps under it.
    function settleLists(body, lists, column) {
        const floats = [...body.querySelectorAll(':scope > .side-figure')].filter(figure => !isBreak(figure));
        const overlapping = list => {
            const box = list.getBoundingClientRect();
            return floats.filter(figure => {
                const r = figure.getBoundingClientRect();
                return r.top < box.bottom && r.bottom > box.top;
            });
        };
        for (const list of lists) {
            if (!list.dataset.cell) continue;
            list.classList.remove('is-cells', 'is-flip', 'is-beside', 'is-cols');
            list.classList.add('is-cells');
            list.style.removeProperty('--cell');
            let room = column;
            for (const figure of overlapping(list)) {
                const r = figure.getBoundingClientRect();
                const style = getComputedStyle(figure);
                room = Math.min(room, column - r.width - parseFloat(style.marginLeft) - parseFloat(style.marginRight));
                if (figure.classList.contains('is-left')) list.classList.add('is-flip');
            }
            const per = cellsPerLine(list, room);
            if (per >= 2) {
                setCells(list, room, per);
            } else {
                list.classList.remove('is-cells', 'is-flip');
                list.classList.add('is-beside');
            }
        }
        for (const list of lists) {
            if (list.classList.contains('is-cells')) continue;
            list.classList.remove('is-cols');
            list.classList.add('is-beside');
            if (list.children.length < 2) continue;
            const near = overlapping(list);
            if (!near.length) {
                list.classList.replace('is-beside', 'is-cols');
                continue;
            }
            // Wholly beside a picture: two columns, narrowed to the room
            // beside it, as long as they still end beside it.
            const top = Math.min(...near.map(figure => figure.getBoundingClientRect().top));
            const bottom = Math.max(...near.map(figure => figure.getBoundingClientRect().bottom));
            const box = list.getBoundingClientRect();
            if (box.top < top - 2) continue;
            list.classList.replace('is-beside', 'is-cols');
            if (list.getBoundingClientRect().bottom > bottom + 2) list.classList.replace('is-cols', 'is-beside');
        }
    }

    let fitTimer = 0;
    function refitPictures() {
        clearTimeout(fitTimer);
        fitTimer = setTimeout(() => {
            const body = byId('detail-body');
            if (body && !byId('detail-view').hidden) fitPictures(body);
        }, 120);
    }
    window.addEventListener('resize', refitPictures);
    if (document.fonts) {
        if (document.fonts.ready) document.fonts.ready.then(refitPictures);
        document.fonts.addEventListener('loadingdone', refitPictures);
    }
    // The dyslexia-friendly font changes how much room the text takes.
    new MutationObserver(refitPictures).observe(document.documentElement, { attributes: true, attributeFilter: ['data-font'] });

    // ---------- Start ----------

    start('the display choices', setupPrefs);
    start('the header name', setupBrand);
    start('the menu', setupMenu);
    start('the skip link', setupSkipLink);
    start('the contact form', setupContactForm);
    start('the footer', setupFooter);
    start('the project list', setupProjects);
    start('the blog list', setupPosts);
    start('the section buttons', setupHeroTabs);   // after the blog list, which may add a button
    start('the sideways rows', setupRows);
    start('the skills', setupSkills);
    start('the internships track', setupInternships);   // before routing, so links into it can open it first
    start('page navigation', setupRouting);
    start('the section links in the header', setupSectionNav);
    setupLikes();
})();

'use strict';

const STORAGE_KEY = 'resumeSite.v1';

const TEMPLATES = {
  bullet: () => 'New bullet — describe what you did',
  achievement: () => 'New achievement',
  skill: () => 'Skill',
  job: () => ({ company: 'Company', role: 'Role', period: 'Jan 2026 – Present', bullets: ['What you did'], achievements: [] }),
  edu: () => ({ school: 'School / University', degree: 'Degree, faculty, program', year: '2026' }),
  skillGroup: () => ({ name: 'Group', items: ['Skill'] }),
  language: () => ({ name: 'Language', level: 'Level' }),
  contact: () => ({ label: 'Label', value: 'value' }),
};

let store = loadStore();
let editMode = false;
let saveTimer = null;

/* ---------- Store ---------- */

function shippedVariants() {
  return structuredClone(window.RESUME_VARIANTS);
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (Array.isArray(s.variants) && s.variants.length && s.variants[0].data) {
        if (!['en', 'ru'].includes(s.lang)) s.lang = 'en';
        return s;
      }
    }
  } catch (e) {
    console.warn('Stored resume data unreadable, falling back to defaults:', e);
  }
  return { variants: shippedVariants(), activeId: window.RESUME_VARIANTS[0].id, lang: 'en' };
}

function saveSoon() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveNow, 300);
}

function saveNow() {
  clearTimeout(saveTimer);
  saveTimer = null;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

function activeVariant() {
  let v = store.variants.find((v) => v.id === store.activeId);
  if (!v) { v = store.variants[0]; store.activeId = v.id; }
  return v;
}

function activeData() {
  return activeVariant().data[store.lang];
}

/* ---------- Path helpers ---------- */

function getByPath(obj, path) {
  return path.split('.').reduce((o, k) => o[k], obj);
}

function setByPath(obj, path, value) {
  const keys = path.split('.');
  const last = keys.pop();
  const parent = keys.length ? getByPath(obj, keys.join('.')) : obj;
  parent[last] = value;
}

function removeAtPath(obj, path) {
  const keys = path.split('.');
  const index = Number(keys.pop());
  const arr = getByPath(obj, keys.join('.'));
  if (Array.isArray(arr)) arr.splice(index, 1);
}

/* ---------- DOM helpers ---------- */

function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null) continue;
    if (k === 'class') el.className = v;
    else el.setAttribute(k, v);
  }
  for (const c of children) if (c != null) el.append(c);
  return el;
}

// Editable text leaf bound to a data path.
function ed(tag, cls, path, value) {
  const el = h(tag, { class: cls, 'data-path': path });
  el.textContent = value ?? '';
  if (editMode) el.contentEditable = 'true';
  return el;
}

// Edit-mode control button (null when not editing).
function ctl(label, action, path, opts = {}) {
  if (!editMode) return null;
  return h(
    'button',
    { class: 'ectl ' + (opts.cls || 'x'), 'data-action': action, 'data-path': path, 'data-template': opts.template, title: opts.title },
    label
  );
}

function deriveHref(value) {
  const v = String(value).trim();
  if (/^https?:\/\//i.test(v)) return v;
  if (v.includes('@') && !v.startsWith('@') && v.includes('.')) return 'mailto:' + v;
  if (/^@[\w]+$/.test(v)) return 'https://t.me/' + v.slice(1);
  if (/^[\w.-]+\.[a-z]{2,}([/?#]|$)/i.test(v)) return 'https://' + v;
  if (/^\+?[\d\s()-]{7,}$/.test(v)) return 'tel:' + v.replace(/[^\d+]/g, '');
  return null;
}

/* ---------- Rendering ---------- */

function render() {
  const d = activeData();
  document.documentElement.lang = store.lang;
  document.body.classList.toggle('editing', editMode);

  const root = document.getElementById('resume');
  root.replaceChildren(
    renderHeader(d),
    renderSummary(d),
    renderExperience(d),
    renderEducation(d),
    renderSkills(d),
    renderLanguages(d)
  );
  syncToolbar();
}

function renderHeader(d) {
  const b = d.basics;
  const contacts = h('div', { class: 'contacts' });
  b.contacts.forEach((c, i) => {
    const path = `basics.contacts.${i}.value`;
    const href = editMode ? null : deriveHref(c.value);
    const node = href
      ? h('a', { class: 'contact', href, title: c.label }, c.value)
      : ed('span', 'contact', path, c.value);
    contacts.append(h('span', { class: 'contact-wrap' }, node, ctl('×', 'remove', `basics.contacts.${i}`)));
  });
  const add = ctl('+ Contact', 'add', 'basics.contacts', { template: 'contact', cls: 'add' });
  if (add) contacts.append(add);

  return h(
    'header',
    { class: 'head' },
    ed('h1', 'name', 'basics.name', b.name),
    ed('div', 'title', 'basics.title', b.title),
    ed('div', 'loc', 'basics.location', b.location),
    contacts
  );
}

function renderSummary(d) {
  return h(
    'section',
    { class: 'sec' },
    ed('h2', 'sec-h', 'labels.summary', d.labels.summary),
    ed('p', 'summary', 'summary', d.summary)
  );
}

function renderExperience(d) {
  const sec = h('section', { class: 'sec' }, ed('h2', 'sec-h', 'labels.experience', d.labels.experience));

  d.experience.forEach((job, i) => {
    const jp = `experience.${i}`;

    const head = h(
      'div',
      { class: 'job-head' },
      h(
        'div',
        { class: 'job-lines' },
        h('div', {}, ed('span', 'role', `${jp}.role`, job.role)),
        h('div', {}, ed('span', 'company', `${jp}.company`, job.company))
      ),
      h(
        'div',
        { class: 'job-side' },
        ed('span', 'period', `${jp}.period`, job.period),
        ctl('× remove position', 'remove', jp, { cls: 'x-block' })
      )
    );

    const ul = h('ul', { class: 'bullets' });
    job.bullets.forEach((t, bi) =>
      ul.append(h('li', {}, ed('span', 'b', `${jp}.bullets.${bi}`, t), ctl('×', 'remove', `${jp}.bullets.${bi}`)))
    );

    const jobEl = h('div', { class: 'job' }, head, ul);
    const addBullet = ctl('+ Bullet', 'add', `${jp}.bullets`, { template: 'bullet', cls: 'add' });
    if (addBullet) jobEl.append(addBullet);

    if (job.achievements.length || editMode) {
      const aul = h('ul', { class: 'ach-list' });
      job.achievements.forEach((t, ai) =>
        aul.append(h('li', {}, ed('span', 'b', `${jp}.achievements.${ai}`, t), ctl('×', 'remove', `${jp}.achievements.${ai}`)))
      );
      const ach = h('div', { class: 'ach' }, h('div', { class: 'ach-h' }, d.labels.achievements), aul);
      const addAch = ctl('+ Achievement', 'add', `${jp}.achievements`, { template: 'achievement', cls: 'add' });
      if (addAch) ach.append(addAch);
      jobEl.append(ach);
    }

    sec.append(jobEl);
  });

  const addJob = ctl('+ Position', 'add', 'experience', { template: 'job', cls: 'add' });
  if (addJob) sec.append(addJob);
  return sec;
}

function renderEducation(d) {
  const sec = h('section', { class: 'sec' }, ed('h2', 'sec-h', 'labels.education', d.labels.education));
  d.education.forEach((e, i) => {
    const ep = `education.${i}`;
    sec.append(
      h(
        'div',
        { class: 'edu' },
        h(
          'div',
          {},
          h('div', {}, ed('span', 'degree', `${ep}.degree`, e.degree)),
          h('div', {}, ed('span', 'school', `${ep}.school`, e.school))
        ),
        h('div', {}, ed('span', 'year', `${ep}.year`, e.year), ctl('×', 'remove', ep))
      )
    );
  });
  const add = ctl('+ Education', 'add', 'education', { template: 'edu', cls: 'add' });
  if (add) sec.append(add);
  return sec;
}

function renderSkills(d) {
  const sec = h('section', { class: 'sec' }, ed('h2', 'sec-h', 'labels.skills', d.labels.skills));
  d.skillGroups.forEach((g, gi) => {
    const gp = `skillGroups.${gi}`;
    const items = h('span', { class: 'sk-items' });
    g.items.forEach((s, si) =>
      items.append(h('span', { class: 'chip' }, ed('span', 'chip-t', `${gp}.items.${si}`, s), ctl('×', 'remove', `${gp}.items.${si}`)))
    );
    const row = h('div', { class: 'sk-row' }, ed('span', 'sk-name', `${gp}.name`, g.name), items);
    const addSkill = ctl('+', 'add', `${gp}.items`, { template: 'skill', cls: 'add', title: 'Add skill' });
    if (addSkill) row.append(' ', addSkill, ' ', ctl('× group', 'remove', gp, { cls: 'x-block' }));
    sec.append(row);
  });
  const addGroup = ctl('+ Group', 'add', 'skillGroups', { template: 'skillGroup', cls: 'add' });
  if (addGroup) sec.append(addGroup);
  return sec;
}

function renderLanguages(d) {
  const sec = h('section', { class: 'sec' }, ed('h2', 'sec-h', 'labels.languages', d.labels.languages));
  d.languages.forEach((l, i) => {
    const lp = `languages.${i}`;
    sec.append(
      h(
        'div',
        { class: 'lang-row' },
        ed('span', 'lang-name', `${lp}.name`, l.name),
        ' — ',
        ed('span', 'lang-level', `${lp}.level`, l.level),
        ctl('×', 'remove', lp)
      )
    );
  });
  const add = ctl('+ Language', 'add', 'languages', { template: 'language', cls: 'add' });
  if (add) sec.append(add);
  return sec;
}

/* ---------- Toolbar ---------- */

function syncToolbar() {
  document.getElementById('btn-lang-en').classList.toggle('on', store.lang === 'en');
  document.getElementById('btn-lang-ru').classList.toggle('on', store.lang === 'ru');

  const sel = document.getElementById('variant-select');
  sel.replaceChildren(...store.variants.map((v) => {
    const o = h('option', { value: v.id }, v.name);
    if (v.id === store.activeId) o.selected = true;
    return o;
  }));

  const editBtn = document.getElementById('btn-edit');
  editBtn.textContent = editMode ? '✓ Done' : '✎ Edit';
  editBtn.classList.toggle('primary', editMode);
}

function slug(s) {
  return String(s).replace(/[^\p{L}\p{N}]+/gu, '_').replace(/^_+|_+$/g, '');
}

function download(filename, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: type || 'application/octet-stream' }));
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

function downloadPdf() {
  if (editMode) { editMode = false; render(); }
  const old = document.title;
  document.title = `${slug(activeData().basics.name)}_${slug(activeVariant().name)}${store.lang === 'ru' ? '_RU' : ''}`;
  const restore = () => { document.title = old; window.removeEventListener('afterprint', restore); };
  window.addEventListener('afterprint', restore);
  window.print();
}

/* ---------- Events ---------- */

function init() {
  const root = document.getElementById('resume');

  root.addEventListener('input', (e) => {
    const t = e.target.closest('[data-path]');
    if (!t || t.dataset.action) return;
    setByPath(activeData(), t.dataset.path, t.innerText);
    saveSoon();
  });

  root.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-action]');
    if (!b) return;
    const { action, path, template } = b.dataset;
    if (action === 'remove') {
      removeAtPath(activeData(), path);
    } else if (action === 'add') {
      getByPath(activeData(), path).push(TEMPLATES[template]());
    }
    saveNow();
    render();
  });

  document.getElementById('btn-lang-en').addEventListener('click', () => { store.lang = 'en'; saveNow(); render(); });
  document.getElementById('btn-lang-ru').addEventListener('click', () => { store.lang = 'ru'; saveNow(); render(); });

  document.getElementById('variant-select').addEventListener('change', (e) => {
    store.activeId = e.target.value;
    saveNow();
    render();
  });

  document.getElementById('btn-dup').addEventListener('click', () => {
    const cur = activeVariant();
    const name = prompt('Name for the new variant:', cur.name + ' (copy)');
    if (!name) return;
    const copy = { id: 'v' + Date.now(), name, data: structuredClone(cur.data) };
    store.variants.push(copy);
    store.activeId = copy.id;
    saveNow();
    render();
  });

  document.getElementById('btn-del').addEventListener('click', () => {
    if (store.variants.length <= 1) { alert('Cannot delete the last variant.'); return; }
    const cur = activeVariant();
    if (!confirm(`Delete variant "${cur.name}"?`)) return;
    store.variants = store.variants.filter((v) => v.id !== cur.id);
    store.activeId = store.variants[0].id;
    saveNow();
    render();
  });

  document.getElementById('btn-reset').addEventListener('click', () => {
    const cur = activeVariant();
    const shipped = window.RESUME_VARIANTS.find((v) => v.id === cur.id);
    if (!shipped) { alert('This variant has no shipped default to reset to.'); return; }
    if (!confirm(`Reset "${cur.name}" to the shipped default? Your edits to this variant will be lost.`)) return;
    cur.data = structuredClone(shipped.data);
    cur.name = shipped.name;
    saveNow();
    render();
  });

  document.getElementById('btn-edit').addEventListener('click', () => {
    editMode = !editMode;
    render();
  });

  document.getElementById('btn-pdf').addEventListener('click', downloadPdf);

  document.getElementById('btn-export').addEventListener('click', () => {
    download('resume-data.json', JSON.stringify(store, null, 2), 'application/json');
  });

  const fileInput = document.getElementById('file-import');
  document.getElementById('btn-import').addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', async () => {
    const f = fileInput.files[0];
    if (!f) return;
    try {
      const parsed = JSON.parse(await f.text());
      const variants = Array.isArray(parsed) ? parsed : parsed.variants;
      if (!Array.isArray(variants) || !variants.length || !variants[0]?.data?.en) {
        throw new Error('unrecognized format');
      }
      store.variants = variants;
      store.activeId = variants[0].id;
      saveNow();
      render();
    } catch (err) {
      alert('Import failed: ' + err.message);
    } finally {
      fileInput.value = '';
    }
  });

  document.getElementById('btn-datajs').addEventListener('click', () => {
    const text =
      '// Generated by the resume editor — replace data.js in the repo with this file\n' +
      '// and push to update the published site.\n' +
      'window.RESUME_VARIANTS = ' + JSON.stringify(store.variants, null, 2) + ';\n';
    download('data.js', text, 'text/javascript');
  });

  // Flush only pending text edits: an idle tab must not clobber
  // newer localStorage state written by another tab.
  window.addEventListener('beforeunload', () => {
    if (saveTimer) saveNow();
  });

  render();
}

init();

/* Raid roster: drag specs into groups, see buff coverage, save by link.

   Saving: the roster lives in the page URL (?r=raid&s=size&c=specs&n=names),
   so a copied link IS the save, and anyone opening it sees the same roster.
   Named saves are also kept in this browser (localStorage). There are no
   accounts. To add accounts later, see "Accounts" in the Prae project
   notes: a small API would store the same query string per user, so this
   page only needs a load/save call beside the existing link code. */

(function () {
  'use strict';

  var ALPHA = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  var MAX = 40;
  var STORE = 'prae-rost-saved';
  var ROLE = { tank: 'T', heal: 'H', melee: 'M', ranged: 'R' };
  var ROLE_NAME = { tank: 'Tank', heal: 'Healer', melee: 'Melee', ranged: 'Ranged' };

  var specByKey = {}, specIndex = {}, clsByKey = {};
  ROST.SPECS.forEach(function (s, i) { specByKey[s.key] = s; specIndex[s.key] = i; });
  ROST.CLASSES.forEach(function (c) { clsByKey[c.key] = c; });

  var state = { size: 10, raid: 'bd', slots: [] };
  var picked = -1;   // slot chosen by tap, waiting for a second tap to swap
  var dragFrom = -1; // slot being dragged
  for (var i = 0; i < MAX; i++) state.slots.push({ spec: '', name: '' });

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function icon(name, alt) {
    var img = el('img', 'ico');
    img.src = 'icons/' + name + '.png';
    img.alt = alt || '';
    img.draggable = false;
    return img;
  }
  function link(text, href, cls) {
    var a = el('a', cls, text);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  }
  // Role marks on roster slots (5 Dec 2026): drawn here, not the game's art.
  // A shield for tanks, a cross for healers, a sword for damage (melee and
  // ranged alike); the slot's tooltip still names the exact role.
  var ROLE_PATHS = {
    tank: ['M8 1L14 3V8C14 11.5 11.3 14 8 15C4.7 14 2 11.5 2 8V3Z'],
    heal: ['M6 2H10V6H14V10H10V14H6V10H2V6H6Z'],
    dps:  ['M7 2.5L8 0.5L9 2.5V10H7Z', 'M4 10H12V11.5H4Z', 'M7.25 11.5H8.75V14H7.25Z', 'M6.25 14H9.75V15.5H6.25Z']
  };
  function roleIcon(role) {
    var kind = role === 'tank' || role === 'heal' ? role : 'dps';
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('class', 'slot-role role-' + kind);
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', kind === 'dps' ? 'Damage' : ROLE_NAME[role]);
    ROLE_PATHS[kind].forEach(function (dd) {
      var path = document.createElementNS(ns, 'path');
      path.setAttribute('d', dd);
      path.setAttribute('fill', 'currentColor');
      svg.appendChild(path);
    });
    return svg;
  }
  function specLabel(spec) { return spec.name + ' ' + clsByKey[spec.cls].name; }

  /* ---- URL <-> state ---- */

  function encode() {
    var c = '', names = [], lastName = -1;
    for (var i = 0; i < state.size; i++) {
      var s = state.slots[i];
      c += s.spec ? ALPHA.charAt(specIndex[s.spec]) : '-';
      names.push(s.name || '');
      if (s.name) lastName = i;
    }
    c = c.replace(/-+$/, '');
    var q = '?r=' + state.raid + '&s=' + state.size;
    if (c) q += '&c=' + c;
    if (lastName >= 0) q += '&n=' + names.slice(0, lastName + 1).map(encodeURIComponent).join('~');
    return q;
  }

  function decode(search) {
    var p = new URLSearchParams(search);
    var size = parseInt(p.get('s'), 10);
    var raid = p.get('r');
    if ([10, 20, 40].indexOf(size) < 0) size = 10;
    state.size = size;
    state.raid = ROST.RAIDS.some(function (r) { return r.key === raid; }) ? raid : raidForSize(size);
    var c = p.get('c') || '';
    var n = (p.get('n') || '').split('~');
    for (var i = 0; i < MAX; i++) {
      // Past the end of the code charAt gives '', and indexOf('') is 0 --
      // which was Arms Warrior in every empty slot. Empty stays empty.
      var ch = c.charAt(i);
      var k = ch ? ALPHA.indexOf(ch) : -1;
      var spec = k >= 0 && ROST.SPECS[k] ? ROST.SPECS[k].key : '';
      var name = '';
      try { name = n[i] ? decodeURIComponent(n[i]).slice(0, 24) : ''; } catch (e) { name = ''; }
      state.slots[i] = { spec: spec, name: spec ? formalName(name, false) : '' };
    }
  }

  function raidForSize(size) {
    for (var i = 0; i < ROST.RAIDS.length; i++) if (ROST.RAIDS[i].size === size) return ROST.RAIDS[i].key;
    return '';
  }

  function commit() {
    try { history.replaceState(null, '', encode()); } catch (e) { /* file:// in some browsers */ }
    render();
  }

  /* ---- Raids: the tabs are also the 10 / 20 / 40 toggle ---- */

  function renderRaids() {
    var box = $('raids');
    box.textContent = '';
    ROST.RAIDS.forEach(function (r) {
      var b = el('button', 'raid' + (r.key === state.raid ? ' is-on' : ''));
      b.type = 'button';
      b.setAttribute('aria-pressed', r.key === state.raid ? 'true' : 'false');
      b.appendChild(icon(r.icon, ''));
      b.appendChild(el('span', 'raid-name', r.name));
      // No size number on the tab (5 Dec 2026, at the user's word); the size is
      // in the title and in the role totals.
      b.title = r.name + ', ' + r.size + ' players';
      b.addEventListener('click', function () {
        state.raid = r.key;
        state.size = r.size;
        picked = -1;
        commit();
      });
      box.appendChild(b);
    });

    var r = ROST.RAIDS.filter(function (x) { return x.key === state.raid; })[0];
    var line = $('raid-line');
    line.textContent = '';
    if (!r) return;
    var info = el('span', 'raid-info', r.bosses.length + (r.bosses.length === 1 ? ' boss' : ' bosses') + ' · ' + r.where.replace(/\..*$/, ''));
    line.appendChild(info);
    line.appendChild(link('Wowhead', ROST.wowhead(r.name), 'wh'));
    // The boss list sits in the tooltip, out of the way.
    info.title = r.bosses.join('\n') + '\n\n' + r.where + ' ' + r.gate;
  }

  /* ---- Spec strip ---- */

  var SORT_KEY = 'prae-rost-sort';
  var sortBy = 'class';
  try { if (localStorage.getItem(SORT_KEY) === 'role') sortBy = 'role'; } catch (e) { /* default */ }

  // Columns for the strip: one per class, or one per role (specs keep
  // their class colour either way; nothing is hidden).
  function paletteColumns() {
    if (sortBy === 'role') {
      return ['tank', 'melee', 'ranged', 'heal'].map(function (r) {
        return { label: ROLE_NAME[r], color: '', specs: ROST.SPECS.filter(function (s) { return s.role === r; }) };
      });
    }
    return ROST.CLASSES.map(function (c) {
      return { label: c.name, color: c.color, specs: ROST.SPECS.filter(function (s) { return s.cls === c.key; }) };
    });
  }

  // Clicking "Specs" switches the sort (5 Dec 2026, at the user's word);
  // the sort's name shows only on hover.
  var SORT_NAME = { 'class': 'Class', role: 'Role' };
  function renderSort() {
    var next = sortBy === 'role' ? 'class' : 'role';
    $('spec-mode').textContent = '// ' + SORT_NAME[sortBy];
    $('spec-sort').title = 'Click for ' + SORT_NAME[next];
    $('spec-sort').setAttribute('aria-label', 'Specialization, sorted by ' + SORT_NAME[sortBy] + '. Click for ' + SORT_NAME[next] + '.');
  }

  function renderPalette() {
    var box = $('palette');
    box.textContent = '';
    box.setAttribute('data-sort', sortBy);
    renderSort();
    paletteColumns().forEach(function (colDef) {
      var col = el('div', 'spec-class');
      if (colDef.color) col.style.setProperty('--cls', colDef.color);
      var row = el('div', 'spec-icons');
      col.appendChild(row);
      colDef.specs.forEach(function (s) {
        var b = el('button', 'spec');
        b.setAttribute('data-key', s.key);
        b.style.setProperty('--cls', clsByKey[s.cls].color);
        b.type = 'button';
        b.title = specLabel(s) + ' · ' + ROLE_NAME[s.role];
        b.setAttribute('aria-label', specLabel(s) + ', ' + ROLE_NAME[s.role]);
        b.draggable = true;
        // Icon, then a name beside it: the spec under a class, spec and class
        // under a role (two specs of one class can share a role).
        var ic = el('span', 'spec-ic');
        ic.appendChild(icon(s.icon, ''));
        ic.appendChild(el('span', 'spec-role role-' + s.role, ROLE[s.role]));
        b.appendChild(ic);
        // Name, and the missing-buff dots under it.
        var txt = el('span', 'spec-text');
        txt.appendChild(el('span', 'spec-name', s.name /* spec name only in both sorts (user, 5 Dec); the class colour and the hover title name the class */));
        var dots = el('span', 'spec-dots');
        dots.setAttribute('data-spec', s.key);
        txt.appendChild(dots);
        b.appendChild(txt);
        b.addEventListener('dragstart', function (e) {
          e.dataTransfer.setData('text/plain', 'spec:' + s.key);
          e.dataTransfer.effectAllowed = 'copy';
        });
        b.addEventListener('click', function () { addSpec(s.key); });
        row.appendChild(b);
      });
      col.appendChild(el('span', 'spec-cls', colDef.label));
      box.appendChild(col);
    });
    renderDots();
  }

  /* A dot on each spec, in its class colour, for every category (ROST.CATS)
     it would add that the roster is missing (5 Dec 2026). */
  var exByKey = {};
  (ROST.EXCLUSIVE || []).forEach(function (g) { exByKey[g.key] = g; });
  function specGives(spec) {
    return (ROST.CLASS_GIVES[spec.cls] || []).concat(spec.gives || []);
  }
  // Whether adding this spec moves a buff on: it gives it, or for a
  // one-per-caster buff (a third Blessing) it is one more of that class.
  function fills(spec, b) {
    if (b.nth) return spec.cls === b.cls;
    return specGives(spec).indexOf(b.key) >= 0;
  }
  function renderDots() {
    var missing = ROST.BUFFS.filter(function (b) { return coverage(b).status !== 'ok'; });
    Array.prototype.forEach.call(document.querySelectorAll('.spec-dots'), function (box) {
      var spec = specByKey[box.getAttribute('data-spec')];
      box.textContent = '';
      if (!spec) return;
      var byCat = {}, order = [];
      missing.forEach(function (b) {
        if (!fills(spec, b)) return;
        if (!byCat[b.cat]) { byCat[b.cat] = []; order.push(b.cat); }
        byCat[b.cat].push(b.stat + ' (' + b.q + ')');
      });
      order.forEach(function (cat) {
        var d = el('span', 'dot');
        d.style.background = clsByKey[spec.cls].color; // class colour (5 Dec 2026, at the user's word)
        d.title = cat + ': ' + byCat[cat].join(', ');
        box.appendChild(d);
      });
    });
  }
  function wirePalette() {
    var box = $('palette');
    $('spec-sort').addEventListener('click', function () {
      sortBy = sortBy === 'role' ? 'class' : 'role';
      try { localStorage.setItem(SORT_KEY, sortBy); } catch (e) { /* per-device only */ }
      renderPalette();
    });

    // Dropping a roster slot back on the strip removes it.
    box.addEventListener('dragover', function (e) {
      if (dragFrom >= 0) { e.preventDefault(); box.classList.add('is-drop'); }
    });
    box.addEventListener('dragleave', function () { box.classList.remove('is-drop'); });
    box.addEventListener('drop', function (e) {
      box.classList.remove('is-drop');
      var d = e.dataTransfer.getData('text/plain');
      if (d.indexOf('slot:') === 0) {
        e.preventDefault();
        state.slots[parseInt(d.slice(5), 10)] = { spec: '', name: '' };
        commit();
      }
    });
  }

  function addSpec(key) {
    for (var i = 0; i < state.size; i++) {
      if (!state.slots[i].spec) {
        state.slots[i] = { spec: key, name: '' };
        commit();
        return;
      }
    }
    toast('The roster is full.');
  }

  /* ---- Groups ---- */

  function renderGroups() {
    var box = $('groups');
    box.textContent = '';
    box.setAttribute('data-size', state.size);
    // Groups run down the page, two to a block of ten players; blocks sit
    // side by side, two at most, each pair of blocks a row under a rule.
    var block = null;
    for (var g = 0; g < state.size / 5; g++) {
      if (g % 2 === 0) {
        block = el('div', 'group-block');
        box.appendChild(block);
      }
      var grp = el('div', 'group');
      grp.appendChild(el('div', 'group-head', 'Group ' + (g + 1)));
      for (var j = 0; j < 5; j++) grp.appendChild(slotEl(g * 5 + j));
      block.appendChild(grp);
    }
  }

  function slotEl(i) {
    var s = state.slots[i];
    var spec = specByKey[s.spec];
    var d = el('div', 'slot' + (spec ? ' is-full' : '') + (picked === i ? ' is-picked' : ''));

    if (spec) {
      d.style.setProperty('--cls', clsByKey[spec.cls].color);
      d.draggable = true;
      d.title = specLabel(spec) + ' · ' + ROLE_NAME[spec.role];
      var ic = icon(spec.icon, specLabel(spec));
      ic.addEventListener('click', function () { pick(i); });
      d.appendChild(ic);
      var inp = el('input', 'slot-name');
      inp.type = 'text';
      inp.maxLength = 24;
      inp.placeholder = clsByKey[spec.cls].name; // class only (5 Dec 2026); the spec is on the icon
      inp.title = specLabel(spec);
      inp.value = s.name;
      inp.setAttribute('aria-label', 'Player name, ' + specLabel(spec));
      // Names are formal as they are typed (5 Dec 2026, at the user's word):
      // at most two words, one space, each word one capital then lower case.
      inp.addEventListener('input', function () {
        var before = inp.value, at = inp.selectionStart;
        var after = formalName(before, true);
        if (after === before) return;
        inp.value = after;
        var pos = Math.max(0, Math.min(after.length, at - (before.length - after.length)));
        inp.setSelectionRange(pos, pos);
      });
      inp.addEventListener('change', function () {
        state.slots[i].name = formalName(inp.value, false);
        commit();
      });
      d.appendChild(inp);
      d.appendChild(roleIcon(spec.role));
      var x = el('button', 'slot-x', '×');
      x.type = 'button';
      x.title = 'Remove';
      x.setAttribute('aria-label', 'Remove ' + specLabel(spec));
      x.addEventListener('click', function () {
        state.slots[i] = { spec: '', name: '' };
        if (picked === i) picked = -1;
        commit();
      });
      d.appendChild(x);

      d.addEventListener('dragstart', function (e) {
        if (e.target !== d) return;
        dragFrom = i;
        e.dataTransfer.setData('text/plain', 'slot:' + i);
        e.dataTransfer.effectAllowed = 'move';
      });
      d.addEventListener('dragend', function () { dragFrom = -1; });
    } else {
      d.addEventListener('click', function () { if (picked >= 0) pick(i); });
    }

    d.addEventListener('dragover', function (e) { e.preventDefault(); d.classList.add('is-over'); });
    d.addEventListener('dragleave', function () { d.classList.remove('is-over'); });
    d.addEventListener('drop', function (e) {
      e.preventDefault();
      d.classList.remove('is-over');
      var data = e.dataTransfer.getData('text/plain');
      if (data.indexOf('spec:') === 0) {
        var key = data.slice(5);
        if (specByKey[key]) { state.slots[i] = { spec: key, name: '' }; commit(); }
      } else if (data.indexOf('slot:') === 0) {
        swap(parseInt(data.slice(5), 10), i);
      }
    });
    return d;
  }

  function pick(i) {
    if (picked < 0) { picked = i; render(); return; }
    var from = picked;
    picked = -1;
    if (from === i) { render(); return; }
    swap(from, i);
  }

  function swap(a, b) {
    if (a === b || isNaN(a)) return;
    var t = state.slots[a];
    state.slots[a] = state.slots[b];
    state.slots[b] = t;
    commit();
  }

  /* ---- Coverage ---- */

  function gives(slot) {
    var spec = specByKey[slot.spec];
    return (ROST.CLASS_GIVES[spec.cls] || []).concat(spec.gives || []);
  }

  // "sAM   dar x" -> "Sam Dar". live: keep one trailing space so a second
  // word can be started; otherwise trimmed.
  function formalName(v, live) {
    v = String(v || '').replace(/~/g, '').replace(/\s+/g, ' ').replace(/^ /, '');
    var words = v.split(' ');
    var trail = live && words.length === 2 && words[1] === '';
    words = words.filter(function (w) { return w; }).slice(0, 2).map(function (w) {
      return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
    });
    return words.join(' ') + (trail ? ' ' : '');
  }
  function who(i) {
    var s = state.slots[i];
    return s.name || specLabel(specByKey[s.spec]);
  }

  // "Arms Warrior, Arms Warrior, Tankard" -> "Arms Warrior ×2, Tankard"
  function tally(names) {
    var order = [], n = {};
    names.forEach(function (x) { if (!n[x]) { n[x] = 0; order.push(x); } n[x]++; });
    return order.map(function (x) { return n[x] > 1 ? x + ' ×' + n[x] : x; }).join(', ');
  }

  function coverage(b) {
    var filled = [];
    for (var i = 0; i < state.size; i++) if (state.slots[i].spec) filled.push(i);
    var has = filled.filter(function (i) { return gives(state.slots[i]).indexOf(b.key) >= 0; });

    if (b.nth) {
      var ofCls = filled.filter(function (i) { return specByKey[state.slots[i].spec].cls === b.cls; });
      if (ofCls.length >= b.nth) return { status: 'ok', note: who(ofCls[b.nth - 1]) };
      return { status: 'no', note: 'Needs ' + b.nth + ' ' + clsByKey[b.cls].name + 's (' + ofCls.length + ' now)' };
    }

    if (b.group) {
      var groups = 0, covered = 0, names = [];
      for (var g = 0; g < state.size / 5; g++) {
        var members = filled.filter(function (i) { return Math.floor(i / 5) === g; });
        if (!members.length) continue;
        groups++;
        var giver = members.filter(function (i) { return has.indexOf(i) >= 0; });
        if (giver.length) { covered++; names.push('G' + (g + 1) + ': ' + who(giver[0])); }
      }
      if (!groups) return { status: 'no', note: '' };
      return {
        status: covered === groups ? 'ok' : covered ? 'part' : 'no',
        count: covered + '/' + groups,
        note: names.join(', ')
      };
    }

    return has.length
      ? { status: 'ok', note: tally(has.map(who)) }
      : { status: 'no', note: '' };
  }

  // Hovering an ability lights up the specs that cast it in the list on the
  // left, the rest dimmed (5 Dec 2026, at the user's word). name null = every
  // spec that gives the buff. When no spec's ability matches the name exactly
  // (a "Fire, Frost and Nature Resistance Totems" line), every giver lights.
  // The spec keys that cast one ability of a buff: its caster (a class or a
  // spec key) among the buff's givers; with no caster given, every giver.
  function specsFor(b, x) {
    var givers = ROST.SPECS.filter(function (s) { return fills(s, b); });
    if (x && x.who) {
      var own = givers.filter(function (s) { return s.cls === x.who || s.key === x.who; });
      if (own.length) givers = own;
    }
    return givers.map(function (s) { return s.key; });
  }
  // "Warlock" when every spec of a class casts it, else the specs by name.
  function whoLabel(x, keys) {
    if (x.who && clsByKey[x.who]) return clsByKey[x.who].name;
    var byCls = {}, order = [];
    keys.forEach(function (k) {
      var s = specByKey[k];
      if (!byCls[s.cls]) { byCls[s.cls] = []; order.push(s.cls); }
      byCls[s.cls].push(s);
    });
    return order.map(function (c) {
      var all = ROST.SPECS.filter(function (s) { return s.cls === c; }).length;
      return byCls[c].length === all ? clsByKey[c].name : byCls[c].map(specLabel).join(', ');
    }).join(', ');
  }
  function rosterSpecs() {
    var has = {};
    for (var i = 0; i < state.size; i++) if (state.slots[i].spec) has[state.slots[i].spec] = true;
    return has;
  }  function lightSpecs(keys) {
    var box = $('palette');
    box.classList.toggle('is-lighting', keys.length > 0);
    Array.prototype.forEach.call(box.querySelectorAll('.spec'), function (el2) {
      el2.classList.toggle('is-lit', keys.indexOf(el2.getAttribute('data-key')) >= 0);
    });
  }
  function lightOn(node, keys) {
    node.addEventListener('mouseenter', function () { lightSpecs(keys); });
    node.addEventListener('focus', function () { lightSpecs(keys); });
    node.addEventListener('mouseleave', function () { lightSpecs([]); });
    node.addEventListener('blur', function () { lightSpecs([]); });
  }
  // Hovering a spec in the left list (not a roster slot) lights every coverage
  // ability that spec gives (5 Dec 2026, at the user's word): the reverse
  // of hovering an ability, which lights its specs.
  var covUnits = [];
  function lightCoverage(key) {
    var rows = [];
    covUnits.forEach(function (u) {
      var on = !!key && u.keys.indexOf(key) >= 0;
      u.nodes.forEach(function (n) { n.classList.toggle('is-hot', on); });
      if (on && rows.indexOf(u.row) < 0) rows.push(u.row);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.cov.is-hot'), function (r) {
      if (rows.indexOf(r) < 0) r.classList.remove('is-hot');
    });
    rows.forEach(function (r) { r.classList.add('is-hot'); });
  }
  function wireSpecHover(box, sel, attr) {
    var cur = null;
    box.addEventListener('mouseover', function (e) {
      var t = e.target.closest ? e.target.closest(sel) : null;
      var k = t ? t.getAttribute(attr) : null;
      if (k !== cur) { cur = k; lightCoverage(k); }
    });
    box.addEventListener('mouseleave', function () { cur = null; lightCoverage(null); });
  }

  // One ability = its name + its icon(s): hover either, both light up.
  function unitOn(node, u) {
    function set(on) {
      u.nodes.forEach(function (n) { n.classList.toggle('is-hot', on); });
      var row = node.closest('.cov');
      if (row) row.classList.toggle('is-hot', on);
      lightSpecs(on ? u.keys : []);
    }
    node.addEventListener('mouseenter', function () { set(true); });
    node.addEventListener('focus', function () { set(true); });
    node.addEventListener('mouseleave', function () { set(false); });
    node.addEventListener('blur', function () { set(false); });
    // Opening Wowhead leaves the link focused (and lit) behind the new tab:
    // let go of it once the click has gone through.
    node.addEventListener('click', function () {
      setTimeout(function () { node.blur(); set(false); }, 0);
    });
  }

  // Name shown beside the stat (user, 5 Dec): drop the family words that
  // repeat across a row. Links and hover text keep the full name.
  function shortName(n) {
    return n.replace(/^Power Word: /, '').replace(/^Demoralizing /, '').replace(/^Judgement of /, '').replace(/^Curse of (the )?/, '').replace(/^Hunter's Mark$/, 'Mark').replace(/^Improved /, '').replace(/^(Sunder|Expose) Armor$/, '$1').replace(/^Blessing of /i, '')
      .replace(/^\S+ of the /i, '').replace(/ Aura$/, '').replace(/ Totem$/, '').replace(/ Resistance$/, '');
  }

  // A buff's abilities: [{n, id}], from b.spells or its one spell (q / id).
  function spellsOf(b) {
    if (b.spells) return b.spells.map(function (x) { return { n: x[0], id: x[1], icon: x[2], who: x[3] }; });
    return [{ n: b.q, id: b.id, icon: b.icon, who: null }];
  }  // Hover text (5 Dec 2026, at the user's word). Covered: the ability that
  // gives it and who in the roster casts it. Missing: each ability that
  // would, with the class or spec that has it, and progress (1/2) when part
  // is there already.
  // b.by lists "Ability (Who), Ability (Who)"; a part with no "(Who)" names
  // only who, so the ability is the buff's spell (b.q).
  function byParts(b) {
    return b.by.split(/\),\s*/).map(function (p, i, all) {
      if (i < all.length - 1) p += ')';
      var m = /^(.*)\s\(([^)]*)\)$/.exec(p);
      return m ? { ab: m[1], who: m[2] } : { ab: null, who: p };
    });
  }
  function abilityOf(b, spec) {
    var cls = clsByKey[spec.cls].name, parts = byParts(b);
    for (var i = 0; i < parts.length; i++) {
      var w = parts[i].who;
      if (parts[i].ab && (w.indexOf(cls) >= 0 || w.indexOf(spec.name) >= 0 ||
          (w.indexOf('Feral') >= 0 && spec.cls === 'druid'))) return parts[i].ab;
    }
    return b.q;
  }
  // "Ability (a, b)" lines from [{ab, who}], abilities in first-seen order.
  function abLines(list) {
    var order = [], by = {};
    list.forEach(function (x) {
      if (!by[x.ab]) { by[x.ab] = []; order.push(x.ab); }
      if (by[x.ab].indexOf(x.who) < 0) by[x.ab].push(x.who);
    });
    return order.map(function (ab) { return ab + ' (' + by[ab].join(', ') + ')'; });
  }
  function covTip(b, r) {
    var filled = [], i;
    for (i = 0; i < state.size; i++) if (state.slots[i].spec) filled.push(i);
    var givers = filled.filter(function (k) { return fills(specByKey[state.slots[k].spec], b); });

    if (r.status === 'ok') {
      if (b.nth) {
        var k = givers[b.nth - 1];
        return abLines([{ ab: abilityOf(b, specByKey[state.slots[k].spec]), who: who(k) }]).join('\n');
      }
      var seen = {}, list = [];
      givers.forEach(function (k) {
        var nm = who(k);
        seen[nm] = (seen[nm] || 0) + 1;
        list.push({ ab: abilityOf(b, specByKey[state.slots[k].spec]), who: nm });
      });
      // collapse repeats: "Fury Warrior ×2"
      list = list.filter(function (x, n) { return list.findIndex(function (y) { return y.ab === x.ab && y.who === x.who; }) === n; })
        .map(function (x) { return { ab: x.ab, who: seen[x.who] > 1 ? x.who + ' \u00d7' + seen[x.who] : x.who }; });
      return abLines(list).join('\n');
    }

    // Missing or partial: every class (or spec) that could give it.
    var opts = [];
    ROST.CLASSES.forEach(function (c) {
      var all = ROST.SPECS.filter(function (s) { return s.cls === c.key; });
      var give = all.filter(function (s) { return fills(s, b); });
      if (!give.length) return;
      if (give.length === all.length) opts.push({ ab: abilityOf(b, give[0]), who: c.name });
      else give.forEach(function (s) { opts.push({ ab: abilityOf(b, s), who: specLabel(s) }); });
    });
    var lines = abLines(opts);
    if (b.nth) {
      var have = filled.filter(function (k) { return specByKey[state.slots[k].spec].cls === b.cls; }).length;
      lines.push(Math.min(have, b.nth) + '/' + b.nth + ' ' + clsByKey[b.cls].name + 's');
    } else if (b.group && r.count) {
      lines.push(r.count + ' groups');
    }
    return lines.join('\n');
  }
  // Every load starts with Debuffs and Utility folded, the buffs open (5 Dec
  // 2026, at the user's word: "they should begin collapsed" on refresh).
  // Folding works while on the page and is not kept between loads; the old
  // saved key is cleared.
  var covFolded = { debuff: true, utility: true };
  try { localStorage.removeItem('prae-rost-folded'); } catch (e) { /* nothing saved */ }

  // Views (5 Dec 2026, at the user's word). 'short' (Covered): once a buff is
  // up, missing buffs with the same category and stat (they do the same
  // thing) are hidden. 'missing' shows only what is not fully covered.
  // 'all' shows every row.
  var COV_KEY = 'prae-rost-cov';
  var covShow = 'short';
  try { var cs = localStorage.getItem(COV_KEY); if (cs === 'all' || cs === 'missing') covShow = cs; } catch (e) { /* default */ }

  // Clicking "Coverage" cycles the views (5 Dec 2026, at the user's word);
  // the view's name shows only on hover.
  var COV_ORDER = ['short', 'missing', 'all'];
  var COV_NAME = { short: 'Covered', missing: 'Missing', all: 'All' };

  function renderCovToggle() {
    var next = COV_ORDER[(COV_ORDER.indexOf(covShow) + 1) % COV_ORDER.length];
    $('cov-mode').textContent = '// ' + COV_NAME[covShow];
    $('cov-show').title = 'Click for ' + COV_NAME[next];
    $('cov-show').setAttribute('aria-label', 'Coverage, showing ' + COV_NAME[covShow] + '. Click for ' + COV_NAME[next] + '.');
  }

  function wireCovToggle() {
    // Collapse / expand every section (5 Dec 2026, at the user's word: the
    // artifacts' stacked arrow pair).
    function foldAll(shut) {
      covFolded = {};
      if (shut) ROST.SCOPES.forEach(function (sc) { covFolded[sc.key] = true; });
      renderCoverage();
    }
    $('cov-fold').addEventListener('click', function () { foldAll(true); });
    $('cov-open').addEventListener('click', function () { foldAll(false); });
    $('cov-show').addEventListener('click', function () {
      covShow = COV_ORDER[(COV_ORDER.indexOf(covShow) + 1) % COV_ORDER.length];
      try { localStorage.setItem(COV_KEY, covShow); } catch (e) { /* per-device only */ }
      renderCovToggle();
      renderCoverage();
    });
    renderCovToggle();
  }
  function renderCoverage() {
    covUnits = [];
    var box = $('coverage');
    box.textContent = '';
    var totalOk = 0, total = 0;
    ROST.SCOPES.forEach(function (sc) {
      // Each section folds (5 Dec 2026, at the user's word); which are
      // folded is kept per device.
      var sec = el('details', 'cov-scope');
      sec.open = !covFolded[sc.key];
      var sum = el('summary', 'cov-sum');
      sum.appendChild(el('span', null, sc.name));
      var scCount = el('span', 'cov-sum-n');
      sum.appendChild(scCount);
      sec.appendChild(sum);
      sec.addEventListener('toggle', function () {
        if (sec.open) delete covFolded[sc.key]; else covFolded[sc.key] = true;
      });
      var scOk = 0, scTotal = 0;
      // Rows sit under category headings (5 Dec 2026, at the user's word):
      // icon, the stat it raises with its spell, who gives it, and its mark.
      var catRows = {};
      var rows = ROST.BUFFS.filter(function (b) { return b.scope === sc.key; })
        .map(function (b) { return { b: b, r: coverage(b) }; });
      var same = function (b) { return b.cat + '/' + b.stat; };
      var up = {}, hidden = 0, merged = {}, all = [];
      rows.forEach(function (x) { if (x.r.status !== 'no') up[same(x.b)] = true; });
      rows.forEach(function (x) {
        var b = x.b, r = x.r;
        total++;
        scTotal++;
        if (r.status === 'ok') { totalOk++; scOk++; }
        // Covered shows only what is up (fully or in part); Missing only what is not fully up.
        // Filtered per buff, shared rows included: a row shows only the buffs
        // that match the view, and drops out when none do.
        if (covShow === 'short' && r.status === 'no') { hidden++; return; }
        if (covShow === 'missing' && r.status === 'ok') { hidden++; return; }
        // A row (5 Dec 2026, at the user's word): the stat and its mark, then
        // one icon per ability that gives it, each linking to its own Wowhead
        // page. An ability is bright when someone in the roster casts it.
        // Hovering one names who casts it and lights those specs on the left.
        // Buffs with the same b.row share one line named b.row (e.g. Stamina,
        // Magic and Armor under "Resistance"); each still counts on its own.
        var R = b.row && merged[b.row];
        if (!R) {
          R = { li: el('li', 'cov'), stat: el('span', 'cov-stat', b.row || b.stat),
                sp: el('span', 'cov-spell'), by: el('span', 'cov-by'), mark: el('span', 'cov-mark'),
                rs: [], tips: [] };
          var t = el('div', 'cov-text');
          var nm = el('span', 'cov-name');
          nm.appendChild(R.stat);
          nm.appendChild(R.sp);
          t.appendChild(nm);
          t.appendChild(R.by);
          R.li.appendChild(t);
          R.li.appendChild(R.mark);
          if (b.row) merged[b.row] = R;
          if (!catRows[b.cat]) catRows[b.cat] = el('ul', 'cov-list');
          catRows[b.cat].appendChild(R.li);
          all.push(R);
        }
        R.rs.push(r);
        // The spells' names beside the stat, muted (the icons below are the links).
        // A name and its icon(s) are one unit: hovering either highlights both
        // and lights every spec that casts it.
        var units = {}, order = [];
        var inRoster = rosterSpecs();
        spellsOf(b).forEach(function (x) {
          if (!units[x.n]) {
            units[x.n] = { name: el('span', 'cov-sn', shortName(x.n)), nodes: [], keys: [], row: R.li };
            covUnits.push(units[x.n]);
            units[x.n].nodes.push(units[x.n].name);
            order.push(x.n);
          }
          var u = units[x.n];
          var keys = specsFor(b, x);
          keys.forEach(function (k) { if (u.keys.indexOf(k) < 0) u.keys.push(k); });
          var lit = keys.some(function (k) { return inRoster[k]; });
          var l = link('', ROST.wowhead(x.n, x.id), 'cov-ab' + (lit ? '' : ' is-could'));
          l.appendChild(icon(x.icon, x.n));
          l.title = x.n + ' (' + whoLabel(x, keys) + ')\nClick for Wowhead';
          if (!u.name.title) u.name.title = l.title;
          u.nodes.push(l);
          R.by.appendChild(l);
        });
        order.forEach(function (n) {
          var u = units[n];
          if (R.sp.childNodes.length) R.sp.appendChild(document.createTextNode(', '));
          R.sp.appendChild(u.name);
          u.nodes.forEach(function (node) { unitOn(node, u); });
        });
        var tip = covTip(b, r);
        var exg = b.ex && exByKey[b.ex];
        if (exg) tip += '\n' + exg.note;
        R.tips.push(b.row && b.stat !== b.row ? b.stat + ': ' + tip : tip);
      });
      // Marks and help text, once each row has all its buffs. Help text sits
      // on the stat and the mark, not the whole row.
      all.forEach(function (R) {
        var r = R.rs[0], status = r.status, text = r.count || (r.status === 'ok' ? '\u2713' : '\u2013');
        if (R.rs.length > 1) {
          var ok = R.rs.filter(function (x) { return x.status === 'ok'; }).length;
          var none = R.rs.every(function (x) { return x.status === 'no'; });
          status = ok === R.rs.length ? 'ok' : none ? 'no' : 'part';
          text = status === 'ok' ? '\u2713' : ok + '/' + R.rs.length;
        }
        R.li.className = 'cov cov-' + status;
        R.mark.textContent = text;
        R.stat.title = R.mark.title = R.tips.join('\n\n');
      });
      var cats = (ROST.CATS[sc.key] || []).slice();
      Object.keys(catRows).forEach(function (k) { if (cats.indexOf(k) < 0) cats.push(k); });
      cats.forEach(function (k) {
        if (!catRows[k] || !catRows[k].children.length) return;
        // Category headings are not shown (5 Dec 2026, at the user's word);
        // each category is still its own block, in ROST.CATS order.
        catRows[k].setAttribute('data-cat', k);
        sec.appendChild(catRows[k]);
      });      scCount.textContent = scOk + ' / ' + scTotal;
      sum.title = hidden ? hidden + (covShow === 'missing' ? ' covered, hidden.' : ' missing, hidden.') + ' Click Coverage until All to show them.' : '';
      box.appendChild(sec);
    });
    $('cov-total').textContent = totalOk + ' / ' + total;
  }

  /* ---- Tool row ---- */

  function renderRoles() {
    var n = { tank: 0, heal: 0, dps: 0 }, filled = 0;
    for (var i = 0; i < state.size; i++) {
      var s = specByKey[state.slots[i].spec];
      if (!s) continue;
      filled++;
      if (s.role === 'tank') n.tank++;
      else if (s.role === 'heal') n.heal++;
      else n.dps++;
    }
    var sug = ROST.SUGGEST[state.size];
    var box = $('roles');
    box.textContent = '';
    function part(letter, cls, v, k, label) {
      var p = el('span', 'role-count');
      p.appendChild(el('span', 'role-' + cls, letter));
      p.appendChild(document.createTextNode(' ' + v));
      p.title = label + (sug ? ' (suggested ' + sug[k] + ')' : '');
      box.appendChild(p);
    }
    part('T', 'tank', n.tank, 'tank', 'Tanks');
    part('D', 'dps', n.dps, 'dps', 'Damage');
    part('H', 'heal', n.heal, 'heal', 'Healers');
    box.appendChild(el('span', 'role-fill', filled + '/' + state.size));
  }

  // Clear and Copy wait until the roster has someone in it (5 Dec 2026, at
  // the user's word); greyed out until then.
  function renderActions() {
    var any = false;
    for (var i = 0; i < state.size; i++) if (state.slots[i].spec) { any = true; break; }
    $('clear').disabled = !any;
    $('copy').disabled = !any;
  }

  /* ---- Saved rosters (this browser only) ---- */

  function readSaved() {
    try { return JSON.parse(localStorage.getItem(STORE)) || []; } catch (e) { return []; }
  }
  function writeSaved(list) {
    try { localStorage.setItem(STORE, JSON.stringify(list)); return true; } catch (e) { return false; }
  }

  // Button icons (5 Dec 2026, at the user's word): square buttons, a drawn
  // line icon in place of the word; the word stays as title + aria-label.
  var ICONS = {
    clear:   'M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5',
    copy:    'M9 9h11v11H9zM15 9V4H4v11h5',
    save:    'M4 4h12l4 4v12H4zM8 4v5h7V4M8 20v-6h8v6',
    del:     'M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v5M14 11v5',
    confirm: 'M5 12.5l4.5 4.5L19 7.5'
  };
  function setIcon(btn, name, label) {
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" stroke-linejoin="miter"><path d="' + ICONS[name] + '"/></svg>';
    btn.title = label;
    btn.setAttribute('aria-label', label);
  }
  // Saved rosters (5 Dec 2026, at the user's word, after Arc's record lists):
  // one row per save above Name / Save, newest first. Click the name to load
  // it; Delete sits on the right and asks Confirm first. The loaded one is
  // marked. No saves: no list.
  function renderSaved() {
    var box = $('saved-list');
    var list = readSaved();
    box.textContent = '';
    box.hidden = !list.length;
    list.forEach(function (r) {
      var li = el('li', 'saved-row' + (r.name === rosterTitle ? ' is-current' : ''));
      var nm = el('button', 'saved-name', r.name);
      nm.type = 'button';
      nm.title = 'Load ' + r.name;
      nm.addEventListener('click', function () {
        decode(r.q);
        picked = -1;
        commit();
        setTitle(r.name);
        toast('Loaded \u201c' + r.name + '\u201d.');
      });
      var del = el('button', 'btn saved-del');
      del.type = 'button';
      setIcon(del, 'del', 'Delete ' + r.name);
      var armed = false;
      function disarm() { armed = false; setIcon(del, 'del', 'Delete ' + r.name); del.classList.remove('is-armed'); }
      del.addEventListener('click', function () {
        if (!armed) { armed = true; setIcon(del, 'confirm', 'Confirm delete'); del.classList.add('is-armed'); return; }
        writeSaved(readSaved().filter(function (x) { return x.name !== r.name; }));
        if (r.name === rosterTitle) setTitle(''); else renderSaved();
      });
      del.addEventListener('blur', disarm);
      li.appendChild(nm);
      li.appendChild(del);
      box.appendChild(li);
    });
  }

  // Page title (5 Dec 2026, at the user's word): "roster" with the site's
  // blinking cursor until the roster is saved or a save is loaded; then the
  // save's name, and no cursor. Clear puts "roster" and the cursor back.
  var rosterTitle = '';
  function setTitle(name) {
    rosterTitle = name || '';
    // Lower case in the title, like the site's other headings; the save keeps
    // its formal name. The cursor keeps its space (invisible, not removed).
    $('rost-title').textContent = (rosterTitle || 'roster').toLowerCase();
    $('rost-pipe').style.visibility = rosterTitle ? 'hidden' : '';
    document.title = 'Prae // ' + (rosterTitle || 'Roster');
    renderSaved();
  }

  function wireSaved() {
    // Roster names (5 Dec 2026, at the user's word): one capital, then lower
    // case, formatted as typed; Save stays off until there are 3 characters.
    var saveName = $('save-name'), saveBtn = $('save-form').querySelector('button[type="submit"]');
    function rosterName(v) {
      v = String(v || '').replace(/\s+/g, ' ').replace(/^ /, '');
      return v.charAt(0).toUpperCase() + v.slice(1).toLowerCase();
    }
    function saveState() { saveBtn.disabled = saveName.value.trim().length < 3; }
    saveName.addEventListener('input', function () {
      var before = saveName.value, at = saveName.selectionStart;
      var after = rosterName(before);
      if (after !== before) {
        saveName.value = after;
        var pos = Math.max(0, Math.min(after.length, at - (before.length - after.length)));
        saveName.setSelectionRange(pos, pos);
      }
      saveState();
    });
    saveState();
    $('save-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var name = rosterName(saveName.value).trim();
      if (name.length < 3) { saveName.focus(); return; }
      var list = readSaved().filter(function (r) { return r.name !== name; });
      list.unshift({ name: name, q: encode() });
      if (writeSaved(list)) { setTitle(name); toast('Saved “' + name + '” in this browser.'); saveName.value = ''; saveState(); }
      else toast('This browser blocked saving. Copy the link instead.');
      renderSaved();
    });
  }

  /* ---- Misc ---- */

  var toastTimer;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-on'); }, 2400);
  }

  function copyLink() {
    // The button lights up for a moment on click (user, 5 Dec).
    var btn = $('copy');
    btn.classList.add('is-lit');
    clearTimeout(btn._lit);
    btn._lit = setTimeout(function () { btn.classList.remove('is-lit'); }, 900);
    var url = location.href.split('?')[0] + encode();
    function done() { toast('Link copied. Anyone with it sees this roster.'); }
    function fallback(u) {
      var ta = el('textarea');
      ta.value = u;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { toast(u); }
      ta.remove();
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(done, function () { fallback(url); });
    } else fallback(url);
  }

  function render() {
    renderRaids();
    renderGroups();
    renderRoles();
    renderActions();
    renderCoverage();
    renderDots();
  }

  document.addEventListener('DOMContentLoaded', function () {
    decode(location.search);
    renderPalette();
    wirePalette();
    wireCovToggle();
    wireSpecHover($('palette'), '.spec[data-key]', 'data-key');
    wireSaved();
    setIcon($('clear'), 'clear', 'Clear');
    setIcon($('copy'), 'copy', 'Copy a link to this roster');
    setIcon($('save-form').querySelector('button[type="submit"]'), 'save', 'Save');
    renderSaved();

    var clearArmed = false;
    function clearDisarm() {
      clearArmed = false;
      setIcon($('clear'), 'clear', 'Clear');
      $('clear').classList.remove('is-armed');
    }
    $('clear').addEventListener('click', function () {
      if (!clearArmed) { clearArmed = true; setIcon($('clear'), 'confirm', 'Confirm clear'); $('clear').classList.add('is-armed'); return; }
      clearDisarm();
      for (var i = 0; i < MAX; i++) state.slots[i] = { spec: '', name: '' };
      setTitle('');
      picked = -1;
      commit();
    });
    $('clear').addEventListener('blur', clearDisarm);
    $('copy').addEventListener('click', copyLink);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && picked >= 0) { picked = -1; render(); }
    });

    commit();
  });
})();

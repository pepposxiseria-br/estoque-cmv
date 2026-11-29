'use strict';

const STORAGE_KEY = 'estoque-cmv-v1';

/* [categoria, nome, unidade, fornecedor, (porção pronta em g, perda cru→pronto em %)]
   Quando há porção/perda, o item é de proteína: aceita quantidade PRONTA e CRUA (em kg). */
const DEFAULTS = [
  // Proteínas
  ['Proteínas', 'FILÉ BOVINO', 'KG', 'PMI', '120', '0'],
  ['Proteínas', 'CORAÇÃO DE GALINHA', 'KG', 'PMI', '120', '0'],
  ['Proteínas', 'FRANGO (COXA E SOBRECOXA)', 'KG', 'SANTA ALIMENTOS', '80', '17,5'],
  ['Proteínas', 'CALABRESA', 'KG', 'DELLYS', '80', '50'],
  ['Proteínas', 'ISCAS DE CARNE (COXÃO MOLE)', 'KG', 'PMI', '120', '0'],
  ['Proteínas', 'BACON FATIAS', 'KG', 'DELLYS', '40', '50'],
  ['Proteínas', 'CARNE BOVINA MOIDA', 'KG', 'TIAGO'],
  ['Proteínas', 'VEGETARIANO', 'UNID', 'LOS POFI'],

  ['Frios, Laticínios e Ovos', 'CHEDDAR', 'UNID', 'DELLYS'],
  ['Frios, Laticínios e Ovos', 'MUSSARELA', 'KG', 'SANTA CLARA'],
  ['Frios, Laticínios e Ovos', 'GORGONZOLA', 'PORÇÃO', 'SANTA CLARA'],
  ['Frios, Laticínios e Ovos', 'REQUEIJÃO CATUPIRY BISNAGA', 'UNID', 'STOCK CENTER'],
  ['Frios, Laticínios e Ovos', 'LEITE INTEGRAL', 'L', 'STOCK CENTER'],
  ['Frios, Laticínios e Ovos', 'OVO', 'BAND C 30', 'STOCK CENTER'],

  ['Congelados', 'BATATA FRITA 7MM', 'CX', 'DELLYS'],
  ['Congelados', 'ERVILHA FRESCA CONGELADA', 'KG', 'DELLYS'],

  ['Hortifruti', 'ALFACE', 'KG', 'EMERSON'],
  ['Hortifruti', 'TOMATE', 'KG', 'EMERSON'],
  ['Hortifruti', 'CEBOLA BRANCA', 'KG', 'EMERSON'],
  ['Hortifruti', 'LIMÃO', 'KG', 'EMERSON'],
  ['Hortifruti', 'RÚCULA', 'KG', 'EMERSON'],

  ['Pães', 'PÃO SMASH TOAST PÃO DO GATO', 'UNID', 'PÃO DO GATO/OSMAR'],
  ['Pães', 'PÃO DE XIS ARO 15CM', 'UNID', 'SALGA'],
  ['Pães', 'PÃO DE XIS CERVEJINHA ARO 15CM', 'UNID', 'SALGA'],

  ['Bebidas', 'ÁGUA SEM GÁS 500ML', 'UNID', 'COCA'],
  ['Bebidas', 'ÁGUA COM GÁS 500ML', 'UNID', 'COCA'],
  ['Bebidas', 'COCA ORIGINAL LATA 350ML', 'UNID', 'COCA'],
  ['Bebidas', 'COCA ZERO LATA 350ML', 'UNID', 'COCA'],
  ['Bebidas', 'COCA ORIGINAL 600ML', 'UNID', 'COCA'],
  ['Bebidas', 'COCA ZERO 600ML', 'UNID', 'COCA'],
  ['Bebidas', 'FANTA GUARANÁ LATA', 'UNID', 'COCA'],
  ['Bebidas', 'SPRITE LATA', 'UNID', 'COCA'],

  ['Mercearia e Molhos', 'KETCHUP GALÃO 3,8L HEMMER', 'UNID', 'DELLYS'],
  ['Mercearia e Molhos', 'MOSTARDA GALÃO 3,6L HEMMER', 'UNID', 'DELLYS'],
  ['Mercearia e Molhos', 'KETCHUP SACHÊ 144 SACHÊS', 'CX', 'DELLYS'],
  ['Mercearia e Molhos', 'MOSTARDA SACHÊ 144 SACHÊS', 'CX', 'DELLYS'],
  ['Mercearia e Molhos', 'GORDURA VEGETAL 15L', 'BALDE', 'DELLYS'],
  ['Mercearia e Molhos', 'MILHO LATA', 'KG', 'SANTA ALIMENTOS'],
  ['Mercearia e Molhos', 'SACHE DE SAL', 'CX', 'SANTA ALIMENTOS'],
  ['Mercearia e Molhos', 'SHOYU', 'UNID', 'SANTA ALIMENTOS'],
  ['Mercearia e Molhos', 'MOLHO INGLES', 'UNID', 'SANTA ALIMENTOS'],
  ['Mercearia e Molhos', 'PÁPRICA DEFUMADA', 'KG', 'SANTA ALIMENTOS'],
  ['Mercearia e Molhos', 'PIMENTA DO REINO', 'KG', 'SANTA ALIMENTOS'],
  ['Mercearia e Molhos', 'AÇÚCAR MASCAVO', 'KG', 'SANTA ALIMENTOS'],
  ['Mercearia e Molhos', 'SAL ZIZO', 'KG', 'STOCK CENTER'],
  ['Mercearia e Molhos', 'ÓLEO DE SOJA 900ML', 'UNID', 'STOCK CENTER'],
  ['Mercearia e Molhos', 'CAFÉ MELLITA TRADICIONAL', 'UNID', 'STOCK CENTER'],
  ['Mercearia e Molhos', 'FILTRO DE CAFÉ N2', 'UNID', 'STOCK CENTER'],

  ['Chocolates e Doces', 'BISNAGA CHOCOLATE AO LEITE BOM PRINCIPIO', 'UNID', 'CIA DO FERMENTO'],
  ['Chocolates e Doces', 'BISNAGA CHOCOLATE BRANCO BOM PRINCIPIO', 'UNID', 'CIA DO FERMENTO'],
  ['Chocolates e Doces', "MM'S", 'PORÇÃO', 'STOCK CENTER'],
  ['Chocolates e Doces', 'OURO BRANCO', 'UNID', 'STOCK CENTER'],
  ['Chocolates e Doces', 'SONHO DE VALSA', 'UNID', 'STOCK CENTER'],
  ['Chocolates e Doces', 'STIKADINHO', 'UNID', 'STOCK CENTER'],

  ['Limpeza', 'ÁLCOOL 1L', 'UNID', 'HIPERSUL'],
  ['Limpeza', 'SACO DE LIXO 150L REFORÇADO', 'PAC', 'HIPERSUL'],
  ['Limpeza', 'SACO DE LIXO 100L', 'PAC', 'HIPERSUL'],
  ['Limpeza', 'PANO DE CHÃO', 'UNID', 'HIPERSUL'],
  ['Limpeza', 'HP1000 DESENGORDURANTE', 'UNID', 'HIPERSUL'],
  ['Limpeza', 'HIPOCLORITO', 'UNID', 'HIPERSUL'],
  ['Limpeza', 'ESFREGÃO CHAPA', 'UNID', 'HIPERSUL'],
  ['Limpeza', 'SABÃO LÍQUIDO ANTIBAC', 'UNID', 'HIPERSUL'],
  ['Limpeza', 'PAPEL TOALHA INTERFOLHADO', 'CX', 'HIPERSUL'],
  ['Limpeza', 'PAPEL HIGIÊNICO ROLÃO', 'CX', 'HIPERSUL'],
  ['Limpeza', 'DESENGORDURANTE CHAPA', 'UNID', 'PAULO MORESCO'],
  ['Limpeza', 'PERFLEX', 'UNID', 'SANTA ALIMENTOS'],
  ['Limpeza', 'ESPONJA DE LOUÇA', 'UNID', 'STOCK CENTER'],
  ['Limpeza', 'DETERGENTE YPE 500ML', 'UNID', 'STOCK CENTER'],
  ['Limpeza', 'LUVA DE LIMPEZA', 'UNID', 'AFG'],

  ['Embalagens e Descartáveis', 'SACO BATATA PEQUENO', 'FD', 'AFG'],
  ['Embalagens e Descartáveis', 'SACO BATATA GRANDE', 'FD', 'AFG'],
  ['Embalagens e Descartáveis', 'LUVA NITRILICA PRETA C 100', 'CX', 'AFG'],
  ['Embalagens e Descartáveis', 'GUARDANAPO DELIVERY C 2000', 'CX', 'AFG'],
  ['Embalagens e Descartáveis', 'SACOLA PLASTICA 800 UNID', 'CX', 'AFG'],
  ['Embalagens e Descartáveis', 'POTE MOLHO 30ml', 'CX', 'AFG'],
  ['Embalagens e Descartáveis', 'BOBINA PLÁSTICA 1L', 'UNID', 'AFG'],
  ['Embalagens e Descartáveis', 'BOBINA PLÁSTICA 2L', 'UNID', 'AFG'],
  ['Embalagens e Descartáveis', 'PLÁSTICO FILME 28X300M', 'UNID', 'AFG'],
  ['Embalagens e Descartáveis', 'TOUCA DESCARTÁVEL', 'PAC', 'AFG'],
  ['Embalagens e Descartáveis', 'ZIPLOCK N-02 6X8,5 100UNID TROCO', 'PAC', 'AFG'],
  ['Embalagens e Descartáveis', 'SACO KRAFT', 'FARDO', 'VERA'],
  ['Embalagens e Descartáveis', 'PAPEL ACOPLADO', 'FARDO', 'TERMOPEL'],

  ['Escritório e Etiquetas', 'CANETÃO PRETO', 'UNID', 'AFG'],
  ['Escritório e Etiquetas', 'GRAMPOS C 5000 UNID', 'CX', 'AFG'],
  ['Escritório e Etiquetas', 'ETIQUETA DE VALIDADE', 'UNID', 'MERCADO LIVRE'],
  ['Escritório e Etiquetas', 'BOBINA IMPRESSORA', 'UNID', 'WAGNER'],

  ['Gás', 'GÁS', 'UNID', 'CENTRAL GÁS'],
];

/* ---------- utilidades ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
let uidCounter = 0;
const newId = () => 'i' + Date.now().toString(36) + (uidCounter++).toString(36);

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// aceita "1,5" ou "1.5"; vazio / inválido => null
function parseNum(v) {
  if (v == null) return null;
  const s = String(v).trim().replace(',', '.');
  if (s === '') return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

function fmt(n, digits = 3) {
  return n.toLocaleString('pt-BR', { maximumFractionDigits: digits });
}

function todayISO() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function dateBR(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  return m ? `${m[3]}/${m[2]}/${m[1]}` : '';
}

/* ---------- estado ---------- */
function defaultState() {
  return {
    date: todayISO(),
    items: DEFAULTS.map(([cat, name, unit, supplier, portionG, lossPct]) => {
      const it = { id: newId(), cat, name, unit, supplier, q: '', comment: '' };
      if (portionG !== undefined) {
        it.protein = true;
        it.portionG = portionG;
        it.lossPct = lossPct;
        it.qRaw = '';
      }
      return it;
    }),
  };
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && Array.isArray(s.items)) return s;
    }
  } catch (e) { /* ignora */ }
  return defaultState();
}

function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignora */ }
}

let state = load();
let editMode = false;
const openComments = new Set();

const byId = (id) => state.items.find((i) => i.id === id);
const catOf = (it) => (it.cat && it.cat.trim()) || 'Sem categoria';

function isCounted(it) {
  if (parseNum(it.q) !== null) return true;
  return !!it.protein && parseNum(it.qRaw) !== null;
}

function groupItems() {
  const map = new Map();
  for (const it of state.items) {
    const c = catOf(it);
    if (!map.has(c)) map.set(c, []);
    map.get(c).push(it);
  }
  return map;
}

/* ---------- cálculo de proteínas ---------- */
function calcProtein(it) {
  const pronto = parseNum(it.q) || 0;
  const cru = parseNum(it.qRaw) || 0;
  const loss = Math.min(Math.max(parseNum(it.lossPct) || 0, 0), 100);
  const cruPronto = cru * (1 - loss / 100);
  const total = pronto + cruPronto;
  const portion = parseNum(it.portionG);
  const portions = portion && portion > 0 ? Math.floor((total * 1000) / portion + 1e-6) : null;
  return { pronto, cru, cruPronto, total, portion, portions };
}

/* ---------- renderização da lista ---------- */
function qtyInput(it, field, label) {
  return `<div class="qfield">${label ? `<span class="qlabel">${label}</span>` : ''}
    <div class="stepper">
      <button type="button" data-act="dec" data-field="${field}" aria-label="Diminuir">−</button>
      <input type="text" inputmode="decimal" autocomplete="off" placeholder="0,0" data-field="${field}" value="${esc(it[field] || '')}">
      <button type="button" data-act="inc" data-field="${field}" aria-label="Aumentar">+</button>
    </div></div>`;
}

function editFields(it) {
  return `<div class="editgrid">
    <label class="full">Nome<input type="text" data-field="name" value="${esc(it.name)}"></label>
    <label>Categoria<input type="text" list="cats" data-field="cat" value="${esc(it.cat)}"></label>
    <label>Fornecedor<input type="text" data-field="supplier" value="${esc(it.supplier)}"></label>
    ${it.protein
      ? `<label>Porção pronta (g)<input type="text" inputmode="decimal" data-field="portionG" value="${esc(it.portionG)}"></label>
         <label>Perda cru → pronto (%)<input type="text" inputmode="decimal" data-field="lossPct" value="${esc(it.lossPct)}"></label>`
      : `<label>Unidade<input type="text" data-field="unit" value="${esc(it.unit)}"></label>`}
    <label class="chk full"><input type="checkbox" data-act="kind" ${it.protein ? 'checked' : ''}> Adicionar peso cru (controla cru + pronto, perda e porção, em kg)</label>
    <button type="button" class="danger" data-act="del">Excluir item</button>
  </div>`;
}

function cardHtml(it) {
  let head;
  if (editMode) {
    head = editFields(it);
  } else {
    const unit = it.protein ? 'KG' : it.unit;
    let meta = esc(unit);
    if (it.supplier) meta += ' · ' + esc(it.supplier);
    if (it.protein) meta += ` · porção ${esc(it.portionG)}g · cru perde ${esc(it.lossPct)}%`;
    head = `<div><div class="name">${esc(it.name)}</div><div class="meta">${meta}</div></div>
            <button type="button" class="icon" data-act="comment" title="Comentário" aria-label="Comentário">💬</button>`;
  }
  const qty = it.protein
    ? `<div class="qrow">${qtyInput(it, 'q', 'Pronto (kg)')}${qtyInput(it, 'qRaw', 'Cru (kg)')}</div>`
    : `<div class="qrow">${qtyInput(it, 'q', '')}</div>`;
  const showC = editMode || it.comment || openComments.has(it.id);
  const comment = showC
    ? `<textarea rows="2" data-field="comment" placeholder="Comentário (opcional)">${esc(it.comment || '')}</textarea>` : '';
  return `<article class="item${isCounted(it) ? ' done' : ''}" data-id="${it.id}">
    <div class="item-head">${head}</div>${qty}${comment}</article>`;
}

function newFormHtml() {
  return `<section class="cat"><h2><span>Criar novo item</span></h2>
    <article class="item" id="newform"><div class="editgrid">
      <label class="full">Nome<input type="text" id="nf-name" placeholder="Ex.: PICANHA"></label>
      <label>Categoria<input type="text" id="nf-cat" list="cats" placeholder="Escolha ou digite uma nova"></label>
      <label>Fornecedor<input type="text" id="nf-sup"></label>
      <label id="nf-unit-wrap" class="full">Unidade<input type="text" id="nf-unit" value="UNID"></label>
      <label class="chk full"><input type="checkbox" id="nf-prot" data-act="newkind"> Adicionar peso cru (controla cru + pronto, perda e porção, em kg)</label>
      <div id="nf-protfields" class="editgrid full" hidden>
        <label>Porção pronta (g)<input type="text" inputmode="decimal" id="nf-portion" value="100"></label>
        <label>Perda cru → pronto (%)<input type="text" inputmode="decimal" id="nf-loss" value="0"></label>
      </div>
      <button type="button" class="primary full" data-act="newadd">+ Adicionar item</button>
    </div></article></section>`;
}

function render() {
  const list = $('#list');
  const q = $('#search').value.trim().toLowerCase();
  const onlyPending = $('#pending').checked && !editMode;
  let html = editMode ? newFormHtml() : '';
  for (const [cat, items] of groupItems()) {
    const vis = items.filter((it) => {
      if (q && !(`${it.name} ${it.supplier} ${cat}`.toLowerCase().includes(q))) return false;
      if (onlyPending && isCounted(it)) return false;
      return true;
    });
    if (!vis.length && !(editMode && !q)) continue;
    const done = items.filter(isCounted).length;
    html += `<section class="cat"><h2><span>${esc(cat)}</span><span class="count" data-cat="${esc(cat)}">${done}/${items.length}</span></h2>`;
    html += vis.map(cardHtml).join('');
    if (editMode) html += `<button type="button" class="add-btn" data-act="addin" data-cat="${esc(cat)}">+ Novo item em ${esc(cat)}</button>`;
    html += '</section>';
  }
  if (editMode) html += `<button type="button" class="add-btn" data-act="addcat">+ Nova categoria</button>`;
  if (!html) html = '<p class="empty">Nada para mostrar.</p>';
  list.innerHTML = html;

  const dl = $('#cats');
  dl.innerHTML = [...groupItems().keys()].map((c) => `<option value="${esc(c)}">`).join('');
  document.body.classList.toggle('editing', editMode);
  $('#edit-toggle').textContent = editMode ? 'Concluir edição' : 'Editar lista';
  updateProgress();
}

function updateProgress() {
  const total = state.items.length;
  const done = state.items.filter(isCounted).length;
  $('#bar').style.width = total ? (done / total) * 100 + '%' : '0';
  $('#progress-text').textContent = `${done} de ${total} contados`;
  const groups = groupItems();
  document.querySelectorAll('.count').forEach((el) => {
    const items = groups.get(el.dataset.cat);
    if (items) el.textContent = `${items.filter(isCounted).length}/${items.length}`;
  });
  document.querySelectorAll('.item[data-id]').forEach((card) => {
    const it = byId(card.dataset.id);
    if (it) card.classList.toggle('done', isCounted(it));
  });
}

/* ---------- eventos da lista ---------- */
const listEl = $('#list');

listEl.addEventListener('input', (e) => {
  const t = e.target;
  const f = t.dataset && t.dataset.field;
  if (!f) return;
  const card = t.closest('[data-id]');
  const it = card && byId(card.dataset.id);
  if (!it) return;
  it[f] = t.value;
  save();
  updateProgress();
});

listEl.addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset.act === 'newkind') {
    $('#nf-protfields').hidden = !t.checked;
    $('#nf-unit-wrap').hidden = t.checked;
    return;
  }
  if (t.dataset.field === 'cat') { render(); return; }
  if (t.dataset.act === 'kind') {
    const it = byId(t.closest('[data-id]').dataset.id);
    if (t.checked) {
      it.protein = true;
      it.portionG = it.portionG || '100';
      it.lossPct = it.lossPct || '0';
      it.qRaw = it.qRaw || '';
      it.unit = 'KG';
    } else {
      delete it.protein;
    }
    save();
    render();
  }
});

listEl.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-act]');
  if (!b) return;
  const act = b.dataset.act;
  const card = b.closest('[data-id]');
  const it = card ? byId(card.dataset.id) : null;

  if ((act === 'inc' || act === 'dec') && it) {
    const f = b.dataset.field;
    let n = (parseNum(it[f]) || 0) + (act === 'inc' ? 1 : -1);
    if (n < 0) n = 0;
    n = Math.round(n * 1000) / 1000;
    it[f] = String(n).replace('.', ',');
    card.querySelector(`input[data-field="${f}"]`).value = it[f];
    save();
    updateProgress();
  } else if (act === 'comment' && it) {
    if (openComments.has(it.id)) openComments.delete(it.id); else openComments.add(it.id);
    render();
    const ta = $(`[data-id="${it.id}"] textarea`);
    if (ta) ta.focus();
  } else if (act === 'del' && it) {
    if (confirm(`Excluir "${it.name}" da lista?`)) {
      state.items = state.items.filter((x) => x.id !== it.id);
      save();
      render();
    }
  } else if (act === 'newadd') {
    const name = $('#nf-name').value.trim();
    if (!name) { alert('Digite o nome do item.'); $('#nf-name').focus(); return; }
    const cat = $('#nf-cat').value.trim() || 'Sem categoria';
    const it = {
      id: newId(), cat, name,
      unit: ($('#nf-unit').value.trim() || 'UNID'),
      supplier: $('#nf-sup').value.trim(), q: '', comment: '',
    };
    if ($('#nf-prot').checked) {
      it.protein = true;
      it.unit = 'KG';
      it.portionG = $('#nf-portion').value.trim() || '100';
      it.lossPct = $('#nf-loss').value.trim() || '0';
      it.qRaw = '';
    }
    let idx = -1;
    state.items.forEach((x, i) => { if (catOf(x) === cat) idx = i; });
    if (idx === -1) state.items.push(it); else state.items.splice(idx + 1, 0, it);
    save();
    render();
    const card = $(`[data-id="${it.id}"]`);
    if (card) card.scrollIntoView({ block: 'center' });
  } else if (act === 'addin') {
    addItem(b.dataset.cat);
  } else if (act === 'addcat') {
    const name = (prompt('Nome da nova categoria:') || '').trim();
    if (name) addItem(name);
  }
});

function addItem(cat) {
  const it = { id: newId(), cat, name: 'NOVO ITEM', unit: 'UNID', supplier: '', q: '', comment: '' };
  // coloca depois do último item da mesma categoria
  let idx = -1;
  state.items.forEach((x, i) => { if (catOf(x) === cat) idx = i; });
  if (idx === -1) state.items.push(it); else state.items.splice(idx + 1, 0, it);
  save();
  render();
  const inp = $(`[data-id="${it.id}"] input[data-field="name"]`);
  if (inp) { inp.focus(); inp.select(); }
}

/* ---------- cabeçalho / menu ---------- */
$('#date').value = state.date || todayISO();
$('#date').addEventListener('change', (e) => { state.date = e.target.value; save(); });
$('#search').addEventListener('input', render);
$('#pending').addEventListener('change', render);
$('#edit-toggle').addEventListener('click', () => { editMode = !editMode; render(); window.scrollTo(0, 0); });

const closeMenu = () => { document.querySelector('.menu').open = false; };

$('#m-reset').addEventListener('click', () => {
  closeMenu();
  if (!confirm('Começar nova semana? Isso zera todas as quantidades e comentários (a lista e as configurações são mantidas).')) return;
  for (const it of state.items) { it.q = ''; it.comment = ''; if (it.protein) it.qRaw = ''; }
  openComments.clear();
  state.date = todayISO();
  $('#date').value = state.date;
  save();
  render();
});

$('#m-export').addEventListener('click', () => {
  closeMenu();
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `estoque-backup-${state.date || todayISO()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});

$('#m-import').addEventListener('click', () => { closeMenu(); $('#import').click(); });
$('#import').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const s = JSON.parse(reader.result);
      if (!s || !Array.isArray(s.items)) throw new Error('formato inválido');
      state = s;
      $('#date').value = state.date || todayISO();
      save();
      render();
    } catch (err) {
      alert('Não consegui importar esse arquivo.');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
});

$('#m-defaults').addEventListener('click', () => {
  closeMenu();
  if (!confirm('Restaurar a lista padrão? Todas as suas edições e contagens serão perdidas.')) return;
  state = defaultState();
  $('#date').value = state.date;
  save();
  render();
});

/* ---------- relatório / PDF ---------- */
function buildReport() {
  const total = state.items.length;
  const counted = state.items.filter(isCounted);
  let html = `<h1>Estoque da cozinha — contagem semanal</h1>
    <p class="rep-meta">Data da contagem: <strong>${esc(dateBR(state.date))}</strong> · Itens contados: ${counted.length} de ${total}</p>`;

  for (const [cat, items] of groupItems()) {
    const normals = items.filter((it) => !it.protein && isCounted(it));
    const prots = items.filter((it) => it.protein && isCounted(it));
    if (!normals.length && !prots.length) continue;
    html += `<h2>${esc(cat)}</h2>`;

    if (normals.length) {
      html += `<table><thead><tr><th>Item</th><th class="n">Qtd.</th><th>Un.</th><th>Fornecedor</th><th>Observação</th></tr></thead><tbody>`;
      for (const it of normals) {
        html += `<tr><td>${esc(it.name)}</td><td class="n">${fmt(parseNum(it.q))}</td><td>${esc(it.unit)}</td><td>${esc(it.supplier)}</td><td>${esc(it.comment)}</td></tr>`;
      }
      html += `</tbody></table>`;
    }

    if (prots.length) {
      if (normals.length) html += `<h3>Proteínas com porção (kg)</h3>`;
      html += `<table><thead><tr><th>Item</th><th class="n">Pronto</th><th class="n">Cru</th><th class="n">Cru após perda</th><th class="n">Total pronto</th><th class="n">Porção</th><th class="n">Porções</th><th>Fornecedor</th><th>Observação</th></tr></thead><tbody>`;
      for (const it of prots) {
        const c = calcProtein(it);
        html += `<tr><td>${esc(it.name)}</td>
          <td class="n">${fmt(c.pronto)} kg</td>
          <td class="n">${fmt(c.cru)} kg</td>
          <td class="n">${fmt(c.cruPronto)} kg<br><small>(perda ${esc(it.lossPct || '0')}%)</small></td>
          <td class="n"><strong>${fmt(c.total)} kg</strong></td>
          <td class="n">${c.portion ? fmt(c.portion) + ' g' : '—'}</td>
          <td class="n"><strong>${c.portions !== null ? fmt(c.portions, 0) : '—'}</strong></td>
          <td>${esc(it.supplier)}</td><td>${esc(it.comment)}</td></tr>`;
      }
      html += `</tbody></table>`;
    }
  }

  const pending = state.items.filter((it) => !isCounted(it));
  if (pending.length) {
    html += `<p class="uncounted"><strong>Não contados (${pending.length}):</strong> ${pending.map((i) => esc(i.name)).join(', ')}.</p>`;
  }
  return html;
}

$('#pdf').addEventListener('click', () => {
  $('#report').innerHTML = buildReport();
  const oldTitle = document.title;
  document.title = `Estoque ${state.date || todayISO()}`; // vira o nome sugerido do PDF
  const restore = () => { document.title = oldTitle; window.removeEventListener('afterprint', restore); };
  window.addEventListener('afterprint', restore);
  window.print();
});

render();

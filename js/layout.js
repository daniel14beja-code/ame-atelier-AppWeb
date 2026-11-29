/* Encabezado, pie, carrito (cajón) y botón de WhatsApp: se escriben una sola vez y se cargan en todas las páginas */
const NAV = [['index.html', 'Inicio', 'home'], ['skin.html', 'ÂME Skin', 'skin'], ['collections.html', 'Collections', 'collections'], ['kits.html', 'Kits', 'kits'], ['nosotras.html', 'Nosotras', 'nosotras'], ['pedir.html', 'Cómo pedir', 'pedir']];

const THEME_KEY = 'ame_theme';
function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (_) {
    return null;
  }
}
function setSavedTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (_) {}
}
function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.setAttribute('data-theme', 'dark');
    setSavedTheme('dark');
  } else {
    root.setAttribute('data-theme', 'light');
    setSavedTheme('light');
  }
}

applyTheme(getSavedTheme() === 'dark' ? 'dark' : 'light');

const WA_ICON_SVG = `<svg class="ico-wa" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>`;
const IG_ICON_SVG = `<svg class="ico-ig" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`;

const DESCRIPCIONES_AROMAS = {
  "Avena y Miel": "Un abrazo dulce para tu piel. Su aroma a miel te envuelve con calidez, mientras la avena suaviza con delicadeza y la miel ayuda a mantener tu piel hidratada. Es ideal para pieles secas o sensibles que necesitan un poco de calma y cariño.",
  "Arroz y Leche": "Suave como una caricia. Tiene un aroma delicado a vainilla, como leche tibia, y el arroz exfolia muy suave mientras la leche y la vitamina E dejan tu piel fresca e hidratada. Es perfecto para pieles normales a secas que disfrutan de los cuidados delicados.",
  "Carbón Activado": "Frescura que se siente desde el primer momento. Su aroma a menta te despierta, mientras el carbón activado limpia en profundidad y ayuda a retirar impurezas y el exceso de grasa. Es una gran opción para pieles grasas o mixtas, y también para quienes buscan un jabón fresco y limpio.",
  "Vainilla": "Una calidez que se siente como un abrazo. Su aroma dulce y suave llena el ambiente de confort y ternura. Queda perfecta en la sala, en la habitación o en ese rincón donde te gusta leer con calma.",
  "Lavanda": "Un suspiro de tranquilidad. Su aroma suave invita a soltar el día y descansar. Es ideal para el dormitorio, el baño o cualquier espacio donde quieras relajarte antes de dormir.",
  "Coco": "Dulzura tropical para tus días. Su aroma suave y veraniego trae a tu casa una sensación de descanso y vacaciones. Va muy bien en el baño, en la sala o en tu rincón de spa en casa.",
  "Café": "El aroma que hace sentir el hogar más acogedor. Su toque cálido da energía y ayuda a concentrarte. Es ideal para la cocina, el comedor, el estudio o la oficina.",
  "Limón-vainilla": "Frescura con un fondo dulce y amable. Su aroma alegre y limpio llena de luz los espacios. Es perfecta para la cocina, el baño, la entrada o cualquier lugar donde entre mucha claridad.",
  "Miel": "Un aroma dulce y natural que envuelve con cariño. Crea un ambiente cálido y cercano, ideal para la sala, el comedor o la habitación, cuando quieres que tu casa se sienta como un abrazo.",
  "Mango": "Representa alegría, energía y verano. Es un aroma dulce y tropical que levanta el ánimo y llena el ambiente de vitalidad.",
  "Fiesta de flores": "Representa frescura, delicadeza y celebración. Es un bouquet floral suave que evoca un jardín en primavera y trae calma y buena energía a tu espacio."
};

const DESCRIPCION_JABON_COCO = "Un pequeño viaje a la playa en tu ducha. Su aroma a coco, dulce y tropical, acompaña una limpieza suave que no reseca y deja tu piel agradable al tacto. Va muy bien con pieles normales o secas que buscan un momento de descanso.";
const DESCRIPCION_JABON_CAFE = "El despertar que tu piel necesita. Huele a café recién molido y, gracias al café en su interior, exfolia con suavidad para dejar tu piel lisa y renovada. Es ideal para pieles normales o mixtas, y para cuidar codos y rodillas con cariño. Es perfecto para las mañanas.";

function normalizeAromaText(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function getAromaDescription(labelText, isJabon = false) {
  const clean = normalizeAromaText(labelText);
  if (!clean) return null;

  if (isJabon) {
    if (clean.includes('coco')) return DESCRIPCION_JABON_COCO;
    if (clean.includes('cafe')) return DESCRIPCION_JABON_CAFE;
  }

  const keys = Object.keys(DESCRIPCIONES_AROMAS).sort((a, b) => b.length - a.length);
  for (const key of keys) {
    const normKey = normalizeAromaText(key);
    if (clean === normKey || clean.includes(normKey)) {
      return DESCRIPCIONES_AROMAS[key];
    }
  }
  return null;
}

function positionAromaTooltip(triggerEl) {
  const tip = triggerEl?._aromaTip;
  if (!tip) return;

  const pad = 12;
  const vw = document.documentElement.clientWidth || window.innerWidth;
  const maxW = Math.min(280, vw - pad * 2);

  tip.style.width = 'max-content';
  tip.style.maxWidth = `${maxW}px`;
  tip.style.left = `${pad}px`;
  tip.style.top = '12px';

  const trigRect = triggerEl.getBoundingClientRect();
  const tipRect = tip.getBoundingClientRect();
  const tipW = Math.min(tipRect.width || maxW, maxW);
  const tipH = tipRect.height || 80;

  const idealCenter = trigRect.left + trigRect.width / 2;
  const leftPos = Math.max(pad, Math.min(vw - pad - tipW, idealCenter - tipW / 2));

  let topPos = trigRect.top - tipH - 10;
  let placeBelow = false;
  if (topPos < 76) {
    topPos = trigRect.bottom + 10;
    placeBelow = true;
  }

  const arrowLeft = Math.max(14, Math.min(tipW - 14, idealCenter - leftPos));

  tip.style.left = `${Math.round(leftPos)}px`;
  tip.style.top = `${Math.round(topPos)}px`;
  tip.style.setProperty('--arrow-left', `${Math.round(arrowLeft)}px`);
  tip.classList.toggle('is-below', placeBelow);
}

function showAromaTooltip(triggerEl) {
  document.querySelectorAll('.aroma-tip.is-visible').forEach((other) => {
    if (other !== triggerEl?._aromaTip) {
      other.classList.remove('is-visible');
    }
  });
  if (!triggerEl?._aromaTip) return;
  positionAromaTooltip(triggerEl);
  requestAnimationFrame(() => {
    positionAromaTooltip(triggerEl);
    triggerEl._aromaTip.classList.add('is-visible');
  });
}

function hideAromaTooltip(triggerEl) {
  if (triggerEl?._aromaTip) {
    triggerEl._aromaTip.classList.remove('is-visible');
  }
}

function attachAromaTip(el, desc) {
  if (!el || el.dataset.aromaBound) return;
  el.dataset.aromaBound = '1';
  el.classList.add('has-aroma-tip');

  const tip = document.createElement('span');
  tip.className = 'aroma-tip';
  tip.setAttribute('role', 'tooltip');
  tip.textContent = desc;
  document.body.appendChild(tip);
  el._aromaTip = tip;

  el.addEventListener('mouseenter', () => showAromaTooltip(el));
  el.addEventListener('mouseleave', () => hideAromaTooltip(el));
  el.addEventListener('focusin', () => showAromaTooltip(el));
  el.addEventListener('focusout', () => hideAromaTooltip(el));
  el.addEventListener('click', () => showAromaTooltip(el));
  el.addEventListener('touchstart', () => showAromaTooltip(el), { passive: true });
}

function initAromaHoverDescriptions() {
  document.querySelectorAll('.op label').forEach((label) => {
    if (label.dataset.aromaBound) return;
    const text = label.textContent.trim();
    const productContainer = label.closest('.blk, .cd, section');
    const title = normalizeAromaText(productContainer?.querySelector('h1, h2, h3')?.textContent || '');
    const isJabon = document.body.dataset.page === 'skin' || title.includes('jabon');

    const desc = getAromaDescription(text, isJabon);
    if (!desc) return;

    label.setAttribute('aria-label', `${text}: ${desc}`);
    attachAromaTip(label, desc);
  });

  document.querySelectorAll('.cd').forEach((card) => {
    const h3 = card.querySelector('h3');
    if (!h3 || h3.dataset.aromaBound) return;

    const titleText = h3.textContent.trim();
    const isJabon = document.body.dataset.page === 'skin' || normalizeAromaText(titleText).includes('jabon');
    const desc = getAromaDescription(titleText, isJabon);
    if (!desc) return;

    attachAromaTip(h3, desc);
  });
}

window.addEventListener('resize', () => {
  document.querySelectorAll('.has-aroma-tip').forEach((el) => {
    if (el._aromaTip?.classList.contains('is-visible')) {
      positionAromaTooltip(el);
    }
  });
}, { passive: true });

window.addEventListener('scroll', () => {
  document.querySelectorAll('.has-aroma-tip').forEach((el) => {
    if (el._aromaTip?.classList.contains('is-visible')) {
      positionAromaTooltip(el);
    }
  });
}, { passive: true });

function enhanceContactLinks() {
  document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp.com"], a[href*="instagram.com"]').forEach((link) => {
    if (link.closest('footer, .wa, #cart')) return;
    if (link.querySelector('svg')) return;

    const isIg = link.href.includes('instagram.com');
    link.classList.add('c-link-ico');
    link.insertAdjacentHTML('afterbegin', isIg ? IG_ICON_SVG : WA_ICON_SVG);
  });

  document.querySelectorAll('.ig .pedir-wa, .ig h2').forEach((el) => {
    if (el.querySelector('svg')) return;
    const txt = (el.textContent || '').toLowerCase();
    if (txt.includes('whatsapp') || txt.includes('317')) {
      el.classList.add('pedir-wa');
      el.insertAdjacentHTML('afterbegin', WA_ICON_SVG);
    }
  });

  document.querySelectorAll('.ig .pedir-ig, .ig p').forEach((el) => {
    if (el.querySelector('svg')) return;
    const txt = (el.textContent || '').toLowerCase();
    if (txt.includes('instagram') || txt.includes('@')) {
      el.classList.add('pedir-ig');
      el.insertAdjacentHTML('afterbegin', IG_ICON_SVG);
    }
  });
}

function syncCustomerFields() {
  const savedCustomer = typeof Cart.loadCustomer === 'function' ? Cart.loadCustomer() : {};
  const nameInput = $('#nm') || $('#c-name');
  const addressInput = $('#ad') || $('#c-address');

  if (nameInput && savedCustomer.name && !nameInput.value.trim()) {
    nameInput.value = savedCustomer.name;
  }
  if (addressInput && savedCustomer.address && !addressInput.value.trim()) {
    addressInput.value = savedCustomer.address;
  }
}

function buildLayout() {
  document.documentElement.classList.add('js');
  const cur = document.body.dataset.page;
  const themeBtnHTML = `<button type="button" class="theme-btn" id="tb" aria-label="Cambiar tema claro u oscuro"><svg class="ic-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/><path d="M19 3v4"/><path d="M21 5h-4"/><path d="M17 9v2"/><path d="M18 10h-2"/></svg><svg class="ic-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg></button>`;
  $('#site-header').outerHTML = `<header><div class="w"><a class="lg" href="index.html" aria-label="ÂME Atelier, inicio"><span>ÂME<small>ATELIER</small></span></a><nav id="nv" aria-label="Principal">${NAV.map(([h, t, k]) => `<a href="${h}" ${k === cur ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>${themeBtnHTML}<button class="btn2" id="oc" aria-label="Abrir carrito">Carrito (<span id="cn">0</span>)</button><button class="mb" id="mb" aria-label="Menú" aria-expanded="false" aria-controls="nv">☰</button></div></header>`;
  $('#site-footer').outerHTML = `<footer>
    <div class="w fg">
      <div class="f-col f-exp">
        <b>Explora</b>
        ${NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}
      </div>
      <div class="f-col f-brand">
        <h3>ÂME Atelier</h3>
        <p>El arte de crear con el alma.</p>
        <img src="img/marca/logo.png" alt="Logo ÂME Atelier" class="f-logo">
      </div>
      <div class="f-col f-cont">
        <b>Contacto</b>
        <a href="${waUrl()}" target="_blank" rel="noopener">
          ${WA_ICON_SVG}
          WhatsApp · ${CONFIG.telefono}
        </a>
        <a href="https://instagram.com/${CONFIG.instagram}" target="_blank" rel="noopener">
          ${IG_ICON_SVG}
          @${CONFIG.instagram}
        </a>
      </div>
    </div>
  </footer>
<a class="wa" href="${waUrl(CONFIG.saludoInfo)}" target="_blank" rel="noopener">${WA_ICON_SVG}<span>WhatsApp</span></a>
<dialog id="cart" aria-label="Tu pedido"><div class="cin"><div style="display:flex;justify-content:space-between;align-items:center"><h2 style="color:var(--rose)">Tu pedido</h2><button class="btn2" data-close>Cerrar</button></div><div class="cl" id="cl"></div><div style="display:flex;justify-content:space-between;font-size:18px"><b>Total</b><b class="pr" id="ct">$0</b></div><input class="i" id="nm" placeholder="Tu nombre" aria-label="Tu nombre" autocomplete="name"><input class="i" id="ad" placeholder="Tu dirección" aria-label="Tu dirección" autocomplete="street-address"><textarea class="i" id="nt" rows="2" placeholder="Notas adicionales (ej. fecha, portería, horario…)" aria-label="Notas adicionales del pedido"></textarea><button class="btn" id="sd">Enviar pedido por WhatsApp</button></div></dialog>`;
  Cart.load();
  Cart.render();
  syncCustomerFields();
  enhanceContactLinks();
  initAromaHoverDescriptions();

  const mainEl = document.getElementById('main');
  if (mainEl && !mainEl.dataset.aromaObserved) {
    mainEl.dataset.aromaObserved = '1';
    new MutationObserver(() => initAromaHoverDescriptions()).observe(mainEl, {
      childList: true,
      subtree: true
    });
  }

  const persistCustomerInput = () => {
    Cart.saveCustomer($('#nm')?.value || '', $('#ad')?.value || '');
  };
  $('#nm').addEventListener('input', persistCustomerInput);
  $('#ad').addEventListener('input', persistCustomerInput);

  $('#tb').onclick = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    applyTheme(isDark ? 'light' : 'dark');
  };
  $('#oc').onclick = () => {
    Cart.render();
    syncCustomerFields();
    $('#cart').showModal();
  };
  $('#mb').onclick = () => {
    const o = $('#nv').classList.toggle('open');
    $('#mb').setAttribute('aria-expanded', o);
  };
  $('#sd').onclick = () => {
    const nombre = ($('#nm')?.value || $('#c-name')?.value || '').trim();
    const direccion = ($('#ad')?.value || $('#c-address')?.value || '').trim();
    const notas = ($('#nt')?.value || $('#c-notes')?.value || '').trim();
    const texto = Cart.message(nombre, direccion, notas);
    const enlace = typeof waUrl === 'function'
      ? waUrl(texto)
      : `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;
    window.open(enlace, '_blank', 'noopener');
  };
  $('#cart').addEventListener('click', e => {
    const t = e.target, b = t.closest('button'), d = b && b.dataset;
    if (t.id === 'cart' || (d && 'close' in d)) return $('#cart').close();
    if (d && d.d !== undefined) Cart.change(+d.d, -1); else if (d && d.u !== undefined) Cart.change(+d.u, 1); else if (d && d.r !== undefined) Cart.remove(+d.r);
  });
  addEventListener('storage', e => {
    if (e.key === THEME_KEY && e.newValue) {
      applyTheme(e.newValue);
    } else {
      Cart.load();
      Cart.render();
      syncCustomerFields();
    }
  });
}
buildLayout();
enhanceContactLinks();
initAromaHoverDescriptions();
reveal();
/**
 * CONVERSOR DE MONEDAS — Precision Ledger
 * app.js  |  Vanilla JS ES6+  |  Sin dependencias externas
 */

'use strict';

/* ══════════════════════════════════════════════
   CONFIGURACIÓN Y CONSTANTES
══════════════════════════════════════════════ */
const API_URL    = 'https://cdn.moneyconvert.net/api/latest.json';
const LOCAL_URL  = 'latest.json';
const MAX_HISTORIAL = 10;

const MONEDAS_INFO = {
  USD: { nombre: 'Estados Unidos',    descripcion: 'Dólar estadounidense', bandera: 'https://flagcdn.com/w40/us.png' },
  EUR: { nombre: 'Eurozona',          descripcion: 'Euro',                  bandera: 'https://flagcdn.com/w40/eu.png' },
  GBP: { nombre: 'Reino Unido',       descripcion: 'Libra esterlina',       bandera: 'https://flagcdn.com/w40/gb.png' },
  JPY: { nombre: 'Japón',             descripcion: 'Yen japonés',           bandera: 'https://flagcdn.com/w40/jp.png' },
  CAD: { nombre: 'Canadá',            descripcion: 'Dólar canadiense',      bandera: 'https://flagcdn.com/w40/ca.png' },
  AUD: { nombre: 'Australia',         descripcion: 'Dólar australiano',     bandera: 'https://flagcdn.com/w40/au.png' },
  CHF: { nombre: 'Suiza',             descripcion: 'Franco suizo',          bandera: 'https://flagcdn.com/w40/ch.png' },
  CNY: { nombre: 'China',             descripcion: 'Yuan chino',            bandera: 'https://flagcdn.com/w40/cn.png' },
  MXN: { nombre: 'México',            descripcion: 'Peso mexicano',         bandera: 'https://flagcdn.com/w40/mx.png' },
  BRL: { nombre: 'Brasil',            descripcion: 'Real brasileño',        bandera: 'https://flagcdn.com/w40/br.png' },
  ARS: { nombre: 'Argentina',         descripcion: 'Peso argentino',        bandera: 'https://flagcdn.com/w40/ar.png' },
  CLP: { nombre: 'Chile',             descripcion: 'Peso chileno',          bandera: 'https://flagcdn.com/w40/cl.png' },
  COP: { nombre: 'Colombia',          descripcion: 'Peso colombiano',       bandera: 'https://flagcdn.com/w40/co.png' },
  INR: { nombre: 'India',             descripcion: 'Rupia india',           bandera: 'https://flagcdn.com/w40/in.png' },
  RUB: { nombre: 'Rusia',             descripcion: 'Rublo ruso',            bandera: 'https://flagcdn.com/w40/ru.png' },
  KRW: { nombre: 'Corea del Sur',     descripcion: 'Won surcoreano',        bandera: 'https://flagcdn.com/w40/kr.png' },
  SGD: { nombre: 'Singapur',          descripcion: 'Dólar singapurense',    bandera: 'https://flagcdn.com/w40/sg.png' },
  HKD: { nombre: 'Hong Kong',         descripcion: 'Dólar de Hong Kong',    bandera: 'https://flagcdn.com/w40/hk.png' },
  NOK: { nombre: 'Noruega',           descripcion: 'Corona noruega',        bandera: 'https://flagcdn.com/w40/no.png' },
  SEK: { nombre: 'Suecia',            descripcion: 'Corona sueca',          bandera: 'https://flagcdn.com/w40/se.png' },
  DKK: { nombre: 'Dinamarca',         descripcion: 'Corona danesa',         bandera: 'https://flagcdn.com/w40/dk.png' },
  NZD: { nombre: 'Nueva Zelanda',     descripcion: 'Dólar neozelandés',     bandera: 'https://flagcdn.com/w40/nz.png' },
  ZAR: { nombre: 'Sudáfrica',         descripcion: 'Rand sudafricano',      bandera: 'https://flagcdn.com/w40/za.png' },
  TRY: { nombre: 'Turquía',           descripcion: 'Lira turca',            bandera: 'https://flagcdn.com/w40/tr.png' },
  PLN: { nombre: 'Polonia',           descripcion: 'Esloti polaco',         bandera: 'https://flagcdn.com/w40/pl.png' },
  THB: { nombre: 'Tailandia',         descripcion: 'Baht tailandés',        bandera: 'https://flagcdn.com/w40/th.png' },
  SAR: { nombre: 'Arabia Saudí',      descripcion: 'Riyal saudí',           bandera: 'https://flagcdn.com/w40/sa.png' },
  AED: { nombre: 'Emiratos Árabes',   descripcion: 'Dírham emiratí',        bandera: 'https://flagcdn.com/w40/ae.png' },
  EGP: { nombre: 'Egipto',            descripcion: 'Libra egipcia',         bandera: 'https://flagcdn.com/w40/eg.png' },
  PKR: { nombre: 'Pakistán',          descripcion: 'Rupia pakistaní',       bandera: 'https://flagcdn.com/w40/pk.png' },
};

const PARES_TENDENCIA = [
  { par: 'GBP/USD', base: 'GBP', cotiz: 'USD', icono: '£', nombre: 'Vaulte' },
  { par: 'JPY/USD', base: 'JPY', cotiz: 'USD', icono: '¥', nombre: 'Isantin' },
  { par: 'EUR/USD', base: 'EUR', cotiz: 'USD', icono: '€', nombre: 'Euro' },
];

/* ══════════════════════════════════════════════
   ESTADO GLOBAL
══════════════════════════════════════════════ */
let tasas        = null;
let historial    = cargarLS('historial') || [];
let favoritos    = cargarLS('favoritos') || [];
let tasasAnterio = null;  // Snapshot anterior para calcular cambio simulado

/* ══════════════════════════════════════════════
   SELECTORES DEL DOM
══════════════════════════════════════════════ */
const elLoader          = document.getElementById('loader');
const elAvisoOffline    = document.getElementById('aviso-offline');
const elCantidad        = document.getElementById('cantidad');
const elResultado       = document.getElementById('resultado');
const elSelOrigen       = document.getElementById('moneda-origen');
const elSelDestino      = document.getElementById('moneda-destino');
const elBtnIntercambiar = document.getElementById('btn-intercambiar');
const elFlagOrigen      = document.getElementById('flag-origen');
const elFlagDestino     = document.getElementById('flag-destino');
const elCodigoOrigen    = document.getElementById('codigo-origen');
const elCodigoDestino   = document.getElementById('codigo-destino');
const elFlagSelOrigen   = document.getElementById('flag-sel-origen');
const elFlagSelDestino  = document.getElementById('flag-sel-destino');
const elNombreOrigen    = document.getElementById('nombre-origen');
const elDescOrigen      = document.getElementById('desc-origen');
const elNombreDestino   = document.getElementById('nombre-destino');
const elDescDestino     = document.getElementById('desc-destino');
const elListaTendencias = document.getElementById('lista-tendencias');
const elPathGrafico     = document.getElementById('path-grafico');
const elBtnExplorar     = document.getElementById('btn-explorar');
const elIndicadorSync   = document.getElementById('indicador-sync');
const elTextoSync       = document.getElementById('texto-sync');
const elListaHistorial  = document.getElementById('lista-historial');
const elHistorialVacio  = document.getElementById('historial-vacio');
const elListaFavoritos  = document.getElementById('lista-favoritos');
const elFavoritosVacio  = document.getElementById('favoritos-vacio');

/* ══════════════════════════════════════════════
   AUDIO (Web Audio API)
══════════════════════════════════════════════ */
let audioCtx = null;

function obtenerAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function reproducirClick() {
  try {
    const ctx  = obtenerAudioCtx();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.08);
  } catch (_) {
    // Audio no disponible — sin bloqueo
  }
}

/* ══════════════════════════════════════════════
   HÁPTICO
══════════════════════════════════════════════ */
function vibrar(patron) {
  if ('vibrate' in navigator) {
    navigator.vibrate(patron || 30);
  }
}

/* ══════════════════════════════════════════════
   LOADER
══════════════════════════════════════════════ */
function mostrarLoader() {
  elLoader.classList.remove('loader--oculto');
}

function ocultarLoader() {
  elLoader.classList.add('loader--oculto');
}

/* ══════════════════════════════════════════════
   LOCALIZACIÓN
══════════════════════════════════════════════ */
function formatearNumero(num) {
  if (isNaN(num)) { return '—'; }
  return new Intl.NumberFormat('es-ES', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  }).format(num);
}

/* ══════════════════════════════════════════════
   LOCAL STORAGE
══════════════════════════════════════════════ */
function cargarLS(clave) {
  try {
    const raw = localStorage.getItem(clave);
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

function guardarLS(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch (_) {
    // Cuota superada — ignorar
  }
}

/* ══════════════════════════════════════════════
   OBTENER TASAS (API → fallback local)
══════════════════════════════════════════════ */
async function obtenerTasas() {
  setSyncEstado('cargando');
  try {
    const respuesta = await fetch(API_URL, { cache: 'no-store' });
    if (!respuesta.ok) { throw new Error('HTTP ' + respuesta.status); }
    const datos = await respuesta.json();
    elAvisoOffline.classList.add('aviso-offline--oculto');
    setSyncEstado('ok');
    return datos.rates;
  } catch (_) {
    // Fallback al JSON local
    try {
      const respLocal = await fetch(LOCAL_URL);
      const datosLocal = await respLocal.json();
      elAvisoOffline.classList.remove('aviso-offline--oculto');
      setSyncEstado('error');
      return datosLocal.rates;
    } catch (_2) {
      setSyncEstado('error');
      return null;
    }
  }
}

function setSyncEstado(estado) {
  elIndicadorSync.className = 'estado-sync__indicador';
  if (estado === 'ok') {
    elIndicadorSync.classList.add('estado-sync__indicador--ok');
    elTextoSync.textContent = 'Tasas actualizadas';
  } else if (estado === 'error') {
    elIndicadorSync.classList.add('estado-sync__indicador--error');
    elTextoSync.textContent = 'Usando tasas locales';
  } else {
    elTextoSync.textContent = 'Sincronizando tasas…';
  }
}

/* ══════════════════════════════════════════════
   POBLAR SELECTORES
══════════════════════════════════════════════ */
function poblarSelectores(rates) {
  const codigos = Object.keys(rates).sort();

  codigos.forEach(function(codigo) {
    const opOrigen  = document.createElement('option');
    const opDestino = document.createElement('option');
    const info = MONEDAS_INFO[codigo];
    const texto = info ? codigo + ' — ' + info.nombre : codigo;
    opOrigen.value  = codigo;
    opDestino.value = codigo;
    opOrigen.textContent  = texto;
    opDestino.textContent = texto;
    elSelOrigen.appendChild(opOrigen);
    elSelDestino.appendChild(opDestino);
  });

  elSelOrigen.value  = 'USD';
  elSelDestino.value = 'EUR';
  actualizarBadge('origen',  'USD');
  actualizarBadge('destino', 'EUR');
}

/* ══════════════════════════════════════════════
   BADGE + SELECTOR PERSONALIZADO
══════════════════════════════════════════════ */
function obtenerBandera(codigo) {
  const info = MONEDAS_INFO[codigo];
  return info ? info.bandera : '';
}

function obtenerNombre(codigo) {
  const info = MONEDAS_INFO[codigo];
  return info ? info.nombre : codigo;
}

function obtenerDesc(codigo) {
  const info = MONEDAS_INFO[codigo];
  return info ? info.descripcion : '';
}

function actualizarBadge(tipo, codigo) {
  const url = obtenerBandera(codigo);
  if (tipo === 'origen') {
    elFlagOrigen.src       = url;
    elFlagOrigen.alt       = codigo;
    elFlagSelOrigen.src    = url;
    elFlagSelOrigen.alt    = codigo;
    elCodigoOrigen.textContent  = codigo;
    elNombreOrigen.textContent  = obtenerNombre(codigo);
    elDescOrigen.textContent    = obtenerDesc(codigo);
  } else {
    elFlagDestino.src      = url;
    elFlagDestino.alt      = codigo;
    elFlagSelDestino.src   = url;
    elFlagSelDestino.alt   = codigo;
    elCodigoDestino.textContent = codigo;
    elNombreDestino.textContent = obtenerNombre(codigo);
    elDescDestino.textContent   = obtenerDesc(codigo);
  }
}

/* ══════════════════════════════════════════════
   CONVERSIÓN
══════════════════════════════════════════════ */
function convertir(cantidad, desde, hasta, rates) {
  if (!rates || !rates[desde] || !rates[hasta]) { return null; }
  // Convertir a USD base y luego a destino
  const enUSD    = cantidad / rates[desde];
  return enUSD * rates[hasta];
}

function actualizarResultado() {
  const cantidad = parseFloat(elCantidad.value);
  const desde    = elSelOrigen.value;
  const hasta    = elSelDestino.value;

  elResultado.classList.add('actualizando');

  setTimeout(function() {
    if (isNaN(cantidad) || cantidad < 0 || !tasas) {
      elResultado.textContent = '—';
    } else {
      const res = convertir(cantidad, desde, hasta, tasas);
      elResultado.textContent = res !== null ? formatearNumero(res) : '—';

      if (res !== null) {
        guardarEnHistorial(cantidad, desde, hasta, res);
      }
    }
    elResultado.classList.remove('actualizando');
  }, 150);
}

/* ══════════════════════════════════════════════
   HISTORIAL
══════════════════════════════════════════════ */
function guardarEnHistorial(cantidad, desde, hasta, resultado) {
  const entrada = {
    cantidad,
    desde,
    hasta,
    resultado,
    fecha: new Date().toISOString(),
  };
  historial.unshift(entrada);
  if (historial.length > MAX_HISTORIAL) {
    historial = historial.slice(0, MAX_HISTORIAL);
  }
  guardarLS('historial', historial);
}

function renderizarHistorial() {
  elListaHistorial.textContent = '';

  if (historial.length === 0) {
    elHistorialVacio.classList.remove('u-oculto');
    return;
  }
  elHistorialVacio.classList.add('u-oculto');

  historial.forEach(function(item) {
    const li = document.createElement('li');
    li.className = 'historial-item';

    const divInfo = document.createElement('div');

    const par = document.createElement('p');
    par.className = 'historial-item__par';
    par.textContent = item.desde + ' → ' + item.hasta;

    const montos = document.createElement('p');
    montos.className = 'historial-item__resultado';
    montos.textContent = formatearNumero(item.cantidad) + ' ' + item.desde
      + ' = ' + formatearNumero(item.resultado) + ' ' + item.hasta;

    const fecha = document.createElement('p');
    fecha.className = 'historial-item__fecha';
    const d = new Date(item.fecha);
    fecha.textContent = d.toLocaleDateString('es-ES') + ' ' + d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

    divInfo.appendChild(par);
    divInfo.appendChild(montos);
    divInfo.appendChild(fecha);
    li.appendChild(divInfo);
    elListaHistorial.appendChild(li);
  });
}

/* ══════════════════════════════════════════════
   FAVORITOS
══════════════════════════════════════════════ */
function esFavorito(par) {
  return favoritos.includes(par);
}

function toggleFavorito(par) {
  if (esFavorito(par)) {
    favoritos = favoritos.filter(function(f) { return f !== par; });
  } else {
    favoritos.push(par);
  }
  guardarLS('favoritos', favoritos);
  renderizarFavoritos();
  renderizarTendencias();
  vibrar(30);
  reproducirClick();
}

function renderizarFavoritos() {
  elListaFavoritos.textContent = '';
  if (favoritos.length === 0) {
    elFavoritosVacio.classList.remove('u-oculto');
    return;
  }
  elFavoritosVacio.classList.add('u-oculto');

  favoritos.forEach(function(par) {
    const [base, cotiz] = par.split('/');
    const li = document.createElement('li');
    li.className = 'favorito-item';

    const pPar = document.createElement('p');
    pPar.className = 'favorito-item__par';
    pPar.textContent = par;

    const pTasa = document.createElement('p');
    pTasa.className = 'favorito-item__tasa';
    if (tasas && tasas[base] && tasas[cotiz]) {
      const tasa = convertir(1, base, cotiz, tasas);
      pTasa.textContent = '1 ' + base + ' = ' + formatearNumero(tasa) + ' ' + cotiz;
    } else {
      pTasa.textContent = '—';
    }

    const btnEliminar = document.createElement('button');
    btnEliminar.className = 'btn-eliminar-fav';
    btnEliminar.setAttribute('aria-label', 'Eliminar ' + par + ' de favoritos');
    btnEliminar.textContent = '✕';
    btnEliminar.addEventListener('click', function() {
      toggleFavorito(par);
    });

    li.appendChild(pPar);
    li.appendChild(pTasa);
    li.appendChild(btnEliminar);
    elListaFavoritos.appendChild(li);
  });
}

/* ══════════════════════════════════════════════
   TENDENCIAS DEL MERCADO
══════════════════════════════════════════════ */
function calcularCambioSimulado(par) {
  // Simula un % de cambio basado en pequeñas variaciones aleatorias persistentes
  const seed = par.charCodeAt(0) + par.charCodeAt(1) + par.charCodeAt(4);
  const cambio = ((seed % 17) - 8) / 100;  // entre -0.08 y +0.08
  return cambio;
}

function renderizarTendencias() {
  elListaTendencias.textContent = '';

  PARES_TENDENCIA.forEach(function(info) {
    if (!tasas || !tasas[info.base] || !tasas[info.cotiz]) { return; }

    const tasa   = convertir(1, info.base, info.cotiz, tasas);
    const cambio = calcularCambioSimulado(info.par);
    const esFav  = esFavorito(info.par);

    const li = document.createElement('li');
    li.className = 'tendencia-item';

    // Icono
    const divIcono = document.createElement('div');
    divIcono.className = 'tendencia-item__icono';
    divIcono.setAttribute('aria-hidden', 'true');
    divIcono.textContent = info.icono;

    // Info
    const divInfo = document.createElement('div');
    divInfo.className = 'tendencia-item__info';

    const pPar = document.createElement('p');
    pPar.className = 'tendencia-item__par';
    pPar.textContent = info.par;

    const pNombre = document.createElement('p');
    pNombre.className = 'tendencia-item__nombre';
    pNombre.textContent = info.nombre;

    divInfo.appendChild(pPar);
    divInfo.appendChild(pNombre);

    // Valores
    const divValores = document.createElement('div');
    divValores.className = 'tendencia-item__valores';

    const pTasa = document.createElement('p');
    pTasa.className = 'tendencia-item__tasa';
    pTasa.textContent = formatearNumero(tasa);

    const pCambio = document.createElement('p');
    pCambio.className = 'tendencia-item__cambio ' +
      (cambio >= 0 ? 'tendencia-item__cambio--positivo' : 'tendencia-item__cambio--negativo');
    pCambio.textContent = (cambio >= 0 ? '+' : '') + (cambio * 100).toFixed(2) + '%';

    divValores.appendChild(pTasa);
    divValores.appendChild(pCambio);

    // Botón favorito
    const btnFav = document.createElement('button');
    btnFav.className = 'btn-fav-tendencia' + (esFav ? ' btn-fav-tendencia--activo' : '');
    btnFav.setAttribute('aria-label', (esFav ? 'Quitar ' : 'Añadir ') + info.par + ' de favoritos');
    btnFav.setAttribute('aria-pressed', String(esFav));
    btnFav.textContent = '⭐';
    btnFav.addEventListener('click', function() {
      toggleFavorito(info.par);
    });

    li.appendChild(divIcono);
    li.appendChild(divInfo);
    li.appendChild(divValores);
    li.appendChild(btnFav);
    elListaTendencias.appendChild(li);
  });
}

/* ══════════════════════════════════════════════
   GRÁFICO SIMULADO 24H
══════════════════════════════════════════════ */
function animarGrafico() {
  const puntos = [55, 40, 48, 30, 42, 20, 35, 15, 28, 10, 22, 5];
  const ancho  = 260;
  const alto   = 58;
  const paso   = ancho / (puntos.length - 1);

  let d = 'M 0 ' + (alto - puntos[0]);
  puntos.forEach(function(y, i) {
    if (i === 0) { return; }
    const x  = i * paso;
    const py = alto - y;
    const cpx = x - paso / 2;
    d += ' C ' + cpx + ' ' + (alto - puntos[i - 1]) + ' ' + cpx + ' ' + py + ' ' + x + ' ' + py;
  });
  // Cerrar relleno
  d += ' L ' + ancho + ' ' + alto + ' L 0 ' + alto + ' Z';
  elPathGrafico.setAttribute('d', d);
}

/* ══════════════════════════════════════════════
   INTERCAMBIAR MONEDAS
══════════════════════════════════════════════ */
function intercambiarMonedas() {
  const temp = elSelOrigen.value;
  elSelOrigen.value  = elSelDestino.value;
  elSelDestino.value = temp;

  actualizarBadge('origen',  elSelOrigen.value);
  actualizarBadge('destino', elSelDestino.value);

  elBtnIntercambiar.classList.add('girando');
  elBtnIntercambiar.addEventListener('animationend', function handler() {
    elBtnIntercambiar.classList.remove('girando');
    elBtnIntercambiar.removeEventListener('animationend', handler);
  });

  vibrar(40);
  reproducirClick();
  actualizarResultado();
}

/* ══════════════════════════════════════════════
   NAVEGACIÓN POR PESTAÑAS
══════════════════════════════════════════════ */
const secciones = {
  conversor:  document.getElementById('seccion-conversor'),
  historial:  document.getElementById('seccion-historial'),
  favoritos:  document.getElementById('seccion-favoritos'),
};

const botonesNav = document.querySelectorAll('.barra-nav__btn');

function cambiarPestana(tab) {
  Object.keys(secciones).forEach(function(key) {
    secciones[key].classList.toggle('seccion--activa', key === tab);
    secciones[key].classList.toggle('seccion--oculta', key !== tab);
  });

  botonesNav.forEach(function(btn) {
    const activo = btn.dataset.tab === tab;
    btn.classList.toggle('barra-nav__btn--activo', activo);
    btn.setAttribute('aria-current', activo ? 'page' : 'false');
  });

  reproducirClick();

  if (tab === 'historial') { renderizarHistorial(); }
  if (tab === 'favoritos') { renderizarFavoritos(); }
}

/* ══════════════════════════════════════════════
   EVENTOS
══════════════════════════════════════════════ */
function registrarEventos() {
  // Cantidad
  elCantidad.addEventListener('input', actualizarResultado);

  // Selector origen
  elSelOrigen.addEventListener('change', function() {
    actualizarBadge('origen', elSelOrigen.value);
    vibrar(20);
    actualizarResultado();
  });

  // Selector destino
  elSelDestino.addEventListener('change', function() {
    actualizarBadge('destino', elSelDestino.value);
    vibrar(20);
    actualizarResultado();
  });

  // Intercambiar
  elBtnIntercambiar.addEventListener('click', function() {
    intercambiarMonedas();
  });

  // Barra de navegación
  botonesNav.forEach(function(btn) {
    btn.addEventListener('click', function() {
      cambiarPestana(btn.dataset.tab);
    });
  });

  // Explorar pares
  elBtnExplorar.addEventListener('click', function() {
    vibrar([30, 20, 30]);
    reproducirClick();
    // Llevar al usuario a Favoritos como destino informativo
    cambiarPestana('favoritos');
  });
}

/* ══════════════════════════════════════════════
   INICIALIZACIÓN
══════════════════════════════════════════════ */
async function init() {
  mostrarLoader();

  tasas = await obtenerTasas();

  if (!tasas) {
    ocultarLoader();
    elTextoSync.textContent = 'Error al cargar tasas';
    return;
  }

  poblarSelectores(tasas);
  actualizarResultado();
  renderizarTendencias();
  animarGrafico();
  registrarEventos();

  ocultarLoader();
}

init();

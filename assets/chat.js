// Video
const film = document.querySelector('.film video'), filmButton = document.querySelector('.film button');
if (film) {
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  let stopped = still.matches;
  const paint = () => { filmButton.textContent = film.paused ? 'Reproducir video' : 'Pausar video'; };
  film.addEventListener('play', paint); film.addEventListener('pause', paint); paint();
  filmButton.addEventListener('click', () => { stopped = !film.paused; film.paused ? film.play().catch(() => {}) : film.pause(); });
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) film.pause(); else if (!stopped) film.play().catch(() => {});
  }, { threshold: .25 }).observe(film);
}
// Chat de cotizaciones
const API = 'https://dwelling-isolated-viewpoint.ngrok-free.dev/web', MAIL = 'valenzuelaangel207@gmail.com';
const chat = document.querySelector('#chat'), log = document.querySelector('#chat-log'), form = document.querySelector('#chat-form');
const field = form.elements.texto, send = form.querySelector('button'), headers = { 'ngrok-skip-browser-warning': '1' };
let session, busy = false, checked = false;
try { session = sessionStorage.getItem('sahuaro-chat'); } catch {}
if (!session) { session = crypto.randomUUID(); try { sessionStorage.setItem('sahuaro-chat', session); } catch {} }
const add = (text, who) => {
  const p = document.createElement('p'); p.className = 'bubble ' + who; p.textContent = text; log.append(p); log.scrollTop = log.scrollHeight; return p;
};
const offerMail = text => {
  const p = add(text + ' ', 'assistant'), a = document.createElement('a');
  a.href = `mailto:${MAIL}?subject=${encodeURIComponent('Quiero una cotización')}`; a.textContent = 'Escríbenos por correo'; p.append(a); log.scrollTop = log.scrollHeight;
};
const call = async (options, ms) => {
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), ms);
  try { return await fetch(API, { ...options, signal: stop.signal }); } finally { clearTimeout(timer); }
};
const tip = document.querySelector('.chat-tip');
const hideTip = () => { tip.hidden = true; try { sessionStorage.setItem('sahuaro-globo', '1'); } catch {} };
let seen = false;
try { seen = sessionStorage.getItem('sahuaro-globo'); } catch {}
if (!seen) setTimeout(() => { if (!chat.open && !checked) tip.hidden = false; }, 4000);
document.querySelector('.chat-tip-close').addEventListener('click', hideTip);
const open = async () => {
  hideTip();
  if (document.body.classList.contains('menu-open')) document.querySelector('.menu').click();
  chat.showModal(); field.focus();
  if (checked) return;
  checked = true;
  try {
    const r = await call({ headers }, 8000);
    if (!r.ok) throw 0;
    add('Hola, soy el asistente virtual de Sahuaro. Cuéntame de tu negocio y qué te gustaría resolver, y preparo tu solicitud de cotización.', 'assistant');
  } catch {
    checked = false; log.textContent = ''; offerMail('El asistente no está disponible en este momento.');
  }
};
document.querySelectorAll('[data-chat]').forEach(b => b.addEventListener('click', open));
document.querySelector('#chat-close').addEventListener('click', () => chat.close());
chat.addEventListener('click', e => { if (e.target === chat) chat.close(); });
field.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });
form.addEventListener('submit', async e => {
  e.preventDefault();
  const text = field.value.trim();
  if (!text || busy) return;
  busy = true; send.disabled = true; add(text, 'customer'); field.value = '';
  const wait = add('Escribiendo…', 'assistant');
  try {
    const r = await call({ method: 'POST', headers: { ...headers, 'content-type': 'application/json' }, body: JSON.stringify({ sesion: session, texto: text }) }, 60000);
    if (r.status === 429) { wait.remove(); offerMail('Ya fueron muchos mensajes por ahora.'); }
    else { if (!r.ok) throw 0; wait.textContent = (await r.json()).respuesta; log.scrollTop = log.scrollHeight; }
  } catch { wait.remove(); field.value = text; offerMail('No se pudo enviar tu mensaje. Inténtalo otra vez.'); }
  busy = false; send.disabled = false; field.focus();
});

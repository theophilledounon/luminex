
// Hamburger menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});
 
// Navbar hide on scroll
const navbar = document.getElementById('navbar');
let lastY = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('hidden', y > lastY && y > 80);
  lastY = y;
}, {passive: true});
 
// Simulateur interactif
const RATE_USD = 592;
const simInput = document.getElementById('simInput');
const simResult = document.getElementById('simResult');
const simFee = document.getElementById('simFee');
const wuFee = document.getElementById('wu-fee');
const mgFee = document.getElementById('mg-fee');
const dcFee = document.getElementById('dc-fee');
const savings = document.getElementById('savings');
 
function updateSim() {
  const amt = parseFloat(simInput.value) || 0;
  const dc = amt * 0.008;
  const wu = amt * 0.08;
  const mg = amt * 0.07;
  const saved = wu - dc;
  const receive = Math.round((amt - dc) * RATE_USD);
  simResult.textContent = receive.toLocaleString('fr-FR');
  simFee.textContent = `✓ Frais : 0.8% — Soit ${dc.toFixed(2)} USD`;
  wuFee.textContent = `−${wu.toFixed(2)} USD`;
  mgFee.textContent = `−${mg.toFixed(2)} USD`;
  dcFee.textContent = `−${dc.toFixed(2)} USD`;
  savings.textContent = `+${saved.toFixed(2)} USD`;
}
simInput.addEventListener('input', updateSim);
updateSim();
 
 
function animCount(el, target, suffix, decimals, duration) {
  let start = null;
  const step = (ts) => {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const val = target * ease;
    el.textContent = (decimals ? val.toFixed(decimals) : Math.round(val)) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
 
let counted = false;
const impactSection = document.querySelector('.impact');
new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !counted) {
    counted = true;
    animCount(document.getElementById('c1'), 70, 'M$', 0, 2000);
    animCount(document.getElementById('c2'), 10, '%', 1, 2000);
    animCount(document.getElementById('c3'), 0.8, '%', 1, 2000);
  }
}, { threshold: 0.3 }).observe(impactSection);
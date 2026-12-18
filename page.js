const menu = document.querySelector('.menu');
const links = [...menu.querySelectorAll('a')];
menu.classList.add('ready');
const sections = links.map(link => document.querySelector(link.hash));
const otherLanguage = document.querySelector('.languages a:not([aria-current])');
const base = otherLanguage.getAttribute('href');
const ids = document.documentElement.lang === 'es'
  ? ['privacy','terms','music','contact']
  : ['privacidad','terminos','musica','contacto'];

let lastIndex = -1;
function currentSection() {
  let index = 0;
  const boundary = Math.max(120, Math.min(230, innerHeight * .32));
  menu.classList.toggle('docked', menu.getBoundingClientRect().top <= .5);
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= boundary) index = i;
  });
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) index = links.length - 1;
  if (lastIndex !== index) {
    links.forEach((link, i) => {
      if (index === i) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    lastIndex = index;
  }
  const destination = base + (index > 0 || scrollY > 250 ? '#' + ids[index] : '');
  if (otherLanguage.getAttribute('href') !== destination) otherLanguage.setAttribute('href', destination);
}
window.addEventListener('scroll', currentSection, {passive:true});
window.addEventListener('resize', currentSection);
window.addEventListener('pageshow', currentSection);
currentSection();

const copyButton = document.querySelector('.copy');
const credit = document.querySelector('.attribution');
const statusLine = document.querySelector('[role="status"]');
const caption = copyButton.textContent;
let reset;
copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  clearTimeout(reset);
  try {
    await navigator.clipboard.writeText(credit.textContent);
    copyButton.textContent = copyButton.dataset.done;
    statusLine.textContent = copyButton.dataset.done;
    reset = setTimeout(() => {
      copyButton.textContent = caption;
      statusLine.textContent = '';
    }, 2800);
  } catch {
    credit.hidden = false;
    const range = document.createRange();
    range.selectNodeContents(credit);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    statusLine.textContent = copyButton.dataset.fallback;
  }
});

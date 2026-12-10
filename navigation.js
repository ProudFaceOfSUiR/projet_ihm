const links = [...document.querySelectorAll('.dock a')];
const sections = links.map(link => document.querySelector(link.hash));

function markSection() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const index = atEnd ? sections.length - 1 : Math.max(0, sections.findLastIndex(
    section => section.getBoundingClientRect().top <= window.innerHeight * 0.35
  ));
  links.forEach((link, i) => {
    if (i === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', markSection, { passive: true });
window.addEventListener('resize', markSection);
window.addEventListener('pageshow', markSection);
markSection();

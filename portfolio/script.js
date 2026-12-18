// Highlight the active menu link and show the current year
document.getElementById('year').textContent = new Date().getFullYear();
const links = document.querySelectorAll('nav a');
links.forEach(link => link.addEventListener('click', e => {
  e.preventDefault();
  document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
}));
window.addEventListener('scroll', () => {
  let current = '';
  document.querySelectorAll('section').forEach(s => {
    if (window.scrollY >= s.offsetTop - 80) current = s.id;
  });
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
});

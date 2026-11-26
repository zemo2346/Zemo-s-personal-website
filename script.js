// Smoothly scroll to in-page links when their target exists.
document.querySelectorAll('nav a, .pixel-button').forEach((link) => {
  link.addEventListener('click', (event) => {
    const href = link.getAttribute('href');
    if (!href?.startsWith('#')) return;

    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
// Move the character's pupils toward the pointer when the character is present.
const character = document.querySelector('.character-container');
const pupils = document.querySelectorAll('.eye-pupil');

if (character && pupils.length) {
  document.addEventListener('mousemove', (event) => {
    const rect = character.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const y = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const moveX = Math.max(-1, Math.min(1, x)) * 3;
    const moveY = Math.max(-1, Math.min(1, y)) * 2;

    pupils.forEach((pupil) => {
      pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
  });
}
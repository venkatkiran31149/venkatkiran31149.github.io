// Contact button
document.querySelector(".btn-contact").addEventListener("click", () => {
  window.location.href = "mailto:kiran@example.com";
});

// Toggle project info
document.querySelectorAll('.btn-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const info = btn.nextElementSibling;
    info.style.display = info.style.display === 'block' ? 'none' : 'block';
  });
});

// Nav highlight
const sections = document.querySelectorAll('.slide');
const navLinks = document.querySelectorAll('nav ul li a');

function activateNavLink() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.scrollY >= sectionTop - sectionHeight / 2) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', activateNavLink);

// ---------- PARTICLE BACKGROUND ----------
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for (let i = 0; i < 100; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 3 + 1,
    dx: (Math.random() - 0.5) * 2,
    dy: (Math.random() - 0.5) * 2,
    color: `hsl(${Math.random() * 360}, 100%, 50%)`
  });
}

// Mouse for interaction
let mouse = { x: null, y: null };
let influenceRadius = 100;

document.querySelectorAll('.slide').forEach(section => {
  section.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  section.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });
});

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color; // keep colors
    ctx.fill();

    p.x += p.dx;
    p.y += p.dy;

    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

    if (mouse.x && mouse.y) {
      let distX = p.x - mouse.x;
      let distY = p.y - mouse.y;
      let distance = Math.sqrt(distX * distX + distY * distY);

      if (distance < influenceRadius) {
        let angle = Math.atan2(distY, distX);
        let force = (influenceRadius - distance) / influenceRadius * 1.5;
        p.dx += Math.cos(angle) * force;
        p.dy += Math.sin(angle) * force;
      }
    }

    p.dx *= 0.98;
    p.dy *= 0.98;
  });

  requestAnimationFrame(animateParticles);
}

animateParticles();

// ---------- FLOATING SKILLS ----------
const skillsContainer = document.getElementById('skills-right');
const skills = skillsContainer.querySelectorAll('.skill');
const skillData = [];

window.addEventListener('load', () => {
  const containerWidth = skillsContainer.offsetWidth;
  const containerHeight = skillsContainer.offsetHeight;

  skills.forEach(skill => {
    const x = Math.random() * (containerWidth - skill.offsetWidth);
    const y = Math.random() * (containerHeight - skill.offsetHeight);
    const dx = (Math.random() - 0.5) * 1.5;
    const dy = (Math.random() - 0.5) * 1.5;

    skill.style.left = x + 'px';
    skill.style.top = y + 'px';

    skillData.push({ element: skill, x, y, dx, dy });
  });

  function animateSkills() {
    skillData.forEach(s => {
      s.x += s.dx;
      s.y += s.dy;

      if (s.x < 0 || s.x + s.element.offsetWidth > skillsContainer.offsetWidth) s.dx *= -1;
      if (s.y < 0 || s.y + s.element.offsetHeight > skillsContainer.offsetHeight) s.dy *= -1;

      s.element.style.left = s.x + 'px';
      s.element.style.top = s.y + 'px';
    });
    requestAnimationFrame(animateSkills);
  }

  animateSkills();
});


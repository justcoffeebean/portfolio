// ── Navbar scroll effect
const navbar = document.getElementById('navbar')
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50)
})

// ── Mobile menu toggle
const menuToggle = document.getElementById('menuToggle')
const mobileMenu = document.getElementById('mobileMenu')

menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open')
})

// Close mobile menu when a link is clicked
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open')
  })
})

// ── Scroll reveal animation
const reveals = document.querySelectorAll('.section, .project-card, .skill-group, .about-card, .timeline-item, .contact-card')

reveals.forEach(el => el.classList.add('reveal'))

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible')
    }
  })
}, { threshold: 0.1 })

reveals.forEach(el => observer.observe(el))

// ── Active nav link highlight on scroll
const sections = document.querySelectorAll('section[id]')
const navLinks = document.querySelectorAll('.nav-links a')

window.addEventListener('scroll', () => {
  let current = ''
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.getAttribute('id')
    }
  })

  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}` ? '#4ade80' : ''
  })
})

// ── Smooth typing effect for hero title
const heroTitle = document.querySelector('.hero-title')
if (heroTitle) {
  heroTitle.style.opacity = '1'
}
const tabs = document.querySelectorAll('.portfolio-tab');
const panels = document.querySelectorAll('.portfolio-panel');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const target = tab.dataset.tab;
    panels.forEach(panel => {
      if (panel.id === target) {
        panel.classList.add('active');
        panel.style.display = 'flex';
      } else {
        panel.classList.remove('active');
        panel.style.display = 'none';
      }
    });
  });
});


// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
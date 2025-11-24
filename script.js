
const logo = document.getElementById("site-logo");
const scrollRange = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--scroll-range"));
const maxDesktop = 800; 
const minDesktop = 60;

window.addEventListener("scroll", () => {
  const y = Math.min(window.scrollY, scrollRange);
  const s = y / scrollRange;

  
  let newWidth;

  if (window.innerWidth > 1200) {
    newWidth = maxDesktop - (maxDesktop - minDesktop) * s; 
  } else if (window.innerWidth > 600) {
    newWidth = 50 * (1 - 0.5 * s); 
  } else {
    newWidth = 40 * (1 - 0.5 * s); 
  }

  if (window.innerWidth > 1200) {
    logo.style.width = `${newWidth}px`;
  } else {
    logo.style.width = `${newWidth}vw`;
  }
});


document.querySelectorAll(".hotspot").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.dataset.target);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const options = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1
  };

  const tutorials = [
    { id: "tutorial-bookmark", class: "bg-bookmark" },
    { id: "tutorial-handmade", class: "bg-handmade" },
    { id: "tutorial-triangle", class: "bg-triangle" }
  ];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        tutorials.forEach(t => document.body.classList.remove(t.class));
        const found = tutorials.find(t => t.id === entry.target.id);
        document.body.classList.add(found.class);
      }
    });
  }, options);

  tutorials.forEach(t => {
    const element = document.getElementById(t.id);
    if (element) observer.observe(element);
  });
});

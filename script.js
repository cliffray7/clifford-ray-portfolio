const cursor = document.getElementById("cursor");
const ring = document.getElementById("cursorRing");

let mx = 0;
let my = 0;
let rx = 0;
let ry = 0;

if (cursor && ring && window.matchMedia("(pointer: fine)").matches) {
  document.addEventListener("mousemove", (event) => {
    mx = event.clientX;
    my = event.clientY;
    cursor.style.left = `${mx - 5}px`;
    cursor.style.top = `${my - 5}px`;
  });

  const animateRing = () => {
    rx += (mx - rx - 20) * 0.12;
    ry += (my - ry - 20) * 0.12;
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    requestAnimationFrame(animateRing);
  };

  animateRing();

  document.querySelectorAll("a, button, input, textarea").forEach((element) => {
    element.addEventListener("mouseenter", () => {
      cursor.style.transform = "scale(2)";
      ring.style.transform = "scale(1.5)";
      ring.style.opacity = "0.8";
    });

    element.addEventListener("mouseleave", () => {
      cursor.style.transform = "scale(1)";
      ring.style.transform = "scale(1)";
      ring.style.opacity = "0.5";
    });
  });
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add("visible"), index * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
  });
});

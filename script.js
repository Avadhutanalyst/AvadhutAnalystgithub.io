const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
navLinks?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
}));
const roleNode = document.getElementById("rotatingRole");
const roles = ["SQL & Power BI", "Python & Pandas", "Business Analytics", "Data Storytelling"];
let roleIndex = 0;
if (roleNode) {
  setInterval(() => {
    roleNode.classList.add("role-fade");
    setTimeout(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      roleNode.textContent = roles[roleIndex];
      roleNode.classList.remove("role-fade");
    }, 220);
  }, 2300);
}
document.getElementById("year").textContent = new Date().getFullYear();
if (window.lucide) lucide.createIcons();

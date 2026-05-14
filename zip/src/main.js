import "./styles/style.css";
import { MainLayout } from "./layouts/MainLayout.js";
import { router } from "./utils/router.js";

// 🔥 GLOBAL STATE
let isCollapsed = localStorage.getItem("sidebar") === "true";

const root = document.querySelector("#app");

// 🔥 RENDER APP
function renderApp() {
  root.innerHTML = MainLayout({ isCollapsed });

  attachEvents();
  router();
}

// 🔥 GLOBAL EVENTS
function attachEvents() {

  // Sidebar toggle
  const toggleBtn = document.getElementById("toggleSidebar");

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      isCollapsed = !isCollapsed;

      localStorage.setItem("sidebar", isCollapsed);

      renderApp();
    });
  }

  // Mobile menu (unchanged)
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");

      menuBtn.textContent = mobileMenu.classList.contains("hidden")
        ? "☰"
        : "✕";
    });
  }
}

// INIT
renderApp();

// Back/forward navigation
window.addEventListener("popstate", renderApp);
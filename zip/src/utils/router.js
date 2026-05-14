import { Home } from "../pages/Home.js";
import { Login } from "../pages/Login.js";
import { Signup } from "../pages/Signup.js";
import { AdminDashboard } from "../pages/admin/AdminDashboard.js";
import { ResidentDashboard } from "../pages/resident/ResidentDashboard.js";
import { DriverDashboard } from "../pages/driver/DriverDashboard.js";
import { CollectorDashboard } from "../pages/collector/CollectorDashboard.js";
import { Employees } from "../pages/admin/Employees.js";
import { PickupRequests } from "../pages/admin/PickupRequests.js";

import { ResidentRequests } from "../pages/resident/ResidentRequests.js";

import { setupLogin } from "../Js/login.js";
import { setupSignup } from "../Js/signup.js";
import { setupDashboard } from "../Js/dashboard.js";
import { setupEmployees } from "../Js/employees.js";
import { setupPickups } from "../Js/pickups.js";

import { MainLayout } from "../layouts/MainLayout.js";
import { DashboardLayout } from "../layouts/DashboardLayout.js";

const routes = {
  "/": { component: Home, setup: null, layout: "public" },
  "/login": { component: Login, setup: setupLogin, layout: "public" },
  "/signup": { component: Signup, setup: setupSignup, layout: "public" },
  "/adminDashboard": { component: AdminDashboard, setup: setupDashboard, layout: "private" },
  "/residentDashboard": { component: ResidentDashboard, setup: setupDashboard, layout: "private" },
  "/driverDashboard": { component: DriverDashboard, setup: setupDashboard, layout: "private" },
  "/collectorDashboard": { component: CollectorDashboard, setup: setupDashboard, layout: "private" },
  "/employees": { component: Employees, setup: setupEmployees, layout: "private" },
  "/pickupRequests": { component: PickupRequests, setup: setupPickups, layout: "private" },
  "/residentRequests": { component: ResidentRequests,setup: setupDashboard, layout: "private"
  },
};

// 🔥 GLOBAL SIDEBAR STATE
let isCollapsed = localStorage.getItem("sidebar") === "true";

export async function router() {
  const path = window.location.pathname;
  const route = routes[path] || routes["/"];
  const app = document.querySelector("#app");

  if (!route) return;

  // --- PUBLIC ROUTES ---
  if (route.layout === "public") {
    app.innerHTML = MainLayout(route.component());
    if (route.setup) route.setup();
    return;
  }

  // --- PRIVATE ROUTES ---
  try {
    const response = await fetch(
      "http://localhost/takaenda-system/backend/public/index.php/me",
      { credentials: "include" }
    );

    const data = await response.json();

    if (data.status === "success") {
      const pageContent = await route.component();

      // ✅ PASS isCollapsed HERE
      app.innerHTML = DashboardLayout({
        title: "Dashboard",
        role: data.user.role,
        content: pageContent,
        user: data.user,
        isCollapsed
      });

      // 🔥 ATTACH SIDEBAR TOGGLE AFTER RENDER
      attachSidebarToggle();

      if (route.setup) route.setup();

    } else {
      window.history.pushState({}, "", "/login");
      renderLoginDirectly(app);
    }

  } catch (error) {
    console.error("Auth Check Failed:", error);
    window.history.pushState({}, "", "/login");
    renderLoginDirectly(app);
  }
}

// 🔥 SIDEBAR TOGGLE LOGIC
function attachSidebarToggle() {
  const toggleBtn = document.getElementById("toggleSidebar");

  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    isCollapsed = !isCollapsed;

    // persist
    localStorage.setItem("sidebar", isCollapsed);

    // re-render page
    router();
  });
}

// Helper
function renderLoginDirectly(app) {
  const loginRoute = routes["/login"];
  app.innerHTML = MainLayout(loginRoute.component());
  if (loginRoute.setup) loginRoute.setup();
}

// SPA Navigation
document.addEventListener("click", (e) => {
  const link = e.target.closest("[data-link]");
  if (link) {
    e.preventDefault();
    const href = link.getAttribute("href");
    window.history.pushState({}, "", href);
    router();
  }
});

// Back/forward
window.addEventListener("popstate", router);

// Initial load
document.addEventListener("DOMContentLoaded", router);






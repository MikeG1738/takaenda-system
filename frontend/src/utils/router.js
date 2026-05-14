import { Home } from "../pages/Home.js";
import { Login } from "../pages/Login.js";
import { Signup } from "../pages/Signup.js";
import { AdminDashboard } from "../pages/admin/AdminDashboard.js";
import { DriverDashboard } from "../pages/driver/DriverDashboard.js";
import { CollectorDashboard } from "../pages/collector/CollectorDashboard.js";
import { Employees } from "../pages/admin/Employees.js";
import { PickupRequests } from "../pages/admin/PickupRequests.js";
import { Payments } from "../pages/resident/Payments.js";
import { setupPayments } from "../Js/payments.js";
import { ResidentHome } from "../pages/resident/ResidentHome.js";
import { ResidentRequests } from "../pages/resident/ResidentRequests.js";

import { setupResidentRequests } from "../Js/residentRequests.js";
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
  "/residentDashboard": { component: ResidentHome, setup: setupPayments, layout: "private" },
  "/driverDashboard": { component: DriverDashboard, setup: setupDashboard, layout: "private" },
  "/collectorDashboard": { component: CollectorDashboard, setup: setupDashboard, layout: "private" },

  "/employees": { component: Employees, setup: setupEmployees, layout: "private" },
  "/pickupRequests": { component: PickupRequests, setup: setupPickups, layout: "private" },

  "/residentRequests": { component: ResidentRequests, setup: setupResidentRequests, layout: "private" },
  "/payments": { component: Payments, setup: setupPayments, layout: "private" },
};

// 🔥 SIDEBAR STATE
let isCollapsed = localStorage.getItem("sidebar") === "true";

export async function router() {
  const path = window.location.pathname;
  const route = routes[path] || routes["/"];
  const app = document.querySelector("#app");

  if (!route) return;

  // =======================
  // 🌐 PUBLIC ROUTES
  // =======================
  if (route.layout === "public") {
    app.innerHTML = MainLayout(route.component());
    if (route.setup) route.setup();
    return;
  }

  // =======================
  // 🔐 PRIVATE ROUTES (AUTH CHECK)
  // =======================
  try {
    const res = await fetch(
      "http://localhost/takaenda-system/backend/public/index.php/auth/me",
      {
        credentials: "include"
      }
    );

    // 🔥 SAFE PARSING (NO MORE CRASHES)
    const text = await res.text();

    if (!text) {
      console.warn("Empty auth response");
      redirectToLogin(app);
      return;
    }

    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      console.error("Auth JSON parse error:", err, text);
      redirectToLogin(app);
      return;
    }

    console.log("AUTH CHECK:", data);

    if (data.status === "success") {

      const pageContent = await route.component();

      app.innerHTML = DashboardLayout({
        title: "Dashboard",
        role: data.user.role,
        content: pageContent,
        user: data.user,
        isCollapsed
      });

      attachSidebarToggle();

      if (route.setup) route.setup();

    } else {
      redirectToLogin(app);
    }

  } catch (error) {
    console.error("Auth Check Failed:", error);
    redirectToLogin(app);
  }
}

// =======================
// 🔥 SIDEBAR TOGGLE
// =======================
function attachSidebarToggle() {
  const toggleBtn = document.getElementById("toggleSidebar");
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    isCollapsed = !isCollapsed;
    localStorage.setItem("sidebar", isCollapsed);
    router();
  });
}

// =======================
// 🔁 REDIRECT HELPER
// =======================
function redirectToLogin(app) {
  window.history.pushState({}, "", "/login");
  const loginRoute = routes["/login"];
  app.innerHTML = MainLayout(loginRoute.component());
  if (loginRoute.setup) loginRoute.setup();
}

// =======================
// 🔗 SPA NAVIGATION
// =======================
document.addEventListener("click", (e) => {
  const link = e.target.closest("[data-link]");
  if (link) {
    e.preventDefault();
    const href = link.getAttribute("href");
    window.history.pushState({}, "", href);
    router();
  }
});

// =======================
// 🔙 BACK/FORWARD
// =======================
window.addEventListener("popstate", router);

// =======================
// 🚀 INITIAL LOAD
// =======================
document.addEventListener("DOMContentLoaded", router);
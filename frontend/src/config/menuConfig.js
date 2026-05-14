export const menuConfig = {
    admin: [
        {
            title: "OVERVIEW",
            items: [
                { label: "Dashboard", icon: "fa-solid fa-chart-pie", path: "/adminDashboard" },
            ]
        },
        {
            title: "MANAGEMENT",
            items: [
                { label: "Employees", icon: "fa-solid fa-user-plus", path: "/employees" },
                { label: "Residents", icon: "fa-solid fa-house-user", path: "#" },
                { label: "Routes", icon: "fa-solid fa-route", path: "#" }
            ]
        },
        {
            title: "OPERATIONS",
            items: [
                { label: "Pickup Requests", icon: "fa-solid fa-truck-arrow-right", path: "/pickupRequests" },
            ]
        },
        {
            title: "FLEET",
            items: [
                { label: "Trucks", icon: "fa-solid fa-truck", path: "#" },
            ]
        },
        {
            title: "FINANCE",
            items: [
                { label: "Payments", icon: "fa-solid fa-coins", path: "#" }
            ]
        }
    ],

    driver: [
        {
            title: "MAIN",
            items: [
                { label: "Dashboard", icon: "🏠", path: "#" },
                { label: "Routes", icon: "🛣", path: "#" }
            ]
        }
    ],

    collector: [
        {
            title: "MAIN",
            items: [
                { label: "Dashboard", icon: "🏠", path: "#" },
                { label: "Pickups", icon: "📦", path: "#" }
            ]
        }
    ],

    resident: [
        {
            title: "MAIN",
            items: [
                { label: "Dashboard", icon: "fa-solid fa-chart-pie", path: "/residentDashboard" },
                { label: "My Requests", icon: "fa-solid fa-truck-arrow-right", path: "/residentRequests" },
                { label: "Payments", icon: "fa-solid fa-coins", path: "/payments" }
            ]
        }
    ]
};
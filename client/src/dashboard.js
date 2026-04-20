const API_URL = "http://localhost:8000/api/analytics/counts/";

export async function loadDashboardStats() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        updateStats(data);

    } catch (error) {
        console.error("Error loading dashboard stats:", error);
        showError();
    }
}

export function updateStats(data) {
    document.getElementById("policies-count").textContent =
        data.policies_count ?? 0;

    document.getElementById("claims-count").textContent =
        data.claims_count ?? 0;

    document.getElementById("customers-count").textContent =
        data.customers_count ?? 0;

    document.getElementById("payments-count").textContent =
        data.payments_count ?? 0;
}

export function showError() {
    const statElements = [
        "policies-count",
        "claims-count",
        "customers-count",
        "payments-count"
    ];

    statElements.forEach(id => {
        document.getElementById(id).textContent = "Error";
    });
}

export function initDashboard() {
    loadDashboardStats();
}

if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", initDashboard);
}
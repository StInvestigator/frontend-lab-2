const API_URL = "http://localhost:8000/api/analytics/counts/";

async function loadDashboardStats() {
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

function updateStats(data) {
    document.getElementById("policies-count").textContent =
        data.policies_count ?? 0;

    document.getElementById("claims-count").textContent =
        data.claims_count ?? 0;

    document.getElementById("customers-count").textContent =
        data.customers_count ?? 0;

    document.getElementById("payments-count").textContent =
        data.payments_count ?? 0;
}

function showError() {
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

document.addEventListener("DOMContentLoaded", loadDashboardStats);
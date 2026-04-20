const API_URL = "http://localhost:8000/api/policies/";

let currentPage = 1;
const pageSize = 10;
let totalPages = 1;

export async function loadPolicies(page = 1) {
    try {
        const response = await fetch(
            `${API_URL}?page=${page}&page_size=${pageSize}`
        );

        if (!response.ok) {
            throw new Error(`HTTP error ${response.status}`);
        }

        const data = await response.json();

        currentPage = data.page;
        totalPages = data.total_pages;

        renderPolicies(data.items);
        updatePagination();

    } catch (error) {
        console.error("Error loading policies:", error);
        showError();
    }
}

export function renderPolicies(policies) {
    const tbody = document.getElementById("policies-table-body");

    if (!policies.length) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7">No policies found</td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = policies.map(policy => `
        <tr>
            <td>${policy.id}</td>
            <td>${policy.policy_number}</td>
            <td>${policy.policy_type}</td>
            <td>${policy.customer}</td>
            <td>${policy.start_date}</td>
            <td>${policy.end_date ?? "-"}</td>
            <td>${policy.premium}</td>
        </tr>
    `).join("");
}

export function updatePagination() {
    document.getElementById("page-info").textContent =
        `Page ${currentPage} of ${totalPages}`;

    document.getElementById("prev-page").disabled =
        currentPage === 1;

    document.getElementById("next-page").disabled =
        currentPage === totalPages;
}

export function showError() {
    document.getElementById("policies-table-body").innerHTML = `
        <tr>
            <td colspan="7">Failed to load policies</td>
        </tr>
    `;
}

export function initPoliciesPage() {
    const prevBtn = document.getElementById("prev-page");
    const nextBtn = document.getElementById("next-page");

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            if (currentPage > 1) {
                loadPolicies(currentPage - 1);
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            if (currentPage < totalPages) {
                loadPolicies(currentPage + 1);
            }
        });
    }

    loadPolicies();
}

if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", initPoliciesPage);
}
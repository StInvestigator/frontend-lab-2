const API_URL = "http://localhost:8000/api/claims/";

let currentPage = 1;
const pageSize = 10;
let totalPages = 1;

export async function loadClaims(page = 1) {
    try {
        const response = await fetch(
            `${API_URL}?page=${page}&page_size=${pageSize}`
        );

        if (!response.ok) {
            throw new Error(`HTTP error ${response.status}`);
        }

        const data = await response.json();

        totalPages = data.total_pages;
        currentPage = data.page;

        renderClaims(data.items);
        updatePagination();

    } catch (error) {
        console.error("Error loading claims:", error);
        showError();
    }
}

export function renderClaims(claims) {
    const tbody = document.getElementById("claims-table-body");

    if (!claims.length) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5">No claims found</td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = claims.map(claim => `
        <tr>
            <td>${claim.id}</td>
            <td>${claim.policy}</td>
            <td>${claim.claim_date}</td>
            <td>${claim.amount}</td>
            <td>${claim.description}</td>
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
    document.getElementById("claims-table-body").innerHTML = `
        <tr>
            <td colspan="5">Failed to load claims</td>
        </tr>
    `;
}

export function initClaimsPage() {
    const prevBtn = document.getElementById("prev-page");
    const nextBtn = document.getElementById("next-page");

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            if (currentPage > 1) {
                loadClaims(currentPage - 1);
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            if (currentPage < totalPages) {
                loadClaims(currentPage + 1);
            }
        });
    }
    loadClaims();
}

if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", initClaimsPage);
}
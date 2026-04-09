const API_URL = "http://localhost:8000/api/customers/";

let currentPage = 1;
const pageSize = 10;
let totalPages = 1;

async function loadCustomers(page = 1) {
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

        renderCustomers(data.items);
        updatePagination();

    } catch (error) {
        console.error("Error loading customers:", error);
        showError();
    }
}

function renderCustomers(customers) {
    const tbody = document.getElementById("customers-table-body");

    if (!customers.length) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5">No customers found</td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = customers.map(customer => `
        <tr>
            <td>${customer.id}</td>
            <td>${customer.full_name}</td>
            <td>${customer.tax_number}</td>
            <td>${customer.phone}</td>
            <td>${customer.email}</td>
        </tr>
    `).join("");
}

function updatePagination() {
    document.getElementById("page-info").textContent =
        `Page ${currentPage} of ${totalPages}`;

    document.getElementById("prev-page").disabled =
        currentPage === 1;

    document.getElementById("next-page").disabled =
        currentPage === totalPages;
}

function showError() {
    document.getElementById("customers-table-body").innerHTML = `
        <tr>
            <td colspan="5">Failed to load customers</td>
        </tr>
    `;
}

document.getElementById("prev-page").addEventListener("click", () => {
    if (currentPage > 1) {
        loadCustomers(currentPage - 1);
    }
});

document.getElementById("next-page").addEventListener("click", () => {
    if (currentPage < totalPages) {
        loadCustomers(currentPage + 1);
    }
});

document.addEventListener("DOMContentLoaded", () => {
    loadCustomers();
});
import { describe, it, expect, beforeEach } from "vitest";
import { renderCustomers } from "../customers.js";

describe("renderCustomers", () => {

    beforeEach(() => {
        document.body.innerHTML = `
            <table>
                <tbody id="customers-table-body"></tbody>
            </table>
        `;
    });

    it("renders customers correctly", () => {
        const customers = [
            {
                id: 1,
                full_name: "John Doe",
                tax_number: "123",
                phone: "+380000000",
                email: "john@test.com"
            }
        ];

        renderCustomers(customers);

        const row = document.querySelector("tbody tr");

        expect(row).not.toBeNull();
        expect(row.textContent).toContain("John Doe");
        expect(row.textContent).toContain("123");
    });

    it("shows empty message when no customers", () => {
        renderCustomers([]);

        const text = document.querySelector("tbody").textContent;

        expect(text).toContain("No customers");
    });
});
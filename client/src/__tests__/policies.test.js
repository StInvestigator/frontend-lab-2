import { describe, it, expect, beforeEach } from "vitest";
import { renderPolicies } from "../policies.js";

describe("renderPolicies", () => {

    beforeEach(() => {
        document.body.innerHTML = `
            <table>
                <tbody id="policies-table-body"></tbody>
            </table>
        `;
    });

    it("renders policies correctly", () => {
        const policies = [
            {
                id: 1,
                policy_number: "P-1",
                policy_type: "car",
                customer: 5,
                start_date: "2025-01-01",
                end_date: null,
                premium: 100
            }
        ];

        renderPolicies(policies);

        const row = document.querySelector("tbody tr");

        expect(row.textContent).toContain("P-1");
        expect(row.textContent).toContain("car");
    });
});
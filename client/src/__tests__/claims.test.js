import { describe, it, expect, beforeEach } from "vitest";
import { renderClaims } from "../claims.js";

describe("renderClaims", () => {

    beforeEach(() => {
        document.body.innerHTML = `
            <table>
                <tbody id="claims-table-body"></tbody>
            </table>
        `;
    });

    it("renders claims correctly", () => {
        const claims = [
            {
                id: 10,
                policy: 2,
                claim_date: "2026-01-01",
                amount: 500,
                description: "Test claim"
            }
        ];

        renderClaims(claims);

        const row = document.querySelector("tbody tr");

        expect(row.textContent).toContain("10");
        expect(row.textContent).toContain("Test claim");
    });
});
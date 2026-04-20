import { describe, it, expect, beforeEach } from "vitest";
import { updateStats } from "../dashboard.js";

describe("updateStats", () => {

    beforeEach(() => {
        document.body.innerHTML = `
            <p id="policies-count"></p>
            <p id="claims-count"></p>
            <p id="customers-count"></p>
            <p id="payments-count"></p>
        `;
    });

    it("updates stats correctly", () => {
        const data = {
            policies_count: 10,
            claims_count: 5,
            customers_count: 20,
            payments_count: 7
        };

        updateStats(data);

        expect(document.getElementById("policies-count").textContent).toBe("10");
        expect(document.getElementById("claims-count").textContent).toBe("5");
    });
});
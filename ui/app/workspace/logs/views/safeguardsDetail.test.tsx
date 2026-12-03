import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import i18n from "@/lib/i18n";
import { SafeguardsDetail } from "./safeguardsDetail";

describe("SafeguardsDetail", () => {
	afterEach(async () => {
		await i18n.changeLanguage("en");
	});
	it("shows the overall verdict and each tool call", () => {
		const html = renderToStaticMarkup(
			<SafeguardsDetail safeguards={{ requested: true, outcome: "flagged", tool_uses: { call1: "flagged", call2: "not_flagged" } }} />,
		);
		expect(html).toContain('data-testid="logdetails-safeguards-outcome"');
		expect(html).toContain("Flagged");
		expect(html).toContain("call1");
		expect(html).toContain("call2");
		expect(html).toContain("Not flagged");
	});
	it("translates verdicts", async () => {
		await i18n.changeLanguage("de");
		const html = renderToStaticMarkup(<SafeguardsDetail safeguards={{ outcome: "not_flagged", tool_uses: { call1: "not_flagged" } }} />);
		expect(html.match(/Nicht markiert/g)).toHaveLength(2);
	});
	it("renders nothing for a row without a verdict", () => {
		expect(renderToStaticMarkup(<SafeguardsDetail safeguards={{ stage: 1 }} />)).toBe("");
	});
});
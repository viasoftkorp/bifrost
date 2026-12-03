import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import type { LogSafeguards, SafeguardVerdict } from "@/lib/types/logs";
import { cn } from "@/lib/utils";

const verdictKeys = {
	flagged: "logs.tree.flagged",
	not_flagged: "logs.tree.notFlagged",
	unavailable: "logs.tree.verdictUnavailable",
} as const;

const verdictColors: Record<SafeguardVerdict, string> = {
	flagged: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
	not_flagged: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
	unavailable: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
};

function Verdict({ value, testId }: { value: SafeguardVerdict; testId?: string }) {
	const { t } = useTranslation("observability");
	const verdict = value in verdictKeys ? value : "unavailable";
	return (
		<Badge variant="secondary" className={cn(verdictColors[verdict])} data-testid={testId}>
			{t(verdictKeys[verdict])}
		</Badge>
	);
}

/** The safeguard verdict for a reviewed response, with the result of each tool call. */
export function SafeguardsDetail({ safeguards }: { safeguards: LogSafeguards }) {
	if (!safeguards.outcome) return null;
	const tools = Object.entries(safeguards.tool_uses ?? {});
	return (
		<div className="flex flex-col gap-2">
			<Verdict value={safeguards.outcome} testId="logdetails-safeguards-outcome" />
			{tools.length > 0 && (
				<ul className="flex flex-col gap-1 text-xs" data-testid="logdetails-safeguards-tool-uses">
					{tools.map(([id, verdict]) => (
						<li key={id} className="flex items-center gap-2">
							<span className="font-mono break-all">{id}</span>
							<Verdict value={verdict} />
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
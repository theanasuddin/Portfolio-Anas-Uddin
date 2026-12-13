// One date style for every section: "Jan. 2026", "May 2026", "Present".
const MONTHS = ["Jan.", "Feb.", "Mar.", "Apr.", "May", "Jun.", "Jul.", "Aug.", "Sep.", "Oct.", "Nov.", "Dec."];

// Dates in cv.json are calendar dates ("2026-05-15"); read them in UTC so the
// month never shifts with the build machine's time zone.
export function formatMonth(date: string | null | undefined): string {
	if (!date) return "Present";
	const d = new Date(date);
	return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function sameMonth(a: string, b: string | null | undefined): boolean {
	return !!b && formatMonth(a) === formatMonth(b);
}

// "Oct. 2021 – Jun. 2025", or a single month when both ends fall in it.
export function formatRange(start: string, end: string | null | undefined): string {
	return sameMonth(start, end) ? formatMonth(start) : `${formatMonth(start)} – ${formatMonth(end)}`;
}

// Newest first; entries without a date sink to the end.
export function byDateDesc<T>(pick: (item: T) => string | null | undefined) {
	return (a: T, b: T) => (Date.parse(pick(b) ?? "") || 0) - (Date.parse(pick(a) ?? "") || 0);
}

// Shared by every admin report: keep a loaded report for 5 minutes and don't
// load it again just because the browser tab got focus. "Refresh data" is the
// way to ask for new numbers.
export const ADMIN_REPORT_QUERY = { staleTime: 5 * 60_000, refetchOnWindowFocus: false } as const;

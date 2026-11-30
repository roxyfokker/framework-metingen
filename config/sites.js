export default {
	runs: 10,
	screenshots: "none",
	formFactor: "mobile",
	freshnessHours: 0,
	staleAfterHours: 48,
	batchSize: null,
	historyLimit: 120,
	retryErrorsAfterHours: 6,
	failureBackoff: true,
	redirectConfirmations: 3,

	groups: {
		nebula: {
			name: "NEBULA-Xplorer",
			enabled: true,
			description: "Nulmeting en eindmeting van de creative coding spike.",
			sites: [
				{ name: "NEBULA-Xplorer", url: "https://nebulaxplorer.dev.fdnd.nl/" },
			],
		},
	},
};
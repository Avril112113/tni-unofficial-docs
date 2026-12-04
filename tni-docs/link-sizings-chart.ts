import {Chart, ChartData} from "chart.js/auto";

import { TniJsonLinkSizing } from "raw/data-format13-spec";


declare global {
	interface Window {
		LinkSizingsData: TniJsonLinkSizing[];
	}
}


const ctx = document.getElementById("link-sizings-chart") as HTMLCanvasElement | null;
if (!ctx) {
	console.error("Failed to find \"link-sizings-chart\"");
} else {
	// AI generated these color defaults based on just-the-docs dark theme colors, everything else is hand written.
	// Global text and borders
	Chart.defaults.color = "#959396";                        // $nav-child-link-color (axis ticks & default text)
	// Title & Legend
	Chart.defaults.plugins.title.color = "#f5f6fa";          // $body-heading-color
	Chart.defaults.plugins.legend.labels.color = "#e6e1e8";  // $body-text-color
	// Tooltips
	Chart.defaults.plugins.tooltip.backgroundColor = "#302d36"; // $code-background-color
	Chart.defaults.plugins.tooltip.titleColor = "#f5f6fa";      // $body-heading-color
	Chart.defaults.plugins.tooltip.bodyColor = "#e6e1e8";       // $body-text-color
	Chart.defaults.plugins.tooltip.borderColor = "#44434d";     // $border-color
	Chart.defaults.plugins.tooltip.borderWidth = 1;

	const FLOOR_COUNT = 5;
	interface DataPoint {
		x: string;
		y: number;
		bw: number;
		dailyCost: number;
		setupCost: number;
	}
	var data: ChartData<"line",DataPoint[]> = {
		datasets: [],
	};
	window.LinkSizingsData.forEach(sizing => {
		let points: DataPoint[] = [];
		for (let dist = 1; dist <= FLOOR_COUNT; dist++) {
			const setupCost = sizing.costing.setup_fixed + sizing.costing.setup_per_floor * dist;
			const dailyCost = sizing.costing.daily_fixed + sizing.costing.daily_per_floor * dist;
			points.push({
				x: `Floor ${dist}`, y: dailyCost / sizing.link_installed_bw,
				bw: sizing.link_installed_bw,
				dailyCost: dailyCost,
				setupCost: setupCost,
			});
		}
		data.datasets!.push({
			label: `${sizing.title} (${sizing.link_installed_bw}bw)`,
			data: points,
			borderDash: sizing.title.toLowerCase().includes("fiber") ? [6, 4] : [],
		});
	});

	const usdFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2, });
	new Chart(ctx, {
		type: "line",
		data: data,
		options: {
			responsive: true,
			aspectRatio: 1,
			plugins: {
				title: {
					display: true,
					text: "Daily Cost per BW per Floor",
					font: { size: 18, weight: "bold", },
					padding: { top: 5, bottom: 5, },
				},
				tooltip: {
					callbacks: {
						label: (context) => {
							// Access your custom point object via context.raw
							const point = context.raw as DataPoint;
							const label = context.dataset.label ?? '';

							// Returning an array renders each element on a new line in the tooltip
							return [
								`${label}:`,
								`• Cost per BW: ${usdFormatter.format(point.y)} / day`,
								`• Daily Upkeep: ${usdFormatter.format(point.dailyCost)} / day`,
								`• Setup Upkeep: ${usdFormatter.format(point.setupCost)}`,
							];
						},
					},
				},
			},
			scales: {
				x: {
					ticks: {
						minRotation: 45, // Force a 45-degree slant
						maxRotation: 45,
						autoSkip: false, // Optional: prevents Chart.js from hiding labels on smaller screens
					},
				},
				y: {
					ticks: {
						callback: (value) => usdFormatter.format(Number(value)),
					},
				},
			},
		},
	});
}

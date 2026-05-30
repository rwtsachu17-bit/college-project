import React from "react";

import Typography from "@material-ui/core/Typography";
import Grid from "@material-ui/core/Grid";

import SortInfo from "../../components/home-sort-info/home-sort-info.component";

import "./home.styles.css";

const featureHighlights = [
	"Step-by-step explanations",
	"Preset data sets",
	"CSV export",
	"Benchmark comparison",
];

const sortInfo = [
	{
		name: "Bubble Sort",
		url: "/bubble",
		growthClass: "n^2",
	},
	{
		name: "Selection Sort",
		url: "/selection",
		growthClass: "n^2",
	},
	{
		name: "Insertion Sort",
		url: "/insertion",
		growthClass: "n^2",
	},
	{
		name: "Shell Sort",
		url: "/shell",
		growthClass: "n^(3/2)",
	},
	{
		name: "Heap Sort",
		url: "/heap",
		growthClass: "nlogn",
	},
	{
		name: "Counting Sort",
		url: "/counting",
		growthClass: "n+k",
	},
	{
		name: "Radix Sort",
		url: "/radix",
		growthClass: "d(n+k)",
	},
	{
		name: "Merge Sort",
		url: "/merge",
		growthClass: "nlogn",
	},
	{
		name: "Quick Sort",
		url: "/quick",
		growthClass: "nlogn",
	},
];

const Home = () => {
	return (
		<div className="home-page">
			<div className="home-inner-container">
				<Typography variant="h4" component="h1" className="home-title">
					Sorting Algorithm Studio
				</Typography>
				<Typography variant="body1" component="p" className="home-subtitle">
					Compare classic sorting algorithms, inspect every frame, and tune data in real time.
				</Typography>
				<div className="home-feature-strip">
					{featureHighlights.map((feature) => (
						<div key={feature} className="home-feature-pill">
							{feature}
						</div>
					))}
				</div>
				<Grid
					container
					spacing={4}
					direction="row"
					justifyContent="space-between"
					className="home-grid"
				>
					{sortInfo.map(({ name, url, growthClass }) => (
						<SortInfo
							key={name}
							sortName={name}
							url={url}
							growthClass={growthClass}
						/>
					))}
				</Grid>
			</div>
		</div>
	);
};

export default Home;

// const data = {
// 	labels: ["1", "2", "3", "4", "5", "6"],
// 	datasets: [
// 		{
// 			label: "# of Votes",
// 			data: [12, 19, 3, 5, 2, 3],
// 			fill: false,
// 			backgroundColor: "rgb(255, 99, 132)",
// 			borderColor: "rgba(255, 99, 132, 0.2)",
// 		},
// 	],
// };
// const options = {
// 	scales: {
// 		yAxes: [
// 			{
// 				ticks: {
// 					beginAtZero: true,
// 				},
// 			},
// 		],
// 	},
// };
// const LineChart = () => (
// 	<>
// 		<Line data={data} options={options} />
// 	</>
// ); ///

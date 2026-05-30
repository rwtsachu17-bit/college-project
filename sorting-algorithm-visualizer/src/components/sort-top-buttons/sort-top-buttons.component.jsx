import React from "react";

import Button from "@material-ui/core/Button";
import ButtonGroup from "@material-ui/core/ButtonGroup";
import Typography from "@material-ui/core/Typography";
import { Grid } from "@material-ui/core";
import "./sort-top-buttons.styles.css";

const SortTopButtons = ({
	isPlaying,
	handlePlayPause,
	handleReset,
	createNewMoments,
	createPresetMoments,
	handleExportData,
	handleRunBenchmark,
	shownData,
	userInputMode,
	benchmarkReady,
}) => {
	return (
		<>
			<Grid container direction="row" justifyContent="center" className="top-button-row">
				<ButtonGroup className="top-button-group">
					<Button variant="contained" onClick={handlePlayPause}>
						{isPlaying ? "PAUSE" : "SORT"}
					</Button>
					<Button variant="contained" onClick={handleReset}>
						Reset
					</Button>
					{!userInputMode && (
						<Button variant="contained" onClick={createNewMoments}>
							Randomize
						</Button>
					)}
					<Button variant="contained" onClick={handleRunBenchmark}>
						{benchmarkReady ? "Refresh Benchmark" : "Run Benchmark"}
					</Button>
					<Button variant="contained" onClick={handleExportData}>
						Export CSV
					</Button>
				</ButtonGroup>
			</Grid>
			{!userInputMode && (
				<Grid container direction="row" justifyContent="center" className="preset-row">
					<ButtonGroup className="preset-button-group" variant="outlined">
						<Button onClick={() => createPresetMoments("random")}>Random</Button>
						<Button onClick={() => createPresetMoments("sorted")}>Sorted</Button>
						<Button onClick={() => createPresetMoments("reversed")}>Reversed</Button>
						<Button onClick={() => createPresetMoments("nearly")}>Nearly Sorted</Button>
						<Button onClick={() => createPresetMoments("duplicates")}>Duplicates</Button>
						<Button onClick={() => createPresetMoments("wave")}>Wave</Button>
					</ButtonGroup>
				</Grid>
			)}
			<Grid
				container
				direction="row"
				justifyContent="center"
				className="current-data-row"
			>
				<Typography variant="h6" component="h4" className="current-data-text">
					{shownData}
				</Typography>
			</Grid>
		</>
	); ///
};

export default SortTopButtons;

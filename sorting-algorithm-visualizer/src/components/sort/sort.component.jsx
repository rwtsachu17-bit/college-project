import { useCallback, useEffect, useState } from "react";
import { createRandomArray } from "../../utilities/utils";

import Typography from "@material-ui/core/Typography";
import Paper from "@material-ui/core/Paper";

import { benchmarkAlgorithms } from "../../utilities/sort-catalog";
import { createDataPreset, formatArray, sortCatalog } from "../../utilities/sort-helpers";

import SortControls from "../sort-controls/sort-controls.component";
import SortTopSettings from "../sort-top-settings/sort-top-settings.component.jsx";

import ShowBars from "../../components/show-bars/show-bars.component";
import SortTabs from "../sort-tabs/sort-tabs.component";
import SortTopButtons from "../sort-top-buttons/sort-top-buttons.component";

import ImportData from "../import-data/import-data.component";

import "./sort.styles.css";

const Sort = ({ sortingAlgorithm, sortName, sortDescription }) => {
	// Constant values
	const [MINIMUM, MAXIMUM, NUM_ITEMS, BIG_SLIDER, DELAY_AMOUNT] = [
		"min",
		"max",
		"num_items",
		"big_slider",
		"delay_amount",
	];
	const [FORWARD, BACKWARD] = ["forward", "backward"];

	// state for which type of data source we are using
	const [tabIndex, setTabIndex] = useState(0);
	// ALSO: THIS WILL DECIDE WHICH DATA SOURCE TO GET FROM:
	// 0 MEANS IT IS RANDOMIZED, 1 MEANS IMPORTED DATA

	// state for creating the original array
	const [numItems, setNumItems] = useState(10);
	const [min, setMin] = useState(1);
	const [max, setMax] = useState(100);

	// inputed data from the user
	const [userData, setUserData] = useState("3,1,4,1,5,9,2,6,5,3,5");
	const [shownData, setShownData] = useState([10, 9, 8, 7, 6, 5, 4, 3, 2, 1]);
	const [errorMessage, setErrorMessage] = useState("");

	// the set of all arrays
	const [arrayMoments, setArrayMoments] = useState([
		{ wholeArray: [1, 2, 3], highlighted: [] },
	]);
	const [benchmarkResults, setBenchmarkResults] = useState([]);
	const [copyStatus, setCopyStatus] = useState("");

	// Keeps track of the current state of the displayed sort
	const [currentIdx, setCurrentIdx] = useState(0);
	const [isPlaying, setIsPlaying] = useState(false);
	const [speed, setSpeed] = useState(1);
	const [baseDelay, setBaseDelay] = useState(150);

	const activeMoment = arrayMoments[currentIdx] || arrayMoments[0];
	const activeArray = activeMoment.wholeArray || [];
	const activeStats = activeMoment.stats || { comparisons: 0, swaps: 0, writes: 0 };
	const activeMeta =
		sortCatalog.find(
			({ label }) => label.toLowerCase() === sortName.toLowerCase().replace(/!$/, "")
		) || sortCatalog[0];

	const createArrayMoments = useCallback(
		(sourceArray) => {
			setCurrentIdx(0);
			setIsPlaying(false);
			setArrayMoments([...sortingAlgorithm([...sourceArray])]);
			setBenchmarkResults([]);
		},
		[sortingAlgorithm]
	);

	//! Handlers

	// handles when array size, minimum val, or max val changes
	const handleSliderChange = (sliderType) => (_event, newValue) => {
		// const value = Number(e.target.value);
		const newVal = Number(newValue);
		switch (sliderType) {
			case MINIMUM:
				if (newVal < max) {
					setMin(newVal);
					setCurrentIdx(0);
					setIsPlaying(false);
				}
				break;
			case MAXIMUM:
				if (newVal > min) {
					setMax(newVal);
					setCurrentIdx(0);
					setIsPlaying(false);
				}
				break;
			case NUM_ITEMS:
				setNumItems(newVal);
				setCurrentIdx(0);
				setIsPlaying(false);
				break;
			case BIG_SLIDER:
				setIsPlaying(false);
				setCurrentIdx(newVal);
				break;
			case DELAY_AMOUNT:
				setBaseDelay(newVal);
				break;
			default:
				console.log("not a slider type ._.");
		}
	};

	// handles when the user presses play/pause button
	const handlePlayPause = () => {
		if (!(currentIdx === arrayMoments.length - 1))
			setIsPlaying((isPlaying) => !isPlaying);
	};

	const handleBackForward = (direction) => () => {
		if (
			!isPlaying &&
			direction === FORWARD &&
			!(currentIdx === arrayMoments.length - 1)
		) {
			setCurrentIdx((currIdx) => currIdx + 1);
		} else if (!isPlaying && direction === BACKWARD && !(currentIdx === 0)) {
			setCurrentIdx((currIdx) => currIdx - 1);
		}
	};

	const handleReset = () => {
		setIsPlaying(false);
		setCurrentIdx(0);
	};

	const createPresetMoments = (presetKey) => {
		const presetArray = createDataPreset(presetKey, numItems);
		setNumItems(presetArray.length);
		setUserData(presetArray.join(","));
		setShownData(presetArray.join(", "));
		createArrayMoments(presetArray);
	};

	const handleExportData = async () => {
		const csv = activeArray.join(",");
		try {
			await navigator.clipboard.writeText(csv);
			setCopyStatus("CSV copied to clipboard.");
		} catch (_error) {
			const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = `${sortName.replace(/\s+/g, "-").toLowerCase()}-data.csv`;
			link.click();
			URL.revokeObjectURL(url);
			setCopyStatus("CSV downloaded.");
		}
	};

	const handleRunBenchmark = () => {
		const sourceArray = [...arrayMoments[0].wholeArray];
		const results = benchmarkAlgorithms.map(({ key, label, run }) => {
			const benchmarkInput = [...sourceArray];
			const start = performance.now();
			const moments = run(benchmarkInput);
			const duration = performance.now() - start;
			const lastMoment = moments[moments.length - 1] || {};
			const stats = lastMoment.stats || { comparisons: 0, swaps: 0, writes: 0 };

			return {
				key,
				label,
				duration: duration.toFixed(2),
				frames: moments.length,
				comparisons: stats.comparisons,
				swaps: stats.swaps,
				writes: stats.writes,
			};
		});

		setBenchmarkResults(results.sort((a, b) => Number(a.duration) - Number(b.duration)));
	};

	const handleSpeedChange = (e) => {
		const newSpeed = Number(e.target.value);
		setSpeed(newSpeed);
	};

	const createNewMoments = useCallback(() => {
		const firstArr = createRandomArray(numItems, min, max);
		setUserData(firstArr.join(","));
		setShownData(firstArr.join(", "));
		createArrayMoments(firstArr);
	}, [createArrayMoments, max, min, numItems]);

	const createData = (string) => {
		return string
			.split(",")
			.map((num) => num.trim())
			.filter((num) => /^\d+$/.test(num))
			.map((num) => Number(num))
			.filter((num) => num >= 0 && num <= 100)
			.map((num) => Math.floor(num));
	};

	const validateHandler = () => {
		const finalNums = createData(userData);
		// now the array will be of numbers
		// if the array is too short, have empty array with no highlights
		if (finalNums.length < 5) {
			setErrorMessage("Not enough numbers.");
			return;
		}
		// otherwise if array long enough, create new array moments
		// and display the correct array
		setErrorMessage("");
		setNumItems(finalNums.length);
		setShownData(finalNums.join(", "));
		createArrayMoments(finalNums);
	};

	// Use effects: make sure to create all the moments + start interval when time is right
	useEffect(() => {
		if (tabIndex === 0) {
			createNewMoments();
		}
	}, [createNewMoments, tabIndex]);

	useEffect(() => {
		setShownData(formatArray(arrayMoments[0].wholeArray));
		setUserData(arrayMoments[0].wholeArray.join());
	}, [arrayMoments]);

	useEffect(() => {
		let interval;

		if (isPlaying && currentIdx < arrayMoments.length - 2) {
			interval = setInterval(() => {
				setCurrentIdx((oldVal) =>
					oldVal === arrayMoments.length - 1 ? oldVal : oldVal + 1
				);
			}, baseDelay / speed);
		}
		return () => clearInterval(interval);
	}, [arrayMoments.length, baseDelay, currentIdx, isPlaying, speed]);

	useEffect(() => {
		if (currentIdx === arrayMoments.length - 1) {
			setIsPlaying(false);
		}
	}, [arrayMoments.length, currentIdx]);

	// this use effect adds event listener to doc for key events
	useEffect(() => {
		function keyEvents(event) {
			const [left, right, space] = [37, 39, 32];
			const code = event.which;

			if (code === left && !isPlaying && currentIdx > 0) {
				setCurrentIdx((currIdx) => currIdx - 1);
				return;
			}

			if (code === right && !isPlaying && currentIdx < arrayMoments.length - 1) {
				setCurrentIdx((currIdx) => currIdx + 1);
				return;
			}

			if (code === space && currentIdx !== arrayMoments.length - 1) {
				setIsPlaying((oldVal) => !oldVal);
			}
		}

		window.addEventListener("keyup", keyEvents);
		return () => window.removeEventListener("keyup", keyEvents);
	}, [isPlaying, currentIdx, arrayMoments.length]);

	return (
		<div className="sorting-container-div">
			<div className="sorting-component-inner-container">
				<Typography variant="h4" component="h1" className="sort-title">
					{sortName}
				</Typography>
				<div className="sort-meta-grid">
					<Paper className="sort-meta-card" elevation={0}>
						<Typography variant="overline">Algorithm</Typography>
						<Typography variant="h6">{activeMeta.label}</Typography>
						<Typography variant="body2">{activeMeta.description}</Typography>
					</Paper>
					<Paper className="sort-meta-card" elevation={0}>
						<Typography variant="overline">Complexity</Typography>
						<Typography variant="h6">{activeMeta.complexity}</Typography>
						<Typography variant="body2">
							Stable: {activeMeta.stable ? "Yes" : "No"} · In place: {activeMeta.inPlace ? "Yes" : "No"}
						</Typography>
					</Paper>
					<Paper className="sort-meta-card" elevation={0}>
						<Typography variant="overline">Current Frame</Typography>
						<Typography variant="h6">{currentIdx + 1} / {arrayMoments.length}</Typography>
						<Typography variant="body2">
							{activeMoment.action || "Ready"}
						</Typography>
					</Paper>
				</div>
				<SortTabs
					tabValue={tabIndex}
					setTabValue={setTabIndex}
					panel1={
						<SortTopSettings
							numItems={numItems}
							handleNumItemsChange={handleSliderChange(NUM_ITEMS)}
							minValue={min}
							handleMinValueChange={handleSliderChange(MINIMUM)}
							maxValue={max}
							handleMaxValueChange={handleSliderChange(MAXIMUM)}
							baseDelay={baseDelay}
							handleBaseDelayChange={handleSliderChange(DELAY_AMOUNT)}
						/>
					}
					panel2={
						<ImportData
							data={userData}
							setData={setUserData}
							validateHandler={validateHandler}
							errorMessage={errorMessage}
						/>
					}
					endControlsData={
						<SortTopButtons
							handlePlayPause={handlePlayPause}
							isPlaying={isPlaying}
							handleReset={handleReset}
							createNewMoments={createNewMoments}
							createPresetMoments={createPresetMoments}
							handleExportData={handleExportData}
							handleRunBenchmark={handleRunBenchmark}
							shownData={shownData}
							userInputMode={tabIndex}
							benchmarkReady={benchmarkResults.length > 0}
						/>
					}
				/>

				<div className="sort-step-panel">
					<div className="sort-step-copy">
						<Typography variant="overline">Step explanation</Typography>
						<Typography variant="h6">{activeMoment.action || "Ready to sort"}</Typography>
						<Typography variant="body1">{activeMoment.details || sortDescription}</Typography>
					</div>
					<div className="sort-step-stats">
						<div>
							<span>Comparisons</span>
							<strong>{activeStats.comparisons}</strong>
						</div>
						<div>
							<span>Swaps</span>
							<strong>{activeStats.swaps}</strong>
						</div>
						<div>
							<span>Writes</span>
							<strong>{activeStats.writes}</strong>
						</div>
					</div>
				</div>

				<ShowBars
					currentArray={activeArray}
					highlightedBars={activeMoment.highlighted || []}
				/>

				<SortControls
					handleSliderChange={handleSliderChange(BIG_SLIDER)}
					sliderValue={currentIdx}
					max={arrayMoments.length - 1}
					handleBackwards={handleBackForward(BACKWARD)}
					handleForwards={handleBackForward(FORWARD)}
					handlePlayPause={handlePlayPause}
					isPlaying={isPlaying}
					speedValue={speed}
					handleSpeedChange={handleSpeedChange}
				/>
				<div className="under-sort-content">
					<Typography variant="body1" component="p">
						There are {arrayMoments.length} "frames" in this sort.
					</Typography>
					{sortDescription}
					{copyStatus && (
						<Typography variant="body2" component="p" className="copy-status-text">
							{copyStatus}
						</Typography>
					)}
					{benchmarkResults.length > 0 && (
						<div className="benchmark-panel">
							<Typography variant="overline">Benchmark comparison on current data</Typography>
							<div className="benchmark-grid">
								{benchmarkResults.map((result) => (
									<Paper key={result.key} className="benchmark-card" elevation={0}>
										<Typography variant="subtitle1">{result.label}</Typography>
										<Typography variant="body2">{result.duration} ms</Typography>
										<Typography variant="body2">
											Frames: {result.frames} · Comparisons: {result.comparisons}
										</Typography>
										<Typography variant="body2">
											Swaps: {result.swaps} · Writes: {result.writes}
										</Typography>
									</Paper>
								))}
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default Sort;

// useEffect(() => {
// 	console.log(`Array size: ${arrayMoments[0].length}, index: ${currentIdx}`);
// }, [currentIdx]);

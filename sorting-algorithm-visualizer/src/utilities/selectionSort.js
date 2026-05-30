import { createSortMoment, createSortStats } from "./sort-helpers";

export const selectionSort = (array) => {
	const moments = [];
	const stats = createSortStats();
	const newArr = [...array];

	const pushMoment = (highlighted, action, details) => {
		moments.push(createSortMoment(newArr, highlighted, action, details, stats));
	};

	pushMoment([], "Initial array", "Selection sort scans the unsorted suffix one pass at a time.");

	const numItems = newArr.length;
	for (let i = 0; i < numItems - 1; ++i) {
		let minIdx = i;
		for (let j = i + 1; j < numItems; j++) {
			stats.comparisons += 1;
			pushMoment(
				[i, j, minIdx],
				"Scanning for the smallest value",
				`Comparing ${newArr[j]} against the current minimum ${newArr[minIdx]}.`
			);
			if (newArr[j] < newArr[minIdx]) {
				minIdx = j;
				pushMoment(
					[i, minIdx],
					"New minimum found",
					"The smallest value in this pass has changed."
				);
			}
		}
		if (minIdx !== i) {
			[newArr[minIdx], newArr[i]] = [newArr[i], newArr[minIdx]];
			stats.swaps += 1;
			stats.writes += 2;
			pushMoment(
				[i, minIdx],
				"Placing the next sorted item",
				"The smallest remaining value moves into its final position."
			);
		}
	}

	pushMoment([], "Selection sort complete", "Every pass placed one item into its final position.");
	return moments;
};

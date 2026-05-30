import { createSortMoment, createSortStats } from "./sort-helpers";

export const bubbleSort = (array) => {
	const moments = [];
	const stats = createSortStats();

	const pushMoment = (highlighted, action, details) => {
		moments.push(createSortMoment(array, highlighted, action, details, stats));
	};

	pushMoment([], "Initial array", "The starting order is ready for comparison.");

	const n = array.length;
	for (let i = 0; i < n - 1; i++) {
		for (let j = 0; j < n - i - 1; j++) {
			stats.comparisons += 1;
			pushMoment(
				[j, j + 1],
				"Comparing adjacent values",
				`Comparing ${array[j]} and ${array[j + 1]}.`
			);

			if (array[j] > array[j + 1]) {
				[array[j], array[j + 1]] = [array[j + 1], array[j]];
				stats.swaps += 1;
				stats.writes += 2;
				pushMoment(
					[j, j + 1],
					"Swapping out-of-order pair",
					"The larger value moves one step to the right."
				);
			}
		}
	}

	pushMoment([], "Bubble sort complete", "The array is now sorted in ascending order.");
	return moments;
};

// const a = [5, 3, 1, 3, 5, 6, 7, 3, 1, 9, 7, 5];
// bubbleSort(a);
// console.log(a);

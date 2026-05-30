import { createSortMoment, createSortStats } from "./sort-helpers";

export const insertionSort = (array) => {
	const moments = [];
	const stats = createSortStats();
	const newArr = [...array];

	const pushMoment = (highlighted, action, details) => {
		moments.push(createSortMoment(newArr, highlighted, action, details, stats));
	};

	pushMoment([], "Initial array", "Insertion sort builds a sorted prefix from left to right.");

	const len = newArr.length;
	for (let i = 1; i < len; i++) {
		pushMoment([i], "Taking the next key", `The value ${newArr[i]} will be inserted into the sorted prefix.`);
		for (let j = i; j > 0; j--) {
			stats.comparisons += 1;
			pushMoment(
				[j, j - 1],
				"Comparing with the sorted prefix",
				`Comparing ${newArr[j]} and ${newArr[j - 1]}.`
			);
			if (newArr[j] < newArr[j - 1]) {
				[newArr[j], newArr[j - 1]] = [newArr[j - 1], newArr[j]];
				stats.swaps += 1;
				stats.writes += 2;
				pushMoment(
					[j, j - 1],
					"Shifting the key left",
					"The key keeps moving left until it reaches the correct position."
				);
			} else {
				pushMoment(
					[j, j - 1],
					"Prefix already sorted",
					"The current key fits without more shifts."
				);
				break;
			}
		}
	}

	pushMoment([], "Insertion sort complete", "The array is now sorted in ascending order.");

	return moments;
};

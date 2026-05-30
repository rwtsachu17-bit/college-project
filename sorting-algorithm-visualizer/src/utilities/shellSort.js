import { createSortMoment, createSortStats } from "./sort-helpers";

export const shellSort = (array) => {
	const moments = [];
	const stats = createSortStats();
	const newArr = [...array];

	const pushMoment = (highlighted, action, details) => {
		moments.push(createSortMoment(newArr, highlighted, action, details, stats));
	};

	pushMoment([], "Initial array", "Shell sort compares values using shrinking gaps.");

	const n = newArr.length;
	let gap = 1;
	while (gap < Math.floor(n / 3)) gap = 3 * gap + 1;
	while (gap >= 1) {
		pushMoment([], "New gap pass", `The current gap is ${gap}. Values this far apart are being compared first.`);
		for (let i = gap; i < n; i++) {
			for (let j = i; j >= gap; j -= gap) {
				stats.comparisons += 1;
				pushMoment(
					[j, j - gap],
					"Comparing gap-separated values",
					`Comparing ${newArr[j]} and ${newArr[j - gap]}.`
				);
				if (newArr[j] < newArr[j - gap]) {
					[newArr[j], newArr[j - gap]] = [newArr[j - gap], newArr[j]];
					stats.swaps += 1;
					stats.writes += 2;
					pushMoment(
						[j, j - gap],
						"Gap swap",
						"The larger value moves backward across the gap."
					);
				} else {
					break;
				}
			}
		}
		gap = Math.floor(gap / 3);
	}

	pushMoment([], "Shell sort complete", "The array is now sorted in ascending order.");

	return moments;
};

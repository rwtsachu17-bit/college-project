import { createSortMoment, createSortStats } from "./sort-helpers";

let moments = [];
let stats;

const pushMoment = (array, highlighted, action, details) => {
	moments.push(createSortMoment(array, highlighted, action, details, stats));
};

export const quickSort = (array) => {
	moments = [];
	stats = createSortStats();
	pushMoment(array, [], "Initial array", "Quick sort chooses a pivot and partitions around it.");
	sort(array, 0, array.length - 1);
	pushMoment(array, [], "Quick sort complete", "The partitioned subarrays have been fully sorted.");
	return moments;
};

const sort = (array, lo, hi) => {
	if (hi <= lo) return;
	const partitionIndex = partition(array, lo, hi);
	sort(array, lo, partitionIndex - 1);
	sort(array, partitionIndex + 1, hi);
};

const partition = (array, lo, hi) => {
	let i = lo + 1;
	let j = hi;
	const pivot = array[lo];

	while (true) {
		while (i <= hi) {
			stats.comparisons += 1;
			pushMoment(array, [i, lo], "Scanning left partition", `Comparing ${array[i]} against pivot ${pivot}.`);
			if (array[i] < pivot) {
				i += 1;
			} else {
				break;
			}
		}

		while (j >= lo + 1) {
			stats.comparisons += 1;
			pushMoment(array, [j, lo], "Scanning right partition", `Comparing ${array[j]} against pivot ${pivot}.`);
			if (array[j] > pivot) {
				j -= 1;
			} else {
				break;
			}
		}

		if (i >= j) break;

		[array[i], array[j]] = [array[j], array[i]];
		stats.swaps += 1;
		stats.writes += 2;
		pushMoment(array, [i, j, lo], "Swapping misplaced values", "The pair on the wrong side of the pivot changes places.");
		i += 1;
		j -= 1;
	}

	[array[lo], array[j]] = [array[j], array[lo]];
	stats.swaps += 1;
	stats.writes += 2;
	pushMoment(array, [lo, j], "Placing the pivot", "The pivot lands in its final sorted position.");
	return j;
};


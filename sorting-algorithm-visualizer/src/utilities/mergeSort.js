import { createSortMoment, createSortStats } from "./sort-helpers";

let aux;
let moments = [];
let stats;

const pushMoment = (array, highlighted, action, details) => {
	moments.push(createSortMoment(array, highlighted, action, details, stats));
};

const merge = (array, lo, mid, hi) => {
	let [i, j] = [lo, mid + 1];

	for (let k = lo; k <= hi; k++) {
		aux[k] = array[k];
	}

	for (let k = lo; k <= hi; k++) {
		stats.comparisons += 1;
		pushMoment(
			array,
			[k, i, j],
			"Merging two halves",
			"The next smallest value is being selected for the merged run."
		);
		if (i > mid) {
			array[k] = aux[j++];
			stats.writes += 1;
		} else if (j > hi) {
			array[k] = aux[i++];
			stats.writes += 1;
		} else if (aux[j] < aux[i]) {
			array[k] = aux[j++];
			stats.writes += 1;
		} else {
			array[k] = aux[i++];
			stats.writes += 1;
		}
	}
};

const sort = (array, lo, hi) => {
	if (hi <= lo) return;
	const mid = Math.floor(lo + (hi - lo) / 2);
	sort(array, lo, mid);
	sort(array, mid + 1, hi);
	merge(array, lo, mid, hi);
};

export const mergeSort = (array) => {
	moments = [];
	stats = createSortStats();
	moments.push(createSortMoment(array, [], "Initial array", "Merge sort recursively divides the array into halves.", stats));
	aux = new Array(array.length).fill(0);
	sort(array, 0, array.length - 1);

	moments.push(createSortMoment(array, [], "Merge sort complete", "Every merged section is now sorted.", stats));
	return moments;
};

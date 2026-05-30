import { createSortMoment, createSortStats } from "./sort-helpers";

export const countingSort = (array) => {
	const moments = [];
	const stats = createSortStats();
	const newArr = [...array];
	const maxVal = Math.max(0, ...newArr);
	const count = new Array(maxVal + 1).fill(0);
	const output = new Array(newArr.length).fill(0);

	const pushMoment = (highlighted, action, details) => {
		moments.push(createSortMoment(newArr, highlighted, action, details, stats));
	};

	pushMoment([], "Initial array", "Counting sort counts how often each value appears.");

	for (const value of newArr) {
		count[value] += 1;
		stats.writes += 1;
		pushMoment([], "Counting values", `Value ${value} has now been seen ${count[value]} time(s).`);
	}

	for (let index = 1; index < count.length; index++) {
		count[index] += count[index - 1];
		stats.writes += 1;
		pushMoment([], "Building positions", `Values up to ${index} now end at slot ${count[index]}.`);
	}

	for (let index = newArr.length - 1; index >= 0; index--) {
		const value = newArr[index];
		const outputIndex = count[value] - 1;
		output[outputIndex] = value;
		count[value] -= 1;
		newArr[outputIndex] = value;
		stats.writes += 2;
		pushMoment(
			[outputIndex],
			"Writing a value into its slot",
			`Placing ${value} into position ${outputIndex}.`
		);
	}

	pushMoment([], "Counting sort complete", "The array is now sorted in ascending order.");
	return moments;
};

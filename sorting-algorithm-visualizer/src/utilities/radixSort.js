import { createSortMoment, createSortStats } from "./sort-helpers";

const getDigit = (value, digitPlace) => Math.floor(value / digitPlace) % 10;

const getMaxDigits = (array) => {
	const maxValue = Math.max(0, ...array);
	return maxValue === 0 ? 1 : Math.floor(Math.log10(maxValue)) + 1;
};

export const radixSort = (array) => {
	const moments = [];
	const stats = createSortStats();
	const newArr = [...array];
	const aux = new Array(newArr.length).fill(0);

	const pushMoment = (highlighted, action, details) => {
		moments.push(createSortMoment(newArr, highlighted, action, details, stats));
	};

	const stableCountingSortByDigit = (digitPlace) => {
		const count = new Array(10).fill(0);

		for (const value of newArr) {
			count[getDigit(value, digitPlace)] += 1;
			stats.writes += 1;
		}

		for (let index = 1; index < 10; index++) {
			count[index] += count[index - 1];
		}

		for (let index = newArr.length - 1; index >= 0; index--) {
			const value = newArr[index];
			const digit = getDigit(value, digitPlace);
			const outputIndex = count[digit] - 1;
			aux[outputIndex] = value;
			count[digit] -= 1;
			stats.writes += 1;
		}

		for (let index = 0; index < newArr.length; index++) {
			newArr[index] = aux[index];
			stats.writes += 1;
			pushMoment(
				[index],
				`Writing digit place ${digitPlace}`,
				`Value ${newArr[index]} is now fixed after processing this digit.`
			);
		}
	};

	pushMoment([], "Initial array", "Radix sort processes one decimal digit at a time.");

	const passes = getMaxDigits(newArr);
	for (let pass = 0; pass < passes; pass++) {
		const digitPlace = Math.pow(10, pass);
		pushMoment([], "Starting a new digit pass", `Processing the ${pass + 1}${pass === 0 ? "st" : pass === 1 ? "nd" : pass === 2 ? "rd" : "th"} digit.`);
		stableCountingSortByDigit(digitPlace);
	}

	pushMoment([], "Radix sort complete", "The array is now sorted in ascending order.");
	return moments;
};

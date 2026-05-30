export const createSortStats = () => ({
	comparisons: 0,
	swaps: 0,
	writes: 0,
});

export const createSortMoment = (
	wholeArray,
	highlighted = [],
	action = "",
	details = "",
	stats = createSortStats()
) => ({
	wholeArray: [...wholeArray],
	highlighted: [...highlighted],
	action,
	details,
	stats: { ...stats },
});

export const cloneArray = (array) => [...array];

export const formatArray = (array) => array.join(", ");

export const createDataPreset = (presetKey, length = 12) => {
	const size = Math.max(5, Math.min(length, 30));

	switch (presetKey) {
		case "random":
			return Array.from({ length: size }, () =>
				Math.floor(Math.random() * 90) + 10
			);
		case "sorted":
			return Array.from({ length: size }, (_, index) => index + 1);
		case "reversed":
			return Array.from({ length: size }, (_, index) => size - index);
		case "nearly": {
			const array = Array.from({ length: size }, (_, index) => index + 1);
			const left = Math.floor(size / 3);
			const right = Math.min(size - 1, left + 2);
			[array[left], array[right]] = [array[right], array[left]];
			return array;
		}
		case "duplicates":
			return Array.from({ length: size }, (_, index) => 10 + (index % 5) * 8);
		case "wave":
			return Array.from({ length: size }, (_, index) => {
				const center = (size - 1) / 2;
				const distance = Math.abs(index - center);
				return Math.round(18 + distance * 7 + (index % 3) * 4);
			});
		default:
			return Array.from({ length: size }, () =>
				Math.floor(Math.random() * 90) + 10
			);
	}
};

export const sortCatalog = [
	{
		key: "bubbleSort",
		label: "Bubble Sort",
		complexity: "O(n²)",
		stable: true,
		inPlace: true,
		description: "Simple and stable, but best for tiny or nearly sorted arrays.",
	},
	{
		key: "selectionSort",
		label: "Selection Sort",
		complexity: "O(n²)",
		stable: false,
		inPlace: true,
		description: "Does the fewest swaps, but still scans the whole tail each pass.",
	},
	{
		key: "insertionSort",
		label: "Insertion Sort",
		complexity: "O(n²)",
		stable: true,
		inPlace: true,
		description: "Efficient for nearly sorted data because it shifts local items only.",
	},
	{
		key: "shellSort",
		label: "Shell Sort",
		complexity: "~O(n^(3/2))",
		stable: false,
		inPlace: true,
		description: "A gap-based improvement over insertion sort for medium arrays.",
	},
	{
		key: "heapSort",
		label: "Heap Sort",
		complexity: "O(n log n)",
		stable: false,
		inPlace: true,
		description: "Builds a heap first, then repeatedly extracts the largest value.",
	},
	{
		key: "countingSort",
		label: "Counting Sort",
		complexity: "O(n + k)",
		stable: true,
		inPlace: false,
		description: "Best for bounded integer ranges because it counts value frequencies.",
	},
	{
		key: "radixSort",
		label: "Radix Sort",
		complexity: "O(d(n + k))",
		stable: true,
		inPlace: false,
		description: "Sorts integers one digit place at a time using a stable counting pass.",
	},
	{
		key: "mergeSort",
		label: "Merge Sort",
		complexity: "O(n log n)",
		stable: true,
		inPlace: false,
		description: "Predictable divide-and-conquer sorting with extra auxiliary space.",
	},
	{
		key: "quickSort",
		label: "Quick Sort",
		complexity: "Avg. O(n log n)",
		stable: false,
		inPlace: true,
		description: "Usually fast in practice, with a worst case of O(n²) on poor pivots.",
	},
];

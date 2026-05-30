import { bubbleSort } from "./bubbleSort";
import { selectionSort } from "./selectionSort";
import { insertionSort } from "./insertionSort";
import { shellSort } from "./shellSort";
import { heapSort } from "./heapSort";
import { countingSort } from "./countingSort";
import { radixSort } from "./radixSort";
import { mergeSort } from "./mergeSort";
import { quickSort } from "./quickSort";

export const benchmarkAlgorithms = [
	{
		key: "bubbleSort",
		label: "Bubble Sort",
		run: bubbleSort,
	},
	{
		key: "selectionSort",
		label: "Selection Sort",
		run: selectionSort,
	},
	{
		key: "insertionSort",
		label: "Insertion Sort",
		run: insertionSort,
	},
	{
		key: "shellSort",
		label: "Shell Sort",
		run: shellSort,
	},
	{
		key: "heapSort",
		label: "Heap Sort",
		run: heapSort,
	},
	{
		key: "countingSort",
		label: "Counting Sort",
		run: countingSort,
	},
	{
		key: "radixSort",
		label: "Radix Sort",
		run: radixSort,
	},
	{
		key: "mergeSort",
		label: "Merge Sort",
		run: mergeSort,
	},
	{
		key: "quickSort",
		label: "Quick Sort",
		run: quickSort,
	},
];

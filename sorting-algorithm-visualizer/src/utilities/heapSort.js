import { createSortMoment, createSortStats } from "./sort-helpers";

export const heapSort = (array) => {
	const moments = [];
	const stats = createSortStats();
	const newArr = [...array];

	const pushMoment = (highlighted, action, details) => {
		moments.push(createSortMoment(newArr, highlighted, action, details, stats));
	};

	const swap = (left, right) => {
		[newArr[left], newArr[right]] = [newArr[right], newArr[left]];
		stats.swaps += 1;
		stats.writes += 2;
	};

	const sink = (heapSize, rootIndex) => {
		let current = rootIndex;

		while (true) {
			const leftChild = 2 * current + 1;
			const rightChild = leftChild + 1;
			let largest = current;

			if (leftChild < heapSize) {
				stats.comparisons += 1;
				pushMoment(
					[current, leftChild],
					"Checking left child",
					`Comparing ${newArr[leftChild]} with ${newArr[largest]}.`
				);
				if (newArr[leftChild] > newArr[largest]) {
					largest = leftChild;
				}
			}

			if (rightChild < heapSize) {
				stats.comparisons += 1;
				pushMoment(
					[current, rightChild],
					"Checking right child",
					`Comparing ${newArr[rightChild]} with ${newArr[largest]}.`
				);
				if (newArr[rightChild] > newArr[largest]) {
					largest = rightChild;
				}
			}

			if (largest === current) {
				break;
			}

			swap(current, largest);
			pushMoment(
				[current, largest],
				"Sinking the root",
				"The larger value moves down the heap."
			);
			current = largest;
		}
	};

	pushMoment([], "Initial array", "Heap sort first builds a max heap.");

	for (let i = Math.floor(newArr.length / 2) - 1; i >= 0; i--) {
		sink(newArr.length, i);
	}

	for (let end = newArr.length - 1; end > 0; end--) {
		swap(0, end);
		pushMoment([0, end], "Moving the max value to the end", "The largest value is locked into its final position.");
		sink(end, 0);
	}

	pushMoment([], "Heap sort complete", "The array is now sorted in ascending order.");
	return moments;
};

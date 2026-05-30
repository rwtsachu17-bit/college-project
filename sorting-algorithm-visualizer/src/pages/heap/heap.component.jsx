import React from "react";
import { heapSort } from "../../utilities/heapSort";
import Sort from "../../components/sort/sort.component";

const HeapSort = () => <Sort sortingAlgorithm={heapSort} sortName="Heap Sort" />;

export default HeapSort;

import React from "react";
import { countingSort } from "../../utilities/countingSort";
import Sort from "../../components/sort/sort.component";

const CountingSort = () => (
	<Sort sortingAlgorithm={countingSort} sortName="Counting Sort" />
);

export default CountingSort;

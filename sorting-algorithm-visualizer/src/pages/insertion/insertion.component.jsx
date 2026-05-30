import React from "react";
import { insertionSort } from "../../utilities/insertionSort";
import Sort from "../../components/sort/sort.component";
import "./insertion.styles.css";

const InsertionSort = () => (
	<div className="insertion-page-wrap">
		<div className="insertion-page-note">Insertion Sort</div>
		<Sort sortingAlgorithm={insertionSort} sortName="Insertion Sort" />
	</div>
);

export default InsertionSort;

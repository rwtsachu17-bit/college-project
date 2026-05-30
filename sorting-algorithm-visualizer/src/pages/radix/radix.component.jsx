import React from "react";
import { radixSort } from "../../utilities/radixSort";
import Sort from "../../components/sort/sort.component";

const RadixSort = () => <Sort sortingAlgorithm={radixSort} sortName="Radix Sort" />;

export default RadixSort;

import React from "react";
// import Button from "@material-ui/core/Button";
import IconButton from "@material-ui/core/IconButton";
import "./frame-control-btn.styles.css";

// and then put these in a buttongroup
const FrameControlBtn = ({ Icon1, Icon2, handleFrameControl, show1 }) => {
	return (
		<IconButton
			size="medium"
			onClick={handleFrameControl}
			className="frame-control-btn"
		>
			{show1 ? <Icon1 /> : <Icon2 />}
		</IconButton>
	);
};

export default FrameControlBtn;

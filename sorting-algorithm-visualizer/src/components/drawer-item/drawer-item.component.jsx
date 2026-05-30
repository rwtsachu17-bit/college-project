import React from "react";

import { Link } from "react-router-dom";
import ListItem from "@material-ui/core/ListItem";
import Typography from "@material-ui/core/Typography";
import IconButton from "@material-ui/core/IconButton";

const DrawerItem = ({ to, onClick, icon, text }) => {
	const isHomeItem = text === "HOME";
	return (
		<>
			<Link
				to={to}
				onClick={onClick}
				className={`drawer-link ${isHomeItem ? "drawer-home-link" : ""}`}
			>
				<ListItem button>
					<div className="drawer-item-row">
						{icon && <IconButton className="drawer-item-icon">{icon}</IconButton>}
						<Typography
							variant="h6"
							component="span"
							className={`drawer-item-label ${isHomeItem ? "drawer-home-label" : ""}`}
						>
							{text}
						</Typography>
					</div>
				</ListItem>
			</Link>
		</>
	);
};

export default DrawerItem;

// <Link to="/" onClick={() => setShowDrawer(false)}>
// 					<ListItem button>
// 						<Typography variant="h6">
// 							<IconButton>
// 								<HomeIcon />
// 							</IconButton>
// 							HOME
// 						</Typography>
// 					</ListItem>
// 				</Link>

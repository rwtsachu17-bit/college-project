import React from "react";
import { Link } from "react-router-dom";

import AppBar from "@material-ui/core/AppBar";
import Toolbar from "@material-ui/core/Toolbar";
import IconButton from "@material-ui/core/IconButton";

import MenuIcon from "@material-ui/icons/Menu";
import "@fontsource/roboto";
import Typography from "@material-ui/core/Typography";

import "./header.styles.css";
import { Hidden } from "@material-ui/core";

const Header = ({ setShowDrawer, showDrawer, showMenu }) => {
	const handleDrawerToggle = () => setShowDrawer(!showDrawer);

	return (
		<>
			<AppBar className="header-appbar" elevation={0}>
				<Toolbar className="header-toolbar">
					<Hidden mdUp>
						<IconButton
							onClick={handleDrawerToggle}
							className="header-menu-btn"
						>
							<MenuIcon />
						</IconButton>
					</Hidden>
					<Link to="/" className="header-link">
						<Hidden mdUp>
							<Typography variant="h6" component="h2" className="header-title">
								Sorting Algorithm Visualizer
							</Typography>
						</Hidden>
						<Hidden smDown>
							<Typography
								variant="h6"
								component="h2"
								className="header-title"
							>
								Sorting Algorithm Visualizer
							</Typography>
						</Hidden>
					</Link>
				</Toolbar>
			</AppBar>
		</>
	);
};

export default Header;

import React from "react";
import AppBar from "./components/AppBar";
import ButtonGroup from "./components/ButtonGroup";
import Tabs from "./components/Tabs";

const App = () => {
	return (
		<div>
			<div>
				<AppBar />
			</div>
			<ButtonGroup />
			<Tabs />
		</div>
	);
};

export default App;

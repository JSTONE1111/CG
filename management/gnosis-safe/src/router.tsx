import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import { CommonGood } from "./screens/CommonGood";
import Safe from "./screens/Safe";

const AppRouter = (props: any) => {
	const Home = () => {
		return (
			<ul>
				<li>
					<Link to="/safe/">Safe Creation</Link>
				</li>
				<li>
					<Link to="/cg/">Common Good Creation</Link>
				</li>
	        </ul>
		);
	};

	return (
		<Router>
			<Routes>
        		<Route path="/" element={<Home />} />
        		<Route path="/safe/" element={<Safe />} />
        		<Route path="/cg/*" element={<CommonGood />} />
      		</Routes>
		</Router>
	);
};

export default AppRouter;

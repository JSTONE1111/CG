import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Home, CommonGood, Safe } from "screens";

const AppRouter = (props: any) => {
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

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { CommonGoodScreen } from './screens';

/**Temp */
const Home = () => {
  return <div> Home </div>;
};

const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/common-good/:address" element={<CommonGoodScreen />} />
      </Routes>
    </Router>
  );
};

export default AppRouter;

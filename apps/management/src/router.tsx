import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import {
  Home,
  CreateCommonGoodScreen,
  SafeScreen,
  CommonGoodsListScreen,
  CommonGoodScreen,
} from './screens';

const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/safe/" element={<SafeScreen />} />
        <Route path="/create/*" element={<CreateCommonGoodScreen />} />
        <Route path="/commons" element={<CommonGoodsListScreen />} />
        <Route path="/commons/:id" element={<CommonGoodScreen />} />
      </Routes>
    </Router>
  );
};

export default AppRouter;

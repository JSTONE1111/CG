import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import {
  Home,
  CommonGoodScreen,
  Safe,
  SubgraphCommonListScreen
} from './screens';

const AppRouter = (props: any) => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/safe/" element={<Safe />} />
        <Route path="/cg/*" element={<CommonGoodScreen />} />
        <Route
          path="/subgraph-commons/*"
          element={<SubgraphCommonListScreen />}
        />
      </Routes>
    </Router>
  );
};

export default AppRouter;

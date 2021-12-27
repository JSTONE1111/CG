import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { CommonGoodScreen } from './screens';

const AppRouter = () => {
  /**Temp */
  const Home = () => {
    return <div> Home </div>;
  };

  return (
    <Router>
      <div>
        <Switch>
          <Route exact path="/">
            <Home />
          </Route>
          <Route path="/common-good/:id" component={() => <CommonGoodScreen />} />
        </Switch>
      </div>
    </Router>
  );
};

export default AppRouter;

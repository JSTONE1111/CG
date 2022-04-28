import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AppRouter from './router';
import { useReactScriptsIframeFix } from '@commongood/shared/react-utils';
import { Dialogs } from './components/Dialog/Dialogs';

const App = () => {
  useReactScriptsIframeFix({ skip: process.env.NODE_ENV !== 'development' });
  return (
    <>
      <AppRouter />
      <Dialogs />
      <ToastContainer />
    </>
  );
};

export default App;

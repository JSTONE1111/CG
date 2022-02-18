import React from 'react';
import { Provider } from './context';
import AppRouter from './router';
import './App.css';
import { Footer } from './components/Footer';
import { useReactScriptsIframeFix } from '@commongood/shared/react-utils';

export const App = () => {
  useReactScriptsIframeFix({ skip: process.env.NODE_ENV !== 'development' });

  return (
    <Provider>
      <AppRouter />
      <Footer />
    </Provider>
  );
};

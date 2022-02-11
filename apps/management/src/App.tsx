import React from 'react';
import { Provider } from './context';
import AppRouter from './router';
import './App.css';
import { Footer } from './components/Footer';

export const App = () => {
  return (
    <Provider>
      <AppRouter />
      <Footer />
    </Provider>
  );
};

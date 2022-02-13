import React from 'react';
import { Provider } from './context';
import AppRouter from './router';
import './App.css';
import { Footer } from './components/Footer';

export const App = () => {
  React.useEffect(() => {
    // Solution for https://stackoverflow.com/questions/70721056/transparent-iframe-blocks-mouse-event-when-using-react-scripts-start
    if (process.env.NODE_ENV === 'development') {
      setInterval(() => {
        const blockingIframe =
          document.querySelector<HTMLIFrameElement>('body > iframe');
        if (blockingIframe?.style?.zIndex === '2147483647') {
          document.body.removeChild(blockingIframe);
        }
      }, 1000);
    }
  }, []);

  return (
    <Provider>
      <AppRouter />
      <Footer />
    </Provider>
  );
};

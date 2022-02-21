import React from 'react';

export function useReactScriptsIframeFix({ skip = false }: { skip: boolean }) {
  React.useEffect(() => {
    // Solution for https://stackoverflow.com/questions/70721056/transparent-iframe-blocks-mouse-event-when-using-react-scripts-start
    let intervalId: NodeJS.Timer;
    if (!skip) {
      intervalId = setInterval(() => {
        const blockingIframe =
          document.querySelector<HTMLIFrameElement>('body > iframe');
        if (blockingIframe?.style?.zIndex === '2147483647') {
          document.body.removeChild(blockingIframe);
        }
      }, 1000);
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [skip]);
}

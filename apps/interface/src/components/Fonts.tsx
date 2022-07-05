import Head from 'next/head';

export const Fonts = () => (
  <Head>
    <link
      rel="preload"
      href="/fonts/AvenirNextLTPro-Regular.woff2"
      as="font"
      crossOrigin=""
    />
    <style
      data-href="/fonts/AvenirNextLTPro-Regular.woff2"
      dangerouslySetInnerHTML={{
        __html: `@font-face {
            font-family: "AvenirNextLTPro";
            src: url("/fonts/AvenirNextLTPro-Regular.woff2") format("woff2"),
                 url("/fonts/AvenirNextLTPro-Regular.woff") format("woff");
            font-weight: 400;
            font-display: swap;
          }
          `,
      }}
    />
    <link
      rel="preload"
      href="/fonts/AvenirNextLTPro-Medium.woff2"
      as="font"
      crossOrigin=""
    />
    <style
      data-shref="/fonts/AvenirNextLTPro-Medium.woff2"
      dangerouslySetInnerHTML={{
        __html: `@font-face {
            font-family: "AvenirNextLTPro";
            src: url("/fonts/AvenirNextLTPro-Medium.woff2") format("woff2"),
                 url("/fonts/AvenirNextLTPro-Medium.woff") format("woff");
            font-weight: 500;
            font-display: swap;
          }
          `,
      }}
    />
    <link
      rel="preload"
      href="/fonts/AvenirNextLTPro-Bold.woff2"
      as="font"
      crossOrigin=""
    />
    <style
      data-href="/fonts/AvenirNextLTPro-Bold.woff2"
      dangerouslySetInnerHTML={{
        __html: `@font-face {
          font-family: "AvenirNextLTPro";
          src: url("/fonts/AvenirNextLTPro-Bold.woff2") format("woff2"),
              url("/fonts/AvenirNextLTPro-Bold.woff") format("woff");
          font-weight: 700;
          font-display: swap;
        }
        `,
      }}
    />
  </Head>
);

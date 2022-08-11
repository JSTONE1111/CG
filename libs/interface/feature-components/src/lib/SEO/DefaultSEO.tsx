import * as React from 'react';
import { DefaultSeo } from 'next-seo';

export const DefaultSEO: React.FC = () => {
  return (
    <DefaultSeo
      openGraph={{
        type: 'website',
        title: 'CommonGood',
        description: 'Pay for Success',
      }}
    />
  );
};

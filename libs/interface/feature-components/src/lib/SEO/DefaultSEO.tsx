import * as React from 'react';
import { DefaultSeo } from 'next-seo';

export const DefaultSEO: React.FC = () => {
  return (
    <DefaultSeo
      title="CommonGood"
      description="Pay for Success"
      openGraph={{
        type: 'website',
        title: 'CommonGood',
        description: 'Pay for Success',
        images: [
          {
            url: 'https://pled-ge.mypinata.cloud/ipfs/QmcoiC2UVjycHNYEizDF8VaiWzsMHV2LAch3zDqXHQ7YGY',
            width: 1200,
            height: 630,
            alt: 'CommonGood',
          },
        ],
      }}
    />
  );
};

import { observer } from 'mobx-react-lite';
import { NextSeo } from 'next-seo';
import { useCommonGood } from '@commongood/interface/components';

export const PageSEO = observer(() => {
  const cg = useCommonGood();
  const title = `${cg.title} | CommonGood`;
  return (
    <NextSeo
      title={title}
      description={cg.tagline}
      openGraph={{
        title,
        description: cg.tagline,
        ...(cg.mainPhotoUrl && {
          images: [{ url: cg.mainPhotoUrl }],
        }),
        site_name: 'CommonGood',
      }}
      twitter={{
        cardType: 'summary_large_image',
      }}
    />
  );
});

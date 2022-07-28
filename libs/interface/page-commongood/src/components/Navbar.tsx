import { IconButton } from '@chakra-ui/react';
import { useCommonGood } from '@commongood/interface/components';
import { ShareIcon } from '@commongood/interface/assets';
import { RWebShare } from 'react-web-share';
import { Navbar } from '@commongood/interface/layouts';

export function CgNavbar() {
  const cg = useCommonGood();
  return (
    <Navbar
      actions={
        <>
          <RWebShare
            data={{
              text: cg.tagline,
              title: cg.title,
            }}
          >
            <IconButton
              aria-label="Share"
              colorScheme="blackButton"
              icon={<ShareIcon />}
              variant="link"
            />
          </RWebShare>
        </>
      }
    />
  );
}

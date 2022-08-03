import { Flex } from '@chakra-ui/react';
import {
  DiscordIcon,
  NotionIcon,
  TelegramIcon,
  TwitterIcon,
  WebIcon,
} from '@commongood/interface/assets';
import { useCommonGood } from '@commongood/interface/components';

export function Links() {
  const cg = useCommonGood();
  const telegramLink = cg.links.get('telegram')?.url;
  const discordLink = cg.links.get('discord')?.url;
  const webLink = cg.links.get('webpage')?.url;
  const notionLink = cg.links.get('notion')?.url;
  const twitterLink = cg.links.get('twitter')?.url;
  return (
    <Flex gap="4">
      {webLink ? (
        <a href={webLink}>
          <WebIcon color="black" />
        </a>
      ) : null}
      {notionLink ? (
        <a href={notionLink}>
          <NotionIcon color="black" />
        </a>
      ) : null}
      {twitterLink ? (
        <a href={twitterLink}>
          <TwitterIcon color="black" />
        </a>
      ) : null}
      {discordLink ? (
        <a href={discordLink}>
          <DiscordIcon color="black" />
        </a>
      ) : null}
      {telegramLink ? (
        <a href={telegramLink}>
          <TelegramIcon color="black" />
        </a>
      ) : null}
    </Flex>
  );
}

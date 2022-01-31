export function getMessage(
  judge: string,
  commongood: string
): string {
  const message = [
    `Judge: ${judge}`,
    `Commongood: ${commongood}`,
  ].join('\n');
  return message;
}

export function parseMessage(message: string): {
  judge: string | undefined;
  commongood: string | undefined;
} {
  const messageComponents = message.split('\n');
  const judgeInMessage = messageComponents.find(m => m.includes('Judge: '))?.split(' ')?.[1];
  const commongoodInMessage = messageComponents.find(
    m => m.includes('Commongood: ')
  )?.split(' ')?.[1];
  return {
    judge: judgeInMessage,
    commongood: commongoodInMessage,
  };
}

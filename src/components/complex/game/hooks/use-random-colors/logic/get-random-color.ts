const CHANNEL_LEVELS = 256;

const drawChannel = (): number => Math.floor(Math.random() * CHANNEL_LEVELS);

export const getRandomColor = (): string => {
  const red = drawChannel();
  const green = drawChannel();
  const blue = drawChannel();

  return `rgb(${red}, ${green}, ${blue})`;
};

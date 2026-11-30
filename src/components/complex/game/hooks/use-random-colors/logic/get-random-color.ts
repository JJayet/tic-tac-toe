const CHANNEL_MAX = 255;

const drawChannel = (): number => Math.round(Math.random() * CHANNEL_MAX);

export const getRandomColor = (): string => {
  const red = drawChannel();
  const green = drawChannel();
  const blue = drawChannel();

  return `rgb(${red}, ${green}, ${blue})`;
};

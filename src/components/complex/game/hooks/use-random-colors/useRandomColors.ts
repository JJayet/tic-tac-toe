import { useState } from 'react';

import { getRandomColor } from './logic/get-random-color';

export const useRandomColors = () => {
  const [boardColor, setBoardColor] = useState<string>();
  const [symbolColor, setSymbolColor] = useState<string>();

  const handleReroll = () => {
    setBoardColor(getRandomColor());
    setSymbolColor(getRandomColor());
  };

  return {
    boardColor,
    symbolColor,
    handleReroll,
  };
};

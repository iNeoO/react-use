import { useCallback, useState } from "react";

export const useCount = (init: number) => {
  const [count, setCount] = useState(init);

  const increment = useCallback(() => {
    setCount((c) => c + 1);
  }, []);

  const decrement = useCallback(() => {
    setCount((c) => c - 1);
  }, []);

  return [count, increment, decrement] as const;
};

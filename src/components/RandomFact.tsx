import { useState, useEffect } from "react";

interface CatFact {
  fact: string;
  length: number;
}

export const RandomFact = () => {
  const [fact, setFact] = useState<CatFact | null>(null);

  useEffect(() => {
    const fetchFact = async (): Promise<void> => {
      const response = await fetch("https://catfact.ninja/fact");
      const data = (await response.json()) as CatFact;
      setFact(data);
    };
    fetchFact();
  }, []);

  if (!fact) {
    return <p>Loading...</p>;
  }
  return <>{fact.fact}</>;
};

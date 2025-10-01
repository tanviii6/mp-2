import { useEffect, useState } from "react";
import JokeRender from "./components/JokeRender";
import type { Joke } from "./components/types";


export default function App() {
  const [data, setData] = useState<Joke[]>([]);

  useEffect(() => {
    async function fetchData(): Promise<void> {
      const res = await fetch("https://api.chucknorris.io/jokes/random");
      const json: Joke = await res.json();
      setData([json]);
    }

    fetchData().then(() => {
      console.log("yeah!");
    }).catch((err) => {
      console.log("There was an error. See it here: " + err);
    });
  }, []);

  return (
    <>
      <JokeRender data={data} />
    </>
  );
}


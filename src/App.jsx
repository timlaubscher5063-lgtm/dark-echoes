import { useState } from "react";
import { episodeList } from "./data";
import Episodes from "./components/episodes/episodes";

export default function App() {
  const [selectedEpisode, setSelectedEpisode] = useState(null);

  function EpisodeDetails() {
    if (!selectedEpisode) {
      return (
        <section className="details">
          <h2>Episode Details</h2>
          <p>Select an episode to learn more</p>
        </section>
      );
    }

    return (
      <section className="details">
        <h2>Episode {selectedEpisode.id}</h2>
        <h3>{selectedEpisode.title}</h3>
        <p>{selectedEpisode.description}</p>
        <button>Watch Now</button>
      </section>
    );
  }

  return (
    <>
      <header>
        <h1>Dark Echoes</h1>
      </header>
      <main>
        <Episodes
          episodeData={episodeList}
          setSelectedEpisodeFn={setSelectedEpisode}
        />
        <EpisodeDetails />
      </main>
    </>
  );
}

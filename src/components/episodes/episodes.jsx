function Episodes({ episodeData, setSelectedEpisode }) {
  return (
    <section className="episodes">
      <h2>Episodes</h2>
      <ul>
        {episodeData.map((episode) => (
          <li key={episode.id} onClick={() => setSelectedEpisodeFn(episode)}>
            {episode.title}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Episodes;

async function searchMusic() {
  const query = document.getElementById("searchInput").value;
  const response = await fetch(
    `https://deezerdevs-deezer.p.rapidapi.com/search?q=${query}`,
    {
      method: "GET",
      headers: {
        "X-RapidAPI-Key": "YOUR_RAPIDAPI_KEY",
        "X-RapidAPI-Host": "deezerdevs-deezer.p.rapidapi.com",
      },
    }
  );

  const data = await response.json();
  const results = document.getElementById("results");
  results.innerHTML = "";

  data.data.forEach((track) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
        <img src="${track.album.cover_medium}" />
        <h3>${track.title}</h3>
        <p>${track.artist.name}</p>
        <audio controls src="${track.preview}"></audio>
      `;
    results.appendChild(card);
  });
}

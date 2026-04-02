type Song = {
  id: number;
  title: string;
  artist: string;
  genre: string;
  playCount: number;
};

const songs: Song[] = [
  { id: 1, title: "Ravana Mavanda", artist: "Anirudh", genre: "Mass", playCount: 0 },
  { id: 2, title: "Vaathi Coming", artist: "Anirudh", genre: "Mass", playCount: 0 },
  { id: 3, title: "Arabic Kuthu", artist: "Anirudh", genre: "Mass", playCount: 0 },
  { id: 4, title: "Why This Kolaveri", artist: "Dhanush", genre: "Fun", playCount: 0 },
  { id: 5, title: "Enjoy Enjaami", artist: "Dhee", genre: "Folk", playCount: 0 },
  { id: 6, title: "Kutty Story", artist: "Anirudh", genre: "Motivation", playCount: 0 },
  { id: 7, title: "Naatu Naatu (Tamil)", artist: "Rahul Sipligunj", genre: "Dance", playCount: 0 },
  { id: 8, title: "Munbe Vaa", artist: "AR Rahman", genre: "Melody", playCount: 0 },
  { id: 3, title: "Rowdy Baby", artist: "Yuvan", genre: "Dance", playCount: 0 },
  { id: 10, title: "Thalli Pogathey", artist: "Sid Sriram", genre: "Love", playCount: 0 },
  { id: 11, title: "Marana Mass", artist: "Anirudh", genre: "Mass", playCount: 0 },
  { id: 12, title: "Hukum", artist: "Anirudh", genre: "Mass", playCount: 0 }
];

let recent: Song[] = [];

const songsDiv = document.getElementById("songs") as HTMLDivElement;
const search = document.getElementById("search") as HTMLInputElement;
const nowPlaying = document.getElementById("nowPlaying") as HTMLSpanElement;
const artistFilter = document.getElementById("artistFilter") as HTMLSelectElement;
const genreFilter = document.getElementById("genreFilter") as HTMLSelectElement;

function loadFilters(): void {
  const artists = [...new Set(songs.map(s => s.artist))];
  const genres = [...new Set(songs.map(s => s.genre))];

  artists.forEach(a => {
    const opt = document.createElement("option");
    opt.value = a;
    opt.text = a;
    artistFilter.appendChild(opt);
  });

  genres.forEach(g => {
    const opt = document.createElement("option");
    opt.value = g;
    opt.text = g;
    genreFilter.appendChild(opt);
  });
}

function displaySongs(list: Song[]): void {
  songsDiv.innerHTML = "";

  list.forEach(song => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h4>🎵 ${song.title}</h4>
      <p>${song.artist}</p>
      <span class="badge">${song.genre}</span>
    `;

    div.onclick = () => playSong(song);
    songsDiv.appendChild(div);
  });
}

function playSong(song: Song): void {
  nowPlaying.innerText = `${song.title} - ${song.artist}`;
  song.playCount++;

  recent.unshift(song);
  if (recent.length > 5) recent.pop();
}

function filterSongs(): void {
  let filtered = songs;

  const text = search.value.toLowerCase();
  const artist = artistFilter.value;
  const genre = genreFilter.value;

  filtered = filtered.filter(s =>
    s.title.toLowerCase().includes(text)
  );

  if (artist) filtered = filtered.filter(s => s.artist === artist);
  if (genre) filtered = filtered.filter(s => s.genre === genre);

  displaySongs(filtered);
}

search.addEventListener("input", filterSongs);
artistFilter.addEventListener("change", filterSongs);
genreFilter.addEventListener("change", filterSongs);

loadFilters();
displaySongs(songs);
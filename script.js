// All songs data with YouTube embeds
const songs = [
  {
    id: 1,
    title: "Way Maker",
    artist: "Sinach",
    category: "International",
    type: "New",
    youtube: "https://www.youtube.com/embed/4z7aLp1B-0g",
    lyricsSnippet: "You are here moving in our midst...",
    lyricsLink: "https://www.musixmatch.com/lyrics/Sinach/Way-Maker"
  },
  {
    id: 2,
    title: "Goodness of God",
    artist: "Bethel Music",
    category: "International",
    type: "Old",
    youtube: "https://www.youtube.com/embed/Jr1oV9S7aME",
    lyricsSnippet: "I love You Lord, for Your mercy never fails...",
    lyricsLink: "https://www.musixmatch.com/lyrics/Bethel-Music/Goodness-of-God"
  },
  {
    id: 3,
    title: "Narahamya",
    artist: "Alarm Ministries",
    category: "Local",
    type: "Old",
    youtube: "https://www.youtube.com/embed/XXXXXXXXX",
    lyricsSnippet: "Narahamya ko Yesu ari muzima...",
    lyricsLink: "#"
  },
  {
    id: 4,
    title: "Icyubahiro",
    artist: "Patient Bizimana",
    category: "Local",
    type: "New",
    youtube: "https://www.youtube.com/embed/YYYYYYYYY",
    lyricsSnippet: "Icyubahiro kibe icy'Imana...",
    lyricsLink: "#"
  }
];

function displaySongs(filter="All", containerId="songContainer"){
    const container = document.getElementById(containerId);
    if(!container) return;

    container.innerHTML = "";

    let filtered = songs;
    if(filter !== "All"){
        filtered = songs.filter(song => song.category === filter);
    }

    filtered.forEach(song=>{
        container.innerHTML += `
        <div class="card">
            <h3>${song.title}</h3>
            <p>${song.artist} | ${song.type}</p>
            <iframe src="${song.youtube}" frameborder="0" allowfullscreen></iframe>
            <p>${song.lyricsSnippet} <a href="${song.lyricsLink}" target="_blank">Read full lyrics</a></p>
            <button onclick="addFavorite(${song.id})">❤️ Favorite</button>
        </div>`;
    });
}

function addFavorite(id){
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    if(!favorites.includes(id)){
        favorites.push(id);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        alert("Added to favorites");
    }
}

function showFavorites(containerId="favoritesContainer"){
    const container = document.getElementById(containerId);
    if(!container) return;

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    let favSongs = songs.filter(song => favorites.includes(song.id));

    container.innerHTML = "";
    favSongs.forEach(song=>{
        container.innerHTML += `
        <div class="card">
            <h3>${song.title}</h3>
            <p>${song.artist} | ${song.type}</p>
            <iframe src="${song.youtube}" frameborder="0" allowfullscreen></iframe>
        </div>`;
    });
}



function searchSongs() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const filtered = songs.filter(song =>
        song.title.toLowerCase().includes(input) ||
        song.artist.toLowerCase().includes(input)
    );
    displaySongsList(filtered, "songContainer");
}

// Helper function to reuse display code
function displaySongsList(list, containerId){
    const container = document.getElementById(containerId);
    if(!container) return;
    container.innerHTML = "";

    list.forEach(song=>{
        container.innerHTML += `
        <div class="card">
            <h3>${song.title}</h3>
            <p>${song.artist} | ${song.type}</p>
            <iframe src="${song.youtube}" frameborder="0" allowfullscreen></iframe>
            <p>${song.lyricsSnippet} <a href="${song.lyricsLink}" target="_blank">Read full lyrics</a></p>
            <button onclick="addFavorite(${song.id})">❤️ Favorite</button>
        </div>`;
    });
}

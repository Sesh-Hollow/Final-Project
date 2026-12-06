
// Store songs in an array
let songs = JSON.parse(localStorage.getItem("songs")) || [];

// Add a new song
function addSong() {
    let title = document.getElementById("songTitle").value;
    let artist = document.getElementById("artist").value;
    let mood = document.getElementById("mood").value;

    if (title === "" || artist === "" || mood === "") {
        alert("Please fill in all fields!");
        return;
    }

    let song = {
        title: title,
        artist: artist,
        mood: mood,
        favorite: false
    };

    songs.push(song);

    saveSongs();
    displaySongs();

    document.getElementById("songTitle").value = "";
    document.getElementById("artist").value = "";
    document.getElementById("mood").value = "";
}

// Display songs
function displaySongs() {
    let songList = document.getElementById("songList");
    let search = document.getElementById("search").value.toLowerCase();
    let filter = document.getElementById("filterMood").value;

    songList.innerHTML = "";

    let filteredSongs = songs.filter(song => {
        let matchesSearch =
            song.title.toLowerCase().includes(search) ||
            song.artist.toLowerCase().includes(search);

        let matchesMood =
            filter === "All" || song.mood === filter;

        return matchesSearch && matchesMood;
    });

    filteredSongs.forEach(song => {
        let index = songs.indexOf(song);

        let songDiv = document.createElement("div");
        songDiv.className = "song";

        let title = document.createElement("h3");
        title.textContent = song.title;

        let artist = document.createElement("p");
        artist.textContent = "Artist: " + song.artist;

        let mood = document.createElement("p");
        mood.textContent = "Mood: " + song.mood;

        let favoriteButton = document.createElement("button");
        favoriteButton.textContent = song.favorite ? "★ Favorited" : "☆ Favorite";
        favoriteButton.className = song.favorite ? "favorite-button favorited" : "favorite-button";
        favoriteButton.onclick = function() {
            toggleFavorite(index);
        };

        let removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.className = "remove-button";
        removeButton.onclick = function() {
            removeSong(index);
        };

        songDiv.appendChild(title);
        songDiv.appendChild(artist);
        songDiv.appendChild(mood);
        songDiv.appendChild(favoriteButton);
        songDiv.appendChild(removeButton);

        songList.appendChild(songDiv);
    });
}

// Remove a song
function removeSong(index) {
    songs.splice(index, 1);
    saveSongs();
    displaySongs();
}

// Mark a song as favorite
function toggleFavorite(index) {
    songs[index].favorite = !songs[index].favorite;
    saveSongs();
    displaySongs();
}

// Shuffle playlist
function shuffleSongs() {
    for (let i = songs.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));

        [songs[i], songs[j]] = [songs[j], songs[i]];
    }

    saveSongs();
    displaySongs();
}

// Save songs in LocalStorage
function saveSongs() {
    localStorage.setItem("songs", JSON.stringify(songs));
}

// Display saved songs when page loads
displaySongs();

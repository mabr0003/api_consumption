const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjYjgwNDA4MmQ0NTlmZGUwNzFiN2U4ZDM4ODRjZDQxMCIsIm5iZiI6MTc1OTE1NjU4NC4wOTcsInN1YiI6IjY4ZGE5OTY4MDgzMzVmNGU1ZTJkZWZmOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.lVWS1Ve4iJXU2p67qjlHz8cSPjXlu7BxecySbyHD1DU",
  },
};

function showMovies(endpoint) {
  fetch(`https://api.themoviedb.org/3/movie/${endpoint}`, options)
    .then((res) => res.json())
    .then((data) => {
      data = data.results;
      console.log(data);

      const main = document.querySelector("main");
      main.innerHTML = "";

      const fragment = document.createDocumentFragment();

      data.forEach((movie) => {
        // Create card for movie
        const movieCard = document.createElement("article");

        // Create header for card
        const header = document.createElement("h2");
        header.innerText = movie.title;
        movieCard.append(header);

        // Create poster with image
        const poster = document.createElement("img");
        poster.src = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
        movieCard.append(poster);

        // Create overview of movie
        const overview = document.createElement("p");
        overview.innerText = movie.overview;
        movieCard.append(overview);

        // Create div with date and OG title
        const div = document.createElement("div");

        const originalTitle = document.createElement("p");
        originalTitle.innerText = movie.original_title;
        const strongOriginalTitle = document.createElement("strong");
        strongOriginalTitle.innerText = "Original title: ";
        originalTitle.prepend(strongOriginalTitle);

        const releaseDate = document.createElement("p");
        releaseDate.innerText = movie.release_date;
        const strongReleaseDate = document.createElement("strong");
        strongReleaseDate.innerText = "Release date: ";
        releaseDate.prepend(strongReleaseDate);

        div.append(originalTitle);
        div.append(releaseDate);
        movieCard.append(div);

        fragment.append(movieCard);
        main.append(fragment);
      });
    })
    .catch((err) => console.error(err));
}

document.querySelector("#now_playing").addEventListener("click", () => showMovies("now_playing"));
document.querySelector("#popular").addEventListener("click", () => showMovies("popular"));
document.querySelector("#top_rated").addEventListener("click", () => showMovies("top_rated"));
document.querySelector("#upcoming").addEventListener("click", () => showMovies("upcoming"));

showMovies("now_playing");

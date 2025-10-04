
function addToWatchlist(movieData) {

    const watchlist = JSON.parse(localStorage.getItem('myWatchlist')) || [];

    const isAlreadyAdded = watchlist.some(movie => movie.imdbID === movieData.imdbID);

    if (!isAlreadyAdded) {
        watchlist.push(movieData);
      
        localStorage.setItem('myWatchlist', JSON.stringify(watchlist));
        
    } else {
        alert(`${movieData.Title} is already in your Watchlist!`);
    }
}


function createMovieCardHtml(movie, isSearch) {

    const actionText = isSearch ? 'Watchlist' : 'Remove';
    const actionIcon = isSearch ? 'fa-plus' : 'fa-minus';
    const divider = '<br><hr><br>';
    
    return `
        <div class="movie-card" data-imdb-id="${movie.imdbID}">
            <img id="poster" src="${movie.Poster}" alt="${movie.Title}">
            <div id="tit">
                <p style="color:white">${movie.Title}</p>
                <p style="color:white"> ⭐  ${movie.imdbRating || 'N/A'}</p>
            </div>
            <div id="watch">
                <p style="color:white">${movie.Runtime || 'N/A'}</p>
                <p style="color:white">${movie.Genre || 'N/A'}</p>
                <p class="watchlist-action" data-movie-id="${movie.imdbID}" style="color:white; cursor:pointer;">
                    <i class="fa-solid ${actionIcon}"></i> ${actionText}
                </p>
            </div>
            <p style="color:white">${movie.Plot || 'No plot available.'}</p>
            ${divider}
        </div>
    `;
}


const btnn = document.getElementById("moviesearch");
const display = document.getElementById("display");

btnn.addEventListener("click", function () {
    const input = document.getElementById("inn").value.trim();
  display.innerHTML = ""; 
    fetch(`https://www.omdbapi.com/?apikey=bf0f73c2&s=${input}`)
        .then(res => res.json())
        .then(data => {
            if (data.Response === "False") {
                fetch(`https://www.omdbapi.com/?apikey=bf0f73c2&t=${input}`)
                    .then(res => res.json())
                    .then(single => {
                        if (single.Response === "False") {
                            display.innerHTML = `<p style="color:white;">Unable to find what you’re looking for. Please try another search.</p>`;
                        } else {
                            
                            display.innerHTML = createMovieCardHtml(single, true);
                   
                            document.querySelector('#display .watchlist-action').addEventListener('click', () => {
                                addToWatchlist(single);
                            });
                        }
                    });
            } else {
               
                data.Search.forEach(movie => {
                    fetch(`https://www.omdbapi.com/?apikey=bf0f73c2&i=${movie.imdbID}`)
                        .then(res => res.json())
                        .then(fullData => {
                     
                            display.innerHTML += createMovieCardHtml(fullData, true);

                            setTimeout(() => {
                              
                                const actionButton = document.querySelector(`.movie-card[data-imdb-id="${fullData.imdbID}"] .watchlist-action`);

                                if (actionButton) {
                                  
                                    actionButton.onclick = () => addToWatchlist(fullData);
                                }
                            }, 50); 
                        });
                });
            }
        })
        .catch(() => {
            display.innerHTML = `<p style="color:white;">Something went wrong. Please try again!</p>`;
        });
});
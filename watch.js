
function removeFromWatchlist(imdbID) {
    let watchlist = JSON.parse(localStorage.getItem('myWatchlist')) || [];
    
    const updatedWatchlist = watchlist.filter(movie => movie.imdbID !== imdbID);

    localStorage.setItem('myWatchlist', JSON.stringify(updatedWatchlist));
    displayWatchlist(); 
   
}

function createWatchlistCardHtml(movie) {
    return `
        <div class="movie-card">
            <img id="poster" src="${movie.Poster}" alt="${movie.Title}">
            <div id="tit">
                <p style="color:white">${movie.Title}</p>
                <p style="color:white"> ⭐  ${movie.imdbRating || 'N/A'}</p>
            </div>
            <div id="watch">
                <p style="color:white">${movie.Runtime || 'N/A'}</p>
                <p style="color:white">${movie.Genre || 'N/A'}</p>
                <p class="watchlist-action" data-movie-id="${movie.imdbID}" style="color:white; cursor:pointer;">
                    <i class="fa-solid fa-minus"></i> Remove
                </p>
            </div>
            <p style="color:white">${movie.Plot || 'No plot available.'}</p><br>
            <hr><br>
        </div>
    `;
}

function displayWatchlist() {
    const display = document.getElementById("display");
    const watchlist = JSON.parse(localStorage.getItem('myWatchlist')) || [];

    display.innerHTML = ""; 

    if (watchlist.length === 0) {
      
        display.innerHTML = `
            <div class="reel">
                <h3>Your watchlist is looking a little empty...</h3>
            </div>
            <p style="color:white; text-align:center;"><i class="fa-solid fa-plus"></i> &nbsp;Let’s add some movies!</p>
        `;
    } else {
     
        watchlist.forEach(movie => {
            display.innerHTML += createWatchlistCardHtml(movie);
        });

      
        display.querySelectorAll('.watchlist-action').forEach(button => {
            button.addEventListener('click', (event) => {
                const imdbID = event.currentTarget.getAttribute('data-movie-id');
                removeFromWatchlist(imdbID);
            });
        });
    }
}

document.addEventListener('DOMContentLoaded', displayWatchlist);
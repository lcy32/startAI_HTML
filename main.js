document.addEventListener('DOMContentLoaded', () => {
    const movieGrid = document.getElementById('movie-grid');

    // Placeholder movie data
    const movies = [
        {
            title: 'Inception',
            year: 2010,
            director: 'Christopher Nolan',
            image: 'https://placehold.co/200x300?text=Inception'
        },
        {
            title: 'The Shawshank Redemption',
            year: 1994,
            director: 'Frank Darabont',
            image: 'https://placehold.co/200x300?text=The+Shawshank+Redemption'
        },
        {
            title: 'The Godfather',
            year: 1972,
            director: 'Francis Ford Coppola',
            image: 'https://placehold.co/200x300?text=The+Godfather'
        },
        {
            title: 'The Dark Knight',
            year: 2008,
            director: 'Christopher Nolan',
            image: 'https://placehold.co/200x300?text=The+Dark+Knight'
        },
        {
            title: 'Pulp Fiction',
            year: 1994,
            director: 'Quentin Tarantino',
            image: 'https://placehold.co/200x300?text=Pulp+Fiction'
        },
                {
            title: 'Fight Club',
            year: 1999,
            director: 'David Fincher',
            image: 'https://placehold.co/200x300?text=Fight+Club'
        },
        {
            title: 'Forrest Gump',
            year: 1994,
            director: 'Robert Zemeckis',
            image: 'https://placehold.co/200x300?text=Forrest+Gump'
        },
        {
            title: 'The Matrix',
            year: 1999,
            director: 'The Wachowskis',
            image: 'https://placehold.co/200x300?text=The+Matrix'
        }
    ];

    // Create movie cards
    movies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.classList.add('movie-card');

        const movieImage = document.createElement('img');
        movieImage.src = movie.image;
        movieImage.alt = movie.title;

        const movieCardContent = document.createElement('div');
        movieCardContent.classList.add('movie-card-content');

        const movieTitle = document.createElement('h3');
        movieTitle.textContent = movie.title;

        const movieInfo = document.createElement('p');
        movieInfo.textContent = `${movie.year} - ${movie.director}`;

        movieCardContent.appendChild(movieTitle);
        movieCardContent.appendChild(movieInfo);
        movieCard.appendChild(movieImage);
        movieCard.appendChild(movieCardContent);

        movieGrid.appendChild(movieCard);
    });
});

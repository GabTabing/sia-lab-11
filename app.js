const searchClient = algoliasearch('6TBF0S31XF', '3971ac28c8daddaf3b45d136d70697f3');

const search = instantsearch({
  indexName: 'movies',
  searchClient,
});

search.addWidgets([
  instantsearch.widgets.searchBox({
    container: '#searchbox',
    placeholder: 'Search for movie titles, actors, or genres...',
  }),

  instantsearch.widgets.hits({
    container: '#hits',
    templates: {
      item(hit, { html, components }) {
        let posterSrc = hit.poster_url && hit.poster_url.trim() !== '' 
          ? hit.poster_url 
          : 'https://placehold.co/150x225/111116/6e6e80?text=No+Poster';
        
        const genres = hit.genres && hit.genres.length
          ? hit.genres
          : (hit.genre ? hit.genre.split(',').map((g) => g.trim()) : []);

        return html`
          <div class="movie-card">
            <div class="movie-poster">
              <img 
                src="${posterSrc}" 
                alt="${hit.title}" 
                referrerpolicy="no-referrer"
                onerror="this.onerror=null; this.src='https://placehold.co/150x225/111116/6e6e80?text=No+Poster';"
              />
            </div>
            <div class="movie-info">
              <h2>${components.Highlight({ attribute: 'title', hit })}</h2>
              <div class="rating">Rating: ${hit.vote_average} / 10</div>
              <div class="movie-genres">
                ${genres.map(
                  (genre) => html`<span class="genre-tag">${genre}</span>`
                )}
              </div>
              <p class="text-xs text-gray-400 mt-2 line-clamp-3">${hit.overview}</p>
            </div>
          </div>
        `;
      },
    },
  }),

  instantsearch.widgets.pagination({
    container: '#pagination',
  }),

instantsearch.widgets.refinementList({
  container: '#refinement-list',
  attribute: 'genres',      
  showMore: true,
  showMoreLimit: 20,
  limit: 10,
}),

instantsearch.widgets.currentRefinements({
  container: '#current-refinements',
}),
]);

search.start();
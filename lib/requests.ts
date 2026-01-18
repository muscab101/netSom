const API_KEY = "ad36400e154d34bb643d62a724b87f2f";

const requests = {
  requestTrending: `https://api.themoviedb.org/3/trending/all/day?api_key=${API_KEY}`,
  requestPopular: `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`,
  requestTopRated: `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`,
  requestAction: `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=28`,
  requestComedy: `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=35`,
  requestHorror: `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=27`,
  requestRomance: `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=10749`,
  requestDocumentaries: `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=99`,
  requestTvPopular: `https://api.themoviedb.org/3/tv/popular?api_key=${API_KEY}`,
  requestTvTopRated: `https://api.themoviedb.org/3/tv/top_rated?api_key=${API_KEY}`,
};

export default requests;
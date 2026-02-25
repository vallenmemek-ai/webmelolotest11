async function fetchAPI(endpoint) {
  const res = await fetch(`${BASE_URL}${endpoint}`);
  return await res.json();
}

function getLatest() {
  return fetchAPI("/latest");
}

function getTrending() {
  return fetchAPI("/trending");
}

function searchDrama(query) {
  return fetchAPI(`/search?query=${query}`);
}

function getDetail(id) {
  return fetchAPI(`/detail/${id}`);
}

function getStream(id) {
  return fetchAPI(`/stream/${id}`);
}
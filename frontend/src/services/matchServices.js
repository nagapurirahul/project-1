import API from "./api";

// Get all matches
export const getMatches = async () => {
  const res = await API.get("/match");
  return res.data;
};

// Create a new match
export const createMatch = async (teamA, teamB, overs) => {
  const res = await API.post("/match", { teamA, teamB, overs });
  return res.data;
};

// Update match score
export const updateScore = async (matchId, scoreData) => {
  const res = await API.put(`/match/${matchId}/score`, scoreData);
  return res.data;
};

// End a match
export const endMatch = async (matchId, winner) => {
  const res = await API.put(`/match/${matchId}/end`, { winner });
  return res.data;
};

// Get single match by id
export const getMatchById = async (matchId) => {
  const res = await API.get(`/match/${matchId}`);
  return res.data;
};

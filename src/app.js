// === PLAYER ID ===
function getPlayerId() {
  let id = localStorage.getItem("playerId");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("playerId", id);
  }
  return id;
}

const playerId = getPlayerId();
console.log("Player ID:", playerId);

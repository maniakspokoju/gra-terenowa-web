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

// === FIREBASE ===
const firebaseConfig = {
  apiKey: "TU_WKLEJ",
  authDomain: "TU_WKLEJ",
  databaseURL: "https://gra-terenowa-web-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "TU_WKLEJ",
  storageBucket: "TU_WKLEJ",
  messagingSenderId: "TU_WKLEJ",
  appId: "TU_WKLEJ"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// === TEST ===
db.ref("test").set({
  online: true,
  time: Date.now(),
  playerId
});

console.log("Firebase connected");

import { db, doc, onSnapshot } from "./firebase.js";

const winnerBox = document.getElementById("winner");

const docRef = doc(db, "luckydraw", "current");

onSnapshot(docRef, (snapshot) => {

    if (!snapshot.exists()) return;

    const data = snapshot.data();

    if (data.winner) {

        winnerBox.innerHTML = "🏆 " + data.winner;

    } else {

        winnerBox.innerHTML = "READY TO DRAW";

    }

});
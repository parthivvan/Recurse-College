let playerName = "";
let playerScore = 0;
const API_URL = "http://localhost:5000"; // Change this when deploying

// Start Game
function startGame() {
    playerName = document.getElementById("player-name").value;
    if (playerName === "") {
        alert("Please enter your name!");
        return;
    }
    document.getElementById("player-form").style.display = "none";
    document.getElementById("game-section").style.display = "block";
    document.getElementById("welcome-text").innerText = `Welcome, ${playerName}!`;
}

// Play Game
function playGame(playerChoice) {
    const choices = ["rock", "paper", "scissors"];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    let resultText = `You chose ${playerChoice}, Computer chose ${computerChoice}. `;

    if (playerChoice === computerChoice) {
        resultText += "It's a tie!";
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        resultText += "You win!";
        playerScore++;
    } else {
        resultText += "You lose!";
    }

    document.getElementById("result").innerText = resultText;
    document.getElementById("score").innerText = `Score: ${playerScore}`;

    updateLeaderboard();
}

// Update Leaderboard in Backend
async function updateLeaderboard() {
    try {
        await fetch(`${API_URL}/leaderboard`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: playerName, score: playerScore })
        });
        displayLeaderboard();
    } catch (error) {
        console.error("Error updating leaderboard:", error);
    }
}

// Fetch and Display Leaderboard
async function displayLeaderboard() {
    try {
        let response = await fetch(`${API_URL}/leaderboard`);
        let leaderboard = await response.json();
        let leaderboardList = document.getElementById("leaderboard");
        leaderboardList.innerHTML = "";
        leaderboard.forEach(player => {
            let listItem = document.createElement("li");
            listItem.innerText = `${player.name}: ${player.score}`;
            leaderboardList.appendChild(listItem);
        });
    } catch (error) {
        console.error("Error fetching leaderboard:", error);
    }
}

// Load leaderboard on page load
displayLeaderboard();

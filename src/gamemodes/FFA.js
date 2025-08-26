var Mode = require('./Mode');

function FFA() {
    Mode.apply(this, Array.prototype.slice.call(arguments));
	
    this.ID = 0;
    this.name = "Free For All";
}

module.exports = FFA;
FFA.prototype = new Mode();

// Gamemode Specific Functions

FFA.prototype.leaderboardAddSort = function(player,leaderboard) {
    // Adds the player and sorts the leaderboard
    var len = leaderboard.length - 1;
    var loop = true;
    while ((len >= 0) && (loop)) {
        // Start from the bottom of the leaderboard
        if (player.getScore(false) <= leaderboard[len].getScore(false)) {
            leaderboard.splice(len + 1, 0, player);
            loop = false; // End the loop if a spot is found
        }
        len--;
    }
    if (loop) {
        // Add to top of the list because no spots were found
        leaderboard.splice(0, 0,player);
    }
}

// Override

FFA.prototype.updateLB = function(gameServer) {
        var lb = gameServer.leaderboard;
        // Loop through all clients and add them to the leaderboard
        for (var i = 0; i < gameServer.clients.length; i++) {
        if (typeof gameServer.clients[i] == "undefined") {
            continue;
        }

        var player = gameServer.clients[i].playerTracker;
        if (player.cells.length <= 0) {
            continue;
        }

        // Ensure score is recalculated before leaderboard sorting
        player.getScore(true);

        this.leaderboardAddSort(player, lb);
    }

        this.rankOne = lb[0];
}


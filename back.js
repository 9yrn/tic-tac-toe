const start = document.getElementById("start");
const gameContainer = document.querySelector(".game-container")
const gameUpdates = document.querySelector(".game-updates");

function Gameboard() {
    const columns = 3;
    const rows = 3;
    const board = [];
    const tiles = [];
    
    //Initial setup of 3*3 grid

    for (let i = 0; i < rows; i++) {
        board[i] = [];
        for (let j = 0; j < columns; j++) {

            //Each sub iteration creates a div element
            const tile = document.createElement("div");
            gameContainer.appendChild(tile);

            //Directly links each tile creation to its own specific coordinates
            tile.dataset.row = i;
            tile.dataset.column = j;

            board[i].push("");
            tiles.push(tile);

            
        }

        
                
    }
    
    

        //When you come back, sort out. a way to pass coordinates from the event listener to game control through a function callback. brain is too fried. gn
        
        

    
    const getBoard = () => board;
    const getTiles = () => tiles;

    return {getBoard, getTiles};
}





    


function gameControl (playerOne = "Player One", playerTwo = "Player Two") {

    const game = Gameboard();
    
    //Setup later to customize names
    const players = [{
        name : playerOne,
        token: "X",
    }, {
        name: playerTwo,
        token: "O",
    }];

    const tiles = game.getTiles();
    const board = game.getBoard();
    //Initialized to let since a const wouldnt let us reassign values
    let currentPlayer = players[0];

    const switchPlayers = () =>  {
        return currentPlayer === players[0] ? players[1] : players[0];
    };

    const checkWin = () => {
        // Row 1
        if (
            board[0][0] === currentPlayer.token &&
            board[0][1] === currentPlayer.token &&
            board[0][2] === currentPlayer.token
        ) {
            return true;
        }

        // Row 2
        if (
            board[1][0] === currentPlayer.token &&
            board[1][1] === currentPlayer.token &&
            board[1][2] === currentPlayer.token
        ) {
            return true;
        }
        // Row 3
        if (
            board[2][0] === currentPlayer.token &&
            board[2][1] === currentPlayer.token &&
            board[2][2] === currentPlayer.token
        ) {
            return true;
        }
        // Column 1
        if (
            board[0][0] === currentPlayer.token &&
            board[1][0] === currentPlayer.token &&
            board[2][0] === currentPlayer.token
        ) {
            return true;
        }
        // Column 2
        if (
            board[0][1] === currentPlayer.token &&
            board[1][1] === currentPlayer.token &&
            board[2][1] === currentPlayer.token
        ) {
            return true;
        }
        // Column 3
        if (
            board[0][2] === currentPlayer.token &&
            board[1][2] === currentPlayer.token &&
            board[2][2] === currentPlayer.token
        ) {
            return true;
        }
        // Diagonal top left - bottom right
        if (
            board[0][0] === currentPlayer.token &&
            board[1][1] === currentPlayer.token &&
            board[2][2] === currentPlayer.token
        ) {
            return true;
        }
        // Diagonal top right - bottom left
        if (
            board[0][2] === currentPlayer.token &&
            board[1][1] === currentPlayer.token &&
            board[2][0] === currentPlayer.token
        ) {
            return true;
        }
        else {
            return false;
        }
            
        }
    

    
        //1. Check for whether the inputted tile is available
    const checkState = (row, column) => {
        if (board[row][column] != "") {
            return false;
        }

        return true; 
    }

    
        
        

    tiles.forEach((tile) => {
        tile.addEventListener("click", () => {
            //Retrieve embedded html data and assign the coordinates to variables
            const row = tile.dataset.row;
            const column = tile.dataset.column;

            //For testing purposes
            console.log(`Tile clicked: ${row}, ${column}. tile value ${board[row][column]}`);

            playRound(row, column, tile);
            
            

        });
    });
    //Game occurs through this function
    const playRound = (row, column, tile) => {
        //1. Check for whether the tile is occupied
        if (!checkState(row, column)) {
            console.log("Tile is already taken. Please select another tile.");
            return;
        } else {
            // Update visual element
            tile.textContent = currentPlayer.token;
            // Update functional element
            board[row][column] = currentPlayer.token;
            //2. Check for win conditions
            if (checkWin()) {
                console.log(`${currentPlayer.name} wins!`)
                return;
            }
            //3. End turn by switching player
            currentPlayer = switchPlayers(currentPlayer, players);
        }

    }

}

  
   






gameControl();





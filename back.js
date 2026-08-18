//Buttons
const start = document.getElementById("start");
const back = document.getElementById("back");
const restart = document.getElementById("restart");

//Containers
const startControls = document.querySelector(".start-controls");
const gameBody = document.querySelector(".game-body");
const gameContainer = document.querySelector(".game-container");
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
    
    

        
        

    
    const getBoard = () => board;
    const getTiles = () => tiles;

    return {getBoard, getTiles};
}





    


function gameControl (playerOne = "Player One", playerTwo = "Player Two") {
    //Initialize board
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
    let board = game.getBoard();
    //Initialized to let since a const wouldnt let us reassign values
    let currentPlayer = players[0];
    let gameOver = false;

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
    const checkDraw = () => {
        if (
            board[0][0] !== "" &&
            board[0][1] !== "" &&
            board[0][2] !== "" &&
            board[1][0] !== "" &&
            board[1][1] !== "" &&
            board[1][2] !== "" &&
            board[2][0] !== "" &&
            board[2][1] !== "" &&
            board[2][2] !== ""
        ) {
            return true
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

            if (gameOver) {
                return;
            }
            //Retrieve embedded html data and assign the coordinates to variables
            const row = tile.dataset.row;
            const column = tile.dataset.column;

            //For testing purposes
            console.log(`Tile clicked: ${row}, ${column}. tile value ${board[row][column]}`);

            playRound(row, column, tile);
            
            

        });
    });

    const resetGame = () => {
        //Reset the board array to empty strings
        for (let i = 0; i < board.length; i++) {
            for (let j = 0; j < board[i].length; j++) {
                board[i][j] = "";
            }
        }
        //Reset the visual elements to empty strings
        tiles.forEach((tile) => {
            tile.textContent = "";
        });
        //Reset the current player to player one
        currentPlayer = players[0];
        //Clear game updates
        gameUpdates.innerHTML = "";
        //Reset gameOver state 
        gameOver = false;

    }

    restart.addEventListener("click", () => {
        resetGame();
    })

    back.addEventListener("click", () => {
        resetGame();
        gameBody.hidden = true;
        startControls.hidden = false;
    })



    //Game occurs through this function
    const playRound = (row, column, tile) => {

        if (gameOver) {
            return;
        }
        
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
                const winMessage = document.createElement("div");
                gameOver = true;
                winMessage.textContent = `${currentPlayer.name} wins!`;
                gameUpdates.appendChild(winMessage);
                return;
            } if (checkDraw()) {
                console.log("draw!")
                const drawMessage = document.createElement("div");
                gameOver = true;
                drawMessage.textContent = "the match is a draw!";
                gameUpdates.appendChild(drawMessage);
                return;
                
            }
            //3. End turn by switching player
            currentPlayer = switchPlayers(currentPlayer, players);
        }

    }

}

start.addEventListener("click", () => {
    startControls.hidden = true;
    gameBody.hidden = false;

    gameContainer.innerHTML = "";
    gameUpdates.innerHTML = "";

    gameControl();
})







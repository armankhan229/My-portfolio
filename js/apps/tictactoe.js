/**
 * Tic Tac Toe Game - Local 2-player game
 */

const TicTacToeGame = (function() {
    let game = null;
    
    class TicTacToeInstance {
        constructor(container) {
            this.container = container;
            this.board = Array(9).fill(null);
            this.currentPlayer = 'X';
            this.gameOver = false;
            
            this.init();
        }
        
        init() {
            this.container.innerHTML = `
                <div class="tictactoe-app">
                    <div class="ttt-header">
                        <div class="ttt-turn" id="ttt-turn">Player X's Turn</div>
                    </div>
                    <div class="ttt-board" id="ttt-board">
                        ${Array(9).fill(0).map((_, i) => `
                            <button class="ttt-cell" data-index="${i}"></button>
                        `).join('')}
                    </div>
                    <div class="ttt-winner" id="ttt-winner"></div>
                    <button class="ttt-reset-btn" id="ttt-reset">New Game</button>
                </div>
            `;
            
            // Bind events
            const cells = this.container.querySelectorAll('.ttt-cell');
            cells.forEach(cell => {
                cell.addEventListener('click', (e) => this.handleCellClick(e));
            });
            
            this.container.querySelector('#ttt-reset').addEventListener('click', () => this.reset());
        }
        
        handleCellClick(e) {
            const index = parseInt(e.target.dataset.index);
            
            if (this.board[index] || this.gameOver) return;
            
            this.board[index] = this.currentPlayer;
            e.target.textContent = this.currentPlayer;
            e.target.classList.add(this.currentPlayer.toLowerCase());
            
            if (this.checkWinner()) {
                this.endGame(`${this.currentPlayer} Wins!`);
            } else if (this.board.every(cell => cell !== null)) {
                this.endGame("It's a Draw!");
            } else {
                this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
                this.updateTurn();
            }
        }
        
        checkWinner() {
            const winningCombos = [
                [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
                [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
                [0, 4, 8], [2, 4, 6]             // Diagonals
            ];
            
            return winningCombos.some(combo => {
                const [a, b, c] = combo;
                return this.board[a] && 
                       this.board[a] === this.board[b] && 
                       this.board[a] === this.board[c];
            });
        }
        
        updateTurn() {
            const turnEl = document.getElementById('ttt-turn');
            turnEl.textContent = `Player ${this.currentPlayer}'s Turn`;
            turnEl.className = 'ttt-turn ' + this.currentPlayer.toLowerCase();
        }
        
        endGame(message) {
            this.gameOver = true;
            const winnerEl = document.getElementById('ttt-winner');
            winnerEl.textContent = message;
            
            if (message.includes('X')) {
                winnerEl.className = 'ttt-winner x';
            } else if (message.includes('O')) {
                winnerEl.className = 'ttt-winner o';
            } else {
                winnerEl.className = 'ttt-winner';
            }
            
            // Highlight winning cells
            const winningCombos = [
                [0, 1, 2], [3, 4, 5], [6, 7, 8],
                [0, 3, 6], [1, 4, 7], [2, 5, 8],
                [0, 4, 8], [2, 4, 6]
            ];
            
            for (const combo of winningCombos) {
                const [a, b, c] = combo;
                if (this.board[a] && 
                    this.board[a] === this.board[b] && 
                    this.board[a] === this.board[c]) {
                    const cells = this.container.querySelectorAll('.ttt-cell');
                    cells[a].style.background = 'rgba(74, 222, 128, 0.2)';
                    cells[b].style.background = 'rgba(74, 222, 128, 0.2)';
                    cells[c].style.background = 'rgba(74, 222, 128, 0.2)';
                    break;
                }
            }
        }
        
        reset() {
            this.board = Array(9).fill(null);
            this.currentPlayer = 'X';
            this.gameOver = false;
            
            const cells = this.container.querySelectorAll('.ttt-cell');
            cells.forEach(cell => {
                cell.textContent = '';
                cell.classList.remove('x', 'o');
                cell.style.background = '';
            });
            
            document.getElementById('ttt-turn').textContent = "Player X's Turn";
            document.getElementById('ttt-turn').className = 'ttt-turn';
            document.getElementById('ttt-winner').textContent = '';
        }
    }
    
    function open() {
        WindowManager.open('tictactoe', (contentEl) => {
            game = new TicTacToeInstance(contentEl);
        });
    }
    
    return {
        open: open
    };
})();

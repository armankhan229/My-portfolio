/**
 * Snake Game - Classic grid-based snake game
 */

const SnakeGame = (function() {
    let game = null;
    
    class SnakeGameInstance {
        constructor(container) {
            this.container = container;
            this.canvas = null;
            this.ctx = null;
            this.gridSize = 20;
            this.tileCount = 15;
            this.canvasSize = this.gridSize * this.tileCount;
            
            this.snake = [{ x: 7, y: 7 }];
            this.food = { x: 12, y: 7 };
            this.dx = 0;
            this.dy = 0;
            this.score = 0;
            this.gameLoop = null;
            this.gameOver = false;
            this.gameStarted = false;
            
            this.init();
        }
        
        init() {
            this.container.innerHTML = `
                <div class="snake-app">
                    <div class="snake-header">
                        <span class="snake-score">Score: <span id="snake-score">0</span></span>
                        <span style="color: var(--text-secondary); font-size: 13px;">Use Arrow Keys</span>
                    </div>
                    <div class="snake-game-container">
                        <canvas id="snake-canvas" width="${this.canvasSize}" height="${this.canvasSize}"></canvas>
                        <div class="snake-game-over" id="snake-game-over">
                            <h3>Game Over!</h3>
                            <p>Final Score: <span id="final-score">0</span></p>
                            <button class="snake-restart-btn" id="snake-restart">Play Again</button>
                        </div>
                    </div>
                    <div class="snake-controls">
                        Press Space to Start/Pause
                    </div>
                </div>
            `;
            
            this.canvas = document.getElementById('snake-canvas');
            this.ctx = this.canvas.getContext('2d');
            
            // Bind events
            document.addEventListener('keydown', (e) => this.handleKeyDown(e));
            document.getElementById('snake-restart').addEventListener('click', () => this.restart());
            
            // Initial draw
            this.draw();
        }
        
        handleKeyDown(e) {
            // Prevent default for game keys
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
                e.preventDefault();
            }
            
            if (this.gameOver) return;
            
            switch (e.key) {
                case 'ArrowUp':
                    if (this.dy === 0) {
                        this.dx = 0;
                        this.dy = -1;
                        this.startGame();
                    }
                    break;
                case 'ArrowDown':
                    if (this.dy === 0) {
                        this.dx = 0;
                        this.dy = 1;
                        this.startGame();
                    }
                    break;
                case 'ArrowLeft':
                    if (this.dx === 0) {
                        this.dx = -1;
                        this.dy = 0;
                        this.startGame();
                    }
                    break;
                case 'ArrowRight':
                    if (this.dx === 0) {
                        this.dx = 1;
                        this.dy = 0;
                        this.startGame();
                    }
                    break;
                case ' ':
                    this.togglePause();
                    break;
            }
        }
        
        startGame() {
            if (!this.gameStarted) {
                this.gameStarted = true;
                this.gameLoop = setInterval(() => this.update(), 100);
            }
        }
        
        togglePause() {
            if (this.gameStarted && !this.gameOver) {
                if (this.gameLoop) {
                    clearInterval(this.gameLoop);
                    this.gameLoop = null;
                } else {
                    this.gameLoop = setInterval(() => this.update(), 100);
                }
            }
        }
        
        update() {
            if (this.gameOver) return;
            
            // Move snake
            const head = { 
                x: this.snake[0].x + this.dx, 
                y: this.snake[0].y + this.dy 
            };
            
            // Check wall collision
            if (head.x < 0 || head.x >= this.tileCount || 
                head.y < 0 || head.y >= this.tileCount) {
                this.endGame();
                return;
            }
            
            // Check self collision
            for (let segment of this.snake) {
                if (head.x === segment.x && head.y === segment.y) {
                    this.endGame();
                    return;
                }
            }
            
            this.snake.unshift(head);
            
            // Check food collision
            if (head.x === this.food.x && head.y === this.food.y) {
                this.score += 10;
                this.updateScore();
                this.spawnFood();
            } else {
                this.snake.pop();
            }
            
            this.draw();
        }
        
        spawnFood() {
            do {
                this.food = {
                    x: Math.floor(Math.random() * this.tileCount),
                    y: Math.floor(Math.random() * this.tileCount)
                };
            } while (this.snake.some(segment => 
                segment.x === this.food.x && segment.y === this.food.y
            ));
        }
        
        draw() {
            // Clear canvas
            this.ctx.fillStyle = '#0a0a0a';
            this.ctx.fillRect(0, 0, this.canvasSize, this.canvasSize);
            
            // Draw grid (subtle)
            this.ctx.strokeStyle = '#1a1a1a';
            this.ctx.lineWidth = 1;
            for (let i = 0; i <= this.tileCount; i++) {
                this.ctx.beginPath();
                this.ctx.moveTo(i * this.gridSize, 0);
                this.ctx.lineTo(i * this.gridSize, this.canvasSize);
                this.ctx.stroke();
                this.ctx.beginPath();
                this.ctx.moveTo(0, i * this.gridSize);
                this.ctx.lineTo(this.canvasSize, i * this.gridSize);
                this.ctx.stroke();
            }
            
            // Draw snake
            this.snake.forEach((segment, index) => {
                if (index === 0) {
                    // Head
                    this.ctx.fillStyle = '#4ade80';
                    this.ctx.shadowColor = '#4ade80';
                    this.ctx.shadowBlur = 10;
                } else {
                    // Body
                    this.ctx.fillStyle = '#22c55e';
                    this.ctx.shadowBlur = 0;
                }
                
                this.ctx.fillRect(
                    segment.x * this.gridSize + 1,
                    segment.y * this.gridSize + 1,
                    this.gridSize - 2,
                    this.gridSize - 2
                );
            });
            
            // Draw food
            this.ctx.fillStyle = '#ef4444';
            this.ctx.shadowColor = '#ef4444';
            this.ctx.shadowBlur = 15;
            this.ctx.beginPath();
            this.ctx.arc(
                this.food.x * this.gridSize + this.gridSize / 2,
                this.food.y * this.gridSize + this.gridSize / 2,
                this.gridSize / 2 - 2,
                0,
                Math.PI * 2
            );
            this.ctx.fill();
            this.ctx.shadowBlur = 0;
        }
        
        updateScore() {
            document.getElementById('snake-score').textContent = this.score;
        }
        
        endGame() {
            this.gameOver = true;
            clearInterval(this.gameLoop);
            document.getElementById('final-score').textContent = this.score;
            document.getElementById('snake-game-over').classList.add('show');
        }
        
        restart() {
            this.snake = [{ x: 7, y: 7 }];
            this.food = { x: 12, y: 7 };
            this.dx = 0;
            this.dy = 0;
            this.score = 0;
            this.gameOver = false;
            this.gameStarted = false;
            this.gameLoop = null;
            
            document.getElementById('snake-score').textContent = '0';
            document.getElementById('snake-game-over').classList.remove('show');
            
            this.draw();
        }
        
        destroy() {
            clearInterval(this.gameLoop);
            document.removeEventListener('keydown', this.handleKeyDown);
        }
    }
    
    function open() {
        WindowManager.open('snake', (contentEl) => {
            game = new SnakeGameInstance(contentEl);
        });
    }
    
    return {
        open: open
    };
})();

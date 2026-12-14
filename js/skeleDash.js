// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');

    //game variables
    let score = 0;
    let gameSpeed = 2;
    let playerBuff = 2;
    let isGameOver = false;
    const gravity = 0.5;
    let gameOverFade = 0;
    let isCheat = false;

    //player object
    const player = {
        x: 50,
        y: 200,
        width: 30,
        height: 30,
        dy: 0,
        moveForce: 2.6,
        grounded: false,
        onTopWall: false,
    }

    const playerImg = new Image();
    playerImg.src = 'images/skeleDash/skelePlayer.png'; 

    let isPlayerLoaded = false;
    playerImg.onload = () => {
        isPlayerLoaded = true;
    };

    // Obstacles array & spawn timer
    let obstacles = [];
    let spawnTimer = 0;

    // Listen for Spacebar or Up Arrow to jump
    window.addEventListener('keydown', (e) => {
        
        if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) {
            e.preventDefault();
        }
        if ((e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') && !isGameOver) {
            player.dy = -player.moveForce;
        }
        if ((e.code === 'ArrowDown' || e.code === 'KeyS') && !isGameOver) {
            player.dy = player.moveForce;
        }
        

        // Restart game on key press after Game Over
        if (e.code === 'Space' && isGameOver) {
            resetGame();
        }
    });

    window.addEventListener('keyup', (e) => {
        if ((e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') && !isGameOver) {
            player.dy = 0;
        }
        if ((e.code === 'ArrowDown' || e.code === 'KeyS') && !isGameOver) {
            player.dy = 0;
        }
        if ((e.code === 'ArrowLeft' || e.code === 'KeyA') && !isGameOver) {
            player.x = player.x - 0.5;
            isCheat = true;
        }
    });

    function spawnObstacle() {
        const height = 40; // Random height between 20 and 50
        const yPosition = Math.random() * (canvas.height - height);
        obstacles.push({
            x: canvas.width,
            y: yPosition,
            width: 15,
            height: height
        });
    }

    function update() {
        if (isGameOver) return;

        // 1. Update  player position based on input
       
        player.y += player.dy;

        // wall collisions
        if (player.y + player.height >= canvas.height) {
            player.y = canvas.height - player.height;
            player.dy = 0;
            player.grounded = true;
        }

        if (player.y + player.height <= 0 + player.height) {
            player.y = 0;
            player.dy = 0;
            player.onTopWall = true;
        }

        if (player.x <= -20) {
            player.x = 0;
            //use window open instead for new tabs, bad for this use case
            //window.open('https://www.youtube.com/watch?v=dQw4w9WgXcQ', '_blank');
            window.location.href = 'extra/skelecode.html';
        }

        if (playerBuff >= 230) {
            player.moveForce = player.moveForce + 0.2;
            playerBuff = 0;
        }

        // 2. Spawn obstacles at random intervals
        spawnTimer--;
        if (spawnTimer <= 0) {
            spawnObstacle();
            spawnTimer = (Math.floor(Math.random() * 220) + 70)/gameSpeed; // Frames until next spawn
        }

        // 3. Move obstacles and check collisions
        for (let i = obstacles.length - 1; i >= 0; i--) {
            let obs = obstacles[i];
            obs.x -= gameSpeed;

            // AABB Collision Detection
            if (
                player.x < obs.x + obs.width &&
                player.x + player.width > obs.x &&
                player.y < obs.y + obs.height &&
                player.y + player.height > obs.y
            ) {
                isGameOver = true;
            }

            // Remove off-screen obstacles and increase score
            if (obs.x + obs.width < 0) {
                obstacles.splice(i, 1);
                
                gameSpeed += 0.06; // Gradually increase difficulty
            }
        }

        if (!isCheat) {
            score = score + 1;
            playerBuff = playerBuff + 0.06;
        }
    }


    //draws all art in the game
    function draw() {
        // Fill canvas background with a light color
        ctx.fillStyle = '#1a3a52';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw player 
        if (isPlayerLoaded) {
            ctx.drawImage(playerImg, player.x, player.y, player.width, player.height);
        } else {
            ctx.fillStyle = '#007bff';
            ctx.fillRect(player.x, player.y, player.width, player.height);
        }

        // Draw obstacles (red squares)
        ctx.fillStyle = '#ff4444';
        for (let obs of obstacles) {
            ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
        }

        // Draw score
        ctx.fillStyle = '#ffffff';
        ctx.font = '20px Arial';
        ctx.fillText('Score: ' + score, 600, 30);

        // Draw game over text
        if (isGameOver) {
            // Gradually increase opacity
            gameOverFade = Math.min(gameOverFade + 0.02, 1);

            // Background fade
            ctx.fillStyle = `rgba(0, 0, 0, ${0.7 * gameOverFade})`;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Game Over text fade
            ctx.globalAlpha = gameOverFade;

            ctx.fillStyle = '#ff4444';
            ctx.font = 'bold 40px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2);

            ctx.font = '20px Arial';
            ctx.fillText('Press SPACE to restart', canvas.width / 2, canvas.height / 2 + 40);

            // Reset transparency for other drawing
            ctx.globalAlpha = 1;
        }
    }

    function resetGame() {
        score = 0;
        gameSpeed = 2;
        playerBuff = 0;
        isGameOver = false;
        obstacles = [];
        spawnTimer = 0;
        player.y = 200;
        player.dy = 0;
        player.grounded = false;
        player.onTopWall = false;
        gameOverFade = 0;
        isCheat = false;
        player.x = 50; // Reset player x position
    }

    function gameLoop() {
        update();
        draw();
        requestAnimationFrame(gameLoop);
    }

    // Start the game loop
    gameLoop();
});
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const gameOverElement = document.getElementById('gameOver');

const box = 25;
const canvasSize = 600;

let snake = [{x: 9*box, y: 10*box}];
let direction = "RIGHT";
let food = {
    x: Math.floor(Math.random() * (canvasSize/box)) * box,
    y: Math.floor(Math.random() * (canvasSize/box)) * box
};
let score = 0;

// To'siqlar
let obstacles = [];
for(let i = 0; i < 10; i++){
    obstacles.push({
        x: Math.floor(Math.random() * (canvasSize/box)) * box,
        y: Math.floor(Math.random() * (canvasSize/box)) * box
    });
}

// Klaviatura funksiyasi
document.addEventListener('keydown', directionControl);
function directionControl(event){
    if(event.keyCode === 37 && direction !== "RIGHT") direction = "LEFT";
    else if(event.keyCode === 38 && direction !== "DOWN") direction = "UP";
    else if(event.keyCode === 39 && direction !== "LEFT") direction = "RIGHT";
    else if(event.keyCode === 40 && direction !== "UP") direction = "DOWN";
}

// O'yinni chizish
function draw(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // To'siqlarni chizish
    obstacles.forEach(obs => {
        ctx.fillStyle = "#ff4c4c";
        ctx.fillRect(obs.x, obs.y, box, box);
        ctx.strokeStyle = "#fff";
        ctx.strokeRect(obs.x, obs.y, box, box);
    });

    // Odamni chizish
    snake.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? "#00ff99" : "#00cc7a";
        ctx.fillRect(segment.x, segment.y, box, box);
        ctx.strokeStyle = "#111";
        ctx.strokeRect(segment.x, segment.y, box, box);
    });

    // Oziqni chizish
    ctx.fillStyle = "#ffd700";
    ctx.fillRect(food.x, food.y, box, box);

    // Ilon harakat
    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    if(direction === "LEFT") snakeX -= box;
    if(direction === "UP") snakeY -= box;
    if(direction === "RIGHT") snakeX += box;
    if(direction === "DOWN") snakeY += box;

    // Oziqni yegan holat
    if(snakeX === food.x && snakeY === food.y){
        score++;
        scoreElement.innerText = score;
        food = {
            x: Math.floor(Math.random() * (canvasSize/box)) * box,
            y: Math.floor(Math.random() * (canvasSize/box)) * box
        };
    } else {
        snake.pop();
    }

    let newHead = {x: snakeX, y: snakeY};

    // O'yin tugadi shartlari
    if(snakeX < 0 || snakeX >= canvasSize || snakeY < 0 || snakeY >= canvasSize ||
       collision(newHead, snake) || collision(newHead, obstacles)){
        clearInterval(game);
        gameOverElement.style.display = "block";
    }

    snake.unshift(newHead);
}

// To'siqqa yoki o'ziga urilishni tekshirish
function collision(head, array){
    for(let i = 0; i < array.length; i++){
        if(head.x === array[i].x && head.y === array[i].y){
            return true;
        }
    }
    return false;
}

// O'yinni qayta boshlash
function restartGame(){
    snake = [{x: 9*box, y: 10*box}];
    direction = "RIGHT";
    score = 0;
    scoreElement.innerText = score;
    food = {
        x: Math.floor(Math.random() * (canvasSize/box)) * box,
        y: Math.floor(Math.random() * (canvasSize/box)) * box
    };
    gameOverElement.style.display = "none";
    game = setInterval(draw, 100);
}

// O'yinni ishga tushirish
let game = setInterval(draw, 100);
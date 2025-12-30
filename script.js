const board = document.getElementById('game-board');
const levelTitle = document.getElementById('levelTitle');
const message = document.getElementById('message');
const modal = document.getElementById('finalModal');

let currentLevel = 1;
const totalLevels = 10;

// Конфигурация уровней (препятствия)
const levels = [
    { walls: [] }, // Уровень 1 - пусто
    { walls: [{x: 100, y: 0, w: 20, h: 200}] },
    { walls: [{x: 50, y: 100, w: 200, h: 20}] },
    { walls: [{x: 100, y: 0, w: 20, h: 150}, {x: 200, y: 150, w: 20, h: 150}] },
    { walls: [{x: 0, y: 150, w: 250, h: 20}] },
    { walls: [{x: 100, y: 100, w: 100, h: 100}] },
    { walls: [{x: 0, y: 50, w: 220, h: 20}, {x: 80, y: 150, w: 220, h: 20}] },
    { walls: [{x: 50, y: 50, w: 50, h: 200}, {x: 200, y: 50, w: 50, h: 200}] },
    { walls: [{x: 0, y: 0, w: 300, h: 20}, {x: 0, y: 280, w: 300, h: 20}, {x: 140, y: 20, w: 20, h: 260}] },
    { walls: [{x: 50, y: 50, w: 200, h: 20}, {x: 50, y: 230, w: 200, h: 20}, {x: 50, y: 50, w: 20, h: 200}, {x: 230, y: 50, w: 20, h: 200}] }
];

function initLevel(lvl) {
    board.innerHTML = '';
    message.textContent = '';
    levelTitle.textContent = `Уровень ${lvl}`;

    // Создаем розетку (цель)
    const target = document.createElement('div');
    target.className = 'target';
    target.innerHTML = '🔌';
    target.style.left = '250px';
    target.style.top = '250px';
    board.appendChild(target);

    // Создаем вилку (игрок)
    const player = document.createElement('div');
    player.className = 'player';
    player.innerHTML = '⚡';
    player.style.left = '10px';
    player.style.top = '10px';
    board.appendChild(player);

    // Создаем стены
    levels[lvl-1].walls.forEach(w => {
        const wall = document.createElement('div');
        wall.className = 'wall';
        wall.style.left = w.x + 'px';
        wall.style.top = w.y + 'px';
        wall.style.width = w.w + 'px';
        wall.style.height = w.h + 'px';
        board.appendChild(wall);
    });

    makeDraggable(player, target);
}

function makeDraggable(elm, target) {
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    
    elm.onmousedown = dragMouseDown;

    function dragMouseDown(e) {
        e.preventDefault();
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
        e.preventDefault();
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;

        let newTop = elm.offsetTop - pos2;
        let newLeft = elm.offsetLeft - pos1;

        // Проверка столкновений со стенами
        const walls = document.querySelectorAll('.wall');
        let hitWall = false;
        walls.forEach(wall => {
            if (isCollide(elm, wall)) hitWall = true;
        });

        if (!hitWall) {
            elm.style.top = newTop + "px";
            elm.style.left = newLeft + "px";
        } else {
            // При столкновении возвращаем в начало
            elm.style.top = '10px';
            elm.style.left = '10px';
        }

        // Проверка победы
        if (isCollide(elm, target)) {
            closeDragElement();
            nextLevel();
        }
    }

    function closeDragElement() {
        document.onmouseup = null;
        document.onmousemove = null;
    }
}

function isCollide(a, b) {
    let aRect = a.getBoundingClientRect();
    let bRect = b.getBoundingClientRect();
    return !(aRect.top > bRect.bottom || aRect.bottom < bRect.top || aRect.right < bRect.left || aRect.left > bRect.right);
}

function nextLevel() {
    if (currentLevel < totalLevels) {
        message.textContent = "Уровень пройден! Удачи дальше, Виктория!";
        setTimeout(() => {
            currentLevel++;
            initLevel(currentLevel);
        }, 1500);
    } else {
        document.getElementById('finalText').innerText = "С наступающим 2026 годом, Виктория Щурикова! \n От Мити";
        modal.style.display = 'flex';
    }
}

initLevel(currentLevel);

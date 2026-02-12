// Canvas setup
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Player
const player = {x: 50, y: 400, width: 30, height: 30, color: "#ff0055", speed: 5};

// Drones array
let drones = [];

// Hacking stations
const stations = [
    {x: 750, y: 50, width: 40, height: 40},
    {x: 100, y: 100, width: 40, height: 40},
    {x: 500, y: 400, width: 40, height: 40}
];

let stealth = 100;
let hacking = false;
let objectiveText = "Reach a hacking station";

// Keys input
const keys = {};
document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

// Spawn random drones
function spawnDrone() {
    const x = Math.random() * 700 + 50;
    const y = Math.random() * 400 + 50;
    const dir = Math.random() > 0.5 ? 1 : -1;
    drones.push({x: x, y: y, width: 30, height: 30, direction: dir});
}

// Initial drones
for(let i=0; i<3; i++) spawnDrone();

// Random events
setInterval(() => {
    if(Math.random() > 0.5) spawnDrone();
    if(Math.random() > 0.7 && !hacking) {
        objectiveText = "Alert! Security patterns changed!";
        document.getElementById("objective").innerText = objectiveText;
    }
}, 10000);

// Collision detection
function collide(a,b){
    return a.x < b.x + b.width &&
           a.x + a.width > b.x &&
           a.y < b.y + b.height &&
           a.y + a.height > b.y;
}

// Game loop
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// Update function
function update() {
    // Player movement
    if(keys["ArrowUp"]) player.y -= player.speed;
    if(keys["ArrowDown"]) player.y += player.speed;
    if(keys["ArrowLeft"]) player.x -= player.speed;
    if(keys["ArrowRight"]) player.x += player.speed;

    // Keep in bounds
    player.x = Math.max(0, Math.min(canvas.width - player.width, player.x));
    player.y = Math.max(0, Math.min(canvas.height - player.height, player.y));

    // Drones movement
    drones.forEach(d => {
        d.y += d.direction * 2;
        if(d.y <= 50 || d.y >= 450) d.direction *= -1;

        if(collide(player,d)){
            stealth -= 0.5;
            stealth = Math.max(0, stealth);
            document.getElementById("stealth").innerText = `Stealth Level: ${Math.floor(stealth)}%`;
        }
    });

    // Check hacking
    stations.forEach((s, index) => {
        if(collide(player, s) && keys["h"] && !hacking){
            hacking = true;
            objectiveText = "Hacking...";
            document.getElementById("objective").innerText = objectiveText;
            setTimeout(() => {
                hacking = false;
                objectiveText = "Hack successful! Press 1: Ethical, 2: Self-benefit";
                document.getElementById("objective").innerText = objectiveText;
            }, 3000);
        }
    });

    // Decision points
    if(!hacking && objectiveText.includes("Press")){
        if(keys["1"]){
            objectiveText = "Ethical Choice Made: City Safe!";
            document.getElementById("objective").innerText = objectiveText;
        } else if(keys["2"]){
            objectiveText = "Self-Benefit Choice Made: Chaos spreads!";
            document.getElementById("objective").innerText = objectiveText;
        }
    }
}

// Draw function
function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);

    // Draw player
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Draw drones
    drones.forEach(d => {
        ctx.fillStyle = "#00ffea";
        ctx.fillRect(d.x, d.y, d.width, d.height);
    });

    // Draw hacking stations
    stations.forEach(s => {
        ctx.fillStyle = "#ffaa00";
        ctx.fillRect(s.x, s.y, s.width, s.height);
    });
}

gameLoop();

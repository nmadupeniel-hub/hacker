```javascript
const terminal = document.getElementById("terminal");

function startHack(){
    const lines = [
        "> Scanning network...",
        "> Checking firewall...",
        "> Encrypting connection...",
        "> Detecting vulnerabilities...",
        "> Access Granted ✔",
        "> System Protected Successfully ✔"
    ];

    let i = 0;

    const interval = setInterval(() => {
        if(i < lines.length){
            terminal.innerHTML += "<br>" + lines[i];
            terminal.scrollTop = terminal.scrollHeight;
            i++;
        }else{
            clearInterval(interval);
        }
    }, 1000);
}

// MATRIX EFFECT
const canvas = document.querySelector(".matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const array = letters.split("");

const fontSize = 14;
const columns = canvas.width / fontSize;

const drops = [];

for(let i = 0; i < columns; i++){
    drops[i] = 1;
}

function draw(){
    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle = "#00ff00";
    ctx.font = fontSize + "px monospace";

    for(let i = 0; i < drops.length; i++){
        const text = array[Math.floor(Math.random()*array.length)];

        ctx.fillText(text, i*fontSize, drops[i]*fontSize);

        if(drops[i]*fontSize > canvas.height && Math.random() > 0.975){
            drops[i] = 0;
        }

        drops[i]++;
    }
}

setInterval(draw, 33);
```

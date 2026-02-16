const loginBtn = document.getElementById("loginBtn");
const loginScreen = document.getElementById("loginScreen");
const mainContent = document.getElementById("mainContent");
const errorMessage = document.getElementById("errorMessage");
const herNameInput = document.getElementById("herName");
const passwordInput = document.getElementById("password");

const bgMusic = document.getElementById("bgMusic");
const fireworkAmbience = document.getElementById("fireworkAmbience");

let fireworksStarted = false;

loginBtn.addEventListener("click", () => {
    const password = passwordInput.value.trim();
    const herName = herNameInput.value.trim();

    if (password !== "040104") {
        errorMessage.textContent = "Ơ kìa… nhập sai rùi kìa 😝";
        return;
    }

    errorMessage.textContent = "";

    loginScreen.style.opacity = "0";
    loginScreen.style.visibility = "hidden";
    mainContent.style.opacity = "1";

    document.getElementById("mainTitle").textContent =
        `Happy New Year, ${herName}!`;

    // Phát cả 2 âm thanh cùng lúc sau khi login thành công
    bgMusic.volume = 0.6;
    fireworkAmbience.volume = 0.3;

    bgMusic.play();
    fireworkAmbience.play();

    startTypingEffect();

    if (!fireworksStarted) {
        startFireworks();
        fireworksStarted = true;
    }
});

/* Typing Effect */
function startTypingEffect() {
    const text = `Năm mới rồi, anh chúc em luôn giữ được nụ cười rạng rỡ như vậy nhé. Mong em lúc nào cũng tích cực và bình an, dù có bận rộn hay áp lực thì vẫn vững vàng theo cách của mình. Chúc em thật nhiều sức khỏe, ngủ ngon hơn và có một năm mới nhiều niềm vui. Hy vọng năm nay chúng mình sẽ có thêm nhiều câu chuyện thú vị cùng nhau.`;

    const typingText = document.getElementById("typingText");
    let index = 0;

    function type() {
        if (index < text.length) {
            typingText.textContent += text.charAt(index);
            index++;
            setTimeout(type, 25);
        }
    }

    type();
}

/* Fireworks giữ nguyên */
const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
let rockets = [];

function randomColor() {
    const colors = ["#ff4d88", "#ffd700", "#4da6ff", "#7dffb3", "#ffffff", "#ff8fb1"];
    return colors[Math.floor(Math.random() * colors.length)];
}

function createRocket() {
    rockets.push({
        x: Math.random() * canvas.width,
        y: canvas.height,
        speed: Math.random() * 4 + 4,
        color: randomColor(),
        alpha: 1
    });
}

function createExplosion(x, y) {
    for (let i = 0; i < 60; i++) {
        particles.push({
            x: x,
            y: y,
            angle: Math.random() * 2 * Math.PI,
            speed: Math.random() * 5 + 2,
            radius: 2,
            color: randomColor(),
            life: 100
        });
    }
}

function startFireworks() {
    setInterval(() => {
        createRocket();
    }, 800);

    animate();
}

function animate() {
    requestAnimationFrame(animate);
    ctx.fillStyle = "rgba(0,0,0,0.15)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    rockets.forEach((r, i) => {
        r.y -= r.speed;
        r.alpha -= 0.01;

        ctx.globalAlpha = r.alpha;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.y < canvas.height / 2) {
            createExplosion(r.x, r.y);
            rockets.splice(i, 1);
        }
    });

    ctx.globalAlpha = 1;

    particles.forEach((p, index) => {
        p.x += Math.cos(p.angle) * p.speed;
        p.y += Math.sin(p.angle) * p.speed;
        p.life--;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        if (p.life <= 0) {
            particles.splice(index, 1);
        }
    });
}

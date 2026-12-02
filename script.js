
document.addEventListener("DOMContentLoaded", () => {

    const button = document.getElementById("blow");
    const flame = document.getElementById("flame");
    const container = document.getElementById("confetti-container");
    const hearts = document.getElementById("hearts-container");
    const card = document.getElementById("card");
    const music = document.getElementById("bgMusic");

    let started = false;

    // Запуск музыки
    async function startMusic() {
        if (!music) return;

        try {
            await music.play();
        } catch (error) {
            console.log("Музыка не запустилась:", error);
        }
    }

    // Создание конфетти
    function createConfetti() {

        const colors = [
            "#ff1744",
            "#ffeb3b",
            "#00e676",
            "#2979ff",
            "#e040fb",
            "#ff9100",
            "#ffffff",
            "#ff80ab"
        ];

        for (let i = 0; i < 180; i++) {

            const piece = document.createElement("div");

            piece.className = "confetti";
            piece.style.left = Math.random() * 100 + "vw";

            piece.style.backgroundColor =
                colors[Math.floor(Math.random() * colors.length)];

            piece.style.animationDelay = Math.random() * 2 + "s";
            piece.style.animationDuration =
                (3 + Math.random() * 3) + "s";

            container.appendChild(piece);

            setTimeout(() => piece.remove(), 7000);
        }
    }

    // Плавающие сердечки
    function createHearts() {

        const symbols = ["❤️", "💗", "💕", "💖", "💘", "💝"];

        setInterval(() => {

            const heart = document.createElement("div");

            heart.className = "heart";

            heart.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            heart.style.left = Math.random() * 100 + "vw";
            heart.style.fontSize =
                (18 + Math.random() * 25) + "px";

            hearts.appendChild(heart);

            setTimeout(() => heart.remove(), 6000);

        }, 600);
    }

    // Нажатие на кнопку торта
    button.addEventListener("click", async () => {

        if (started) return;

        started = true;

        // Задуваем свечу
        flame.style.display = "none";

        // Показываем поздравление
        card.classList.add("show-greeting");

        button.textContent = "Ура! 🎉";
        button.disabled = true;

        // Музыка начинается сразу после нажатия
        await startMusic();

        // Запускаем эффекты
        createConfetti();
        createHearts();

    });

});



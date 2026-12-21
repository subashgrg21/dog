
document.addEventListener("DOMContentLoaded", function() {

    const pages = document.querySelectorAll(".page");

    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const pageNumber = document.getElementById("pageNumber");

    let currentPage = 0;

    function showPage() {

        pages.forEach(function(page) {
            page.classList.remove("active");
        });

        pages[currentPage].classList.add("active");

        pageNumber.textContent =
            (currentPage + 1) + " / " + pages.length;

        prevBtn.style.display =
            currentPage === 0 ? "none" : "inline-flex";

        nextBtn.style.display =
            currentPage === pages.length - 1
            ? "none"
            : "inline-flex";
    }
    nextBtn.addEventListener("click", function() {

        if (currentPage < pages.length - 1) {
            currentPage++;
            showPage();
        }

    });

    prevBtn.addEventListener("click", function() {

        if (currentPage > 0) {
            currentPage--;
            showPage();
        }

    });

    document.addEventListener("keydown", function(event) {

        if (event.key === "ArrowRight" &&
            currentPage < pages.length - 1) {

            currentPage++;
            showPage();

        }

        if (event.key === "ArrowLeft" &&
            currentPage > 0) {

            currentPage--;
            showPage();

        }

    });

    showPage();

    const dogBtn = document.getElementById("dogBtn");
    const feedBtn = document.getElementById("feedBtn");
    const playBtn = document.getElementById("playBtn");
    const resetBtn = document.getElementById("resetBtn");

    const scoreDisplay = document.getElementById("score");
    const happinessBar = document.getElementById("happiness");
    const dogMessage = document.getElementById("dogMessage");

    let score = 0;
    let happiness = 0;

    const messages = [
        "ありがとう！とっても嬉しい！🐶",
        "わーい！もっと遊ぼう！",
        "ポチはとても幸せです！❤️",
        "大好き！ありがとう！",
        "今日は最高の日だワン！"
    ];

    function updateGame(message) {

        scoreDisplay.textContent = score;

        happinessBar.style.width = happiness + "%";

        dogMessage.textContent = message;

    }

    dogBtn.addEventListener("click", function() {

        score += 5;
        happiness = Math.min(happiness + 5, 100);

        updateGame("なでなでありがとう！ワンワン！🐶");

    });

    feedBtn.addEventListener("click", function() {

        score += 10;
        happiness = Math.min(happiness + 10, 100);

        updateGame("おいしい！ごはんありがとう！🍖");

    });

    playBtn.addEventListener("click", function() {

        score += 15;
        happiness = Math.min(happiness + 15, 100);

        if (happiness === 100) {

            updateGame("最高に幸せ！ポチは大喜び！🎉");

        } else {

            const randomIndex =
                Math.floor(Math.random() * messages.length);

            updateGame(messages[randomIndex]);

        }

    });
    resetBtn.addEventListener("click", function() {

        score = 0;
        happiness = 0;

        updateGame("こんにちは！もう一度一緒に遊ぼう！🐶");

    });

});

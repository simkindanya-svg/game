window.onload = function() {
    const birthdayCell = document.getElementById('birthday-click');
    const audio = document.getElementById('birthday-audio');

    if (birthdayCell && audio) {
        birthdayCell.onclick = function() {
            // Воспроизводим, только если музыка сейчас НЕ играет
            if (audio.paused) {
                audio.play()
                .then(() => {
                    console.log("Песня запущена!");
                })
                .catch(error => {
                    console.error("Ошибка воспроизведения:", error);
                    alert("Сначала кликните в любом месте сайта, чтобы разрешить звук!");
                });
            } else {
                console.log("Песня уже идет, не прерываем.");
            }
        };
    } else {
        console.error("Элементы не найдены! Проверь ID в HTML-коде.");
    }
};
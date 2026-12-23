
const title = document.getElementById('title');

function numero(value) {

    title.textContent = value;

    if (!('speechSynthesis' in window)) {
        alert("المتصفح لا يدعم النطق الصوتي");
        return;
    }

    window.speechSynthesis.cancel();

    const message = new SpeechSynthesisUtterance(value);

    message.lang = "ar";

    message.rate = 0.8;
    message.volume = 1;
    message.pitch = 1;

    message.onstart = function() {
        console.log("بدأ الصوت");
    };

    message.onerror = function(event) {
        console.log("خطأ صوتي:", event.error);
    };

    window.speechSynthesis.speak(message);
}


const title = document.getElementById('title');

function numero(value) {

    // عرض اسم الشخصية أو الرقم
    title.textContent = value;

    // إيقاف الصوت السابق
    window.speechSynthesis.cancel();

    // إنشاء رسالة صوتية
    const message = new SpeechSynthesisUtterance(value);

    // تحديد اللغة العربية
    message.lang = "ar-SA";

    // سرعة الصوت
    message.rate = 0.85;

    // درجة الصوت
    message.pitch = 1;

    // تشغيل الصوت
    window.speechSynthesis.speak(message);
}

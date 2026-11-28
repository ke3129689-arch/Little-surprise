// A journey begins with a single click.
// یک سفر، با یک کلیک آغاز می‌شود.

const stages = document.querySelectorAll(".stage");


// Move from one moment to another.
// از یک لحظه به لحظه دیگر برو.

function showStage(stageId) {

    // Hide every chapter of the story.
    // تمام فصل‌های داستان را پنهان کن.

    stages.forEach((stage) => {
        stage.classList.remove("active");
    });


    // Reveal the chapter we have reached.
    // فصلی را که به آن رسیده‌ایم آشکار کن.

    const targetStage = document.getElementById(stageId);

    if (targetStage) {
        targetStage.classList.add("active");
    }


    // Return the visitor to the beginning of the page.
    // بازدیدکننده را به ابتدای صفحه برگردان.

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// The first button opens the little journey.
// دکمه نخست، سفر کوچک را باز می‌کند.

const startButton = document.getElementById("start-button");

startButton.addEventListener("click", () => {

    // Let the story begin.
    // بگذار داستان آغاز شود.

    showStage("star-stage");

});


// Stars hold messages waiting to be discovered.
// ستاره‌ها، پیام‌هایی را نگه می‌دارند که منتظر کشف شدن‌اند.

const starButtons = document.querySelectorAll(".star-button");

const starsNextButton = document.getElementById("stars-next");

let discoveredStars = 0;


// Listen to every little star.
// به هر ستاره کوچک گوش بده.

starButtons.forEach((star) => {

    star.addEventListener("click", () => {

        // Find the message hidden behind this star.
        // پیام مخفی پشت این ستاره را پیدا کن.

        const messageId = star.dataset.message;

        const message = document.getElementById(messageId);


        // Reveal the message if it has not appeared before.
        // اگر پیام قبلاً ظاهر نشده، آن را آشکار کن.

        if (message && message.style.display !== "block") {

            message.style.display = "block";

            discoveredStars++;


            // A discovered star shines a little brighter.
            // ستاره کشف‌شده، کمی روشن‌تر می‌درخشد.

            star.style.color = "#ffffff";

            star.style.transform = "scale(1.3)";


            // Three stars open the next chapter.
            // سه ستاره، فصل بعدی را باز می‌کنند.

            if (discoveredStars === 3) {

                starsNextButton.style.display = "inline-flex";

            }

        }

    });

});


// Continue after discovering the stars.
// پس از کشف ستاره‌ها، ادامه بده.

starsNextButton.addEventListener("click", () => {

    showStage("candle-stage");

});


// A candle waits for someone to light it.
// شمع، منتظر کسی می‌ماند تا روشنش کند.

const lightCandleButton = document.getElementById("light-candle");

const flame = document.getElementById("flame");

const candleMessage = document.getElementById("candle-message");

const candleNextButton = document.getElementById("candle-next");

const candleContainer = document.querySelector(".candle-container");


// Light the candle with a click.
// شمع را با یک کلیک روشن کن.

lightCandleButton.addEventListener("click", () => {

    // Let the little flame appear.
    // بگذار شعله کوچک ظاهر شود.

    flame.classList.add("lit");


    // Let the candle share its light.
    // بگذار شمع، نور خود را شریک شود.

    candleContainer.classList.add("glowing");


    // Reveal the words hidden in the light.
    // واژه‌های پنهان در نور را آشکار کن.

    candleMessage.style.display = "block";


    // The candle has been lit.
    // شمع روشن شده است.

    lightCandleButton.textContent = "The candle is glowing ✨";


    // Allow the journey to continue.
    // اجازه بده سفر ادامه پیدا کند.

    candleNextButton.style.display = "inline-flex";

});


// Move beyond the candle.
// از شمع عبور کن.

candleNextButton.addEventListener("click", () => {

    showStage("gift-stage");

});


// A gift waits for its moment.
// هدیه، منتظر لحظه خودش می‌ماند.

const openGiftButton = document.getElementById("open-gift");

const giftContainer = document.getElementById("gift-container");

const giftMessage = document.getElementById("gift-message");

const giftNextButton = document.getElementById("gift-next");


// Open the gift box.
// جعبه هدیه را باز کن.

openGiftButton.addEventListener("click", () => {

    // Lift the lid of the little gift.
    // درِ هدیه کوچک را بلند کن.

    giftContainer.classList.add("open");


    // Reveal what was waiting inside.
    // چیزی را که داخل منتظر بود آشکار کن.

    giftMessage.style.display = "block";


    // The gift has been opened.
    // هدیه باز شده است.

    openGiftButton.textContent = "The gift is open 🌷";


    // Reveal the next button.
    // دکمه مرحله بعد را آشکار کن.

    giftNextButton.style.display = "inline-flex";

});


// Continue after opening the gift.
// پس از باز کردن هدیه، ادامه بده.

giftNextButton.addEventListener("click", () => {

    showStage("questions-stage");

});


// Some choices are little windows into the heart.
// بعضی انتخاب‌ها، پنجره‌های کوچکی به قلب‌اند.

const choiceButtons = document.querySelectorAll(".choice-button");


// Listen to every choice.
// به هر انتخاب گوش بده.

choiceButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // Remove the selection from the other choices.
        // انتخاب را از گزینه‌های دیگر بردار.

        choiceButtons.forEach((otherButton) => {

            otherButton.classList.remove("selected");

        });


        // Remember the chosen moment.
        // لحظه انتخاب‌شده را به یاد داشته باش.

        button.classList.add("selected");

    });

});


// Continue after the little questions.
// پس از سؤال‌های کوچک، ادامه بده.

const questionsNextButton = document.getElementById("questions-next");

questionsNextButton.addEventListener("click", () => {

    showStage("envelope-stage");

});


// A letter hides behind a closed envelope.
// نامه‌ای پشت یک پاکت بسته پنهان است.

const envelope = document.getElementById("envelope");

const openLetterButton = document.getElementById("open-letter");


// Open the envelope.
// پاکت نامه را باز کن.

openLetterButton.addEventListener("click", () => {

    // Reveal the letter inside.
    // نامه داخل را آشکار کن.

    envelope.classList.add("open");


    // Wait for the envelope animation to finish.
    // منتظر تمام شدن انیمیشن پاکت بمان.

    openLetterButton.textContent = "The letter is open 💌";


    // Let the letter appear after a short moment.
    // بگذار نامه پس از لحظه‌ای کوتاه ظاهر شود.

    setTimeout(() => {

        showStage("letter-stage");

    }, 1200);

});


// The letter has something honest to say.
// نامه، حرفی صادقانه برای گفتن دارد.

const letterNextButton = document.getElementById("letter-next");

letterNextButton.addEventListener("click", () => {

    showStage("reply-stage");

});


// A reply is optional, never required.
// پاسخ اختیاری است، هرگز اجباری نیست.

const replyButton = document.getElementById("reply-button");

const replyMessage = document.getElementById("reply-message");

const replyNote = document.getElementById("reply-note");


// Finish the journey with a final click.
// سفر را با یک کلیک پایانی تمام کن.

replyButton.addEventListener("click", () => {

    // The written message stays on this page only.
    // پیام نوشته‌شده، فقط در همین صفحه باقی می‌ماند.

    const writtenMessage = replyMessage.value;


    // This page does not send messages to anyone.
    // این صفحه، پیام را برای کسی ارسال نمی‌کند.

    console.log("Optional reply:", writtenMessage);


    // Let the final moment arrive.
    // بگذار لحظه پایانی از راه برسد.

    showStage("final-stage");

});


// The end of the journey is also a beginning.
// پایان سفر، خودش آغاز دیگری است.
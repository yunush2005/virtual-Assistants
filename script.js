
let btn = document.querySelector("#btn")
let content = document.querySelector("#content")
let voice = document.querySelector("#voice")

function speak(text) {
    let text_speak = new SpeechSynthesisUtterance(text)
    text_speak.rate = 1.5
    text_speak.pitch = 1
    text_speak.volume = 1
    window.speechSynthesis.speak(text_speak)
}

function wishMe() {
    let day = new Date()
    let hours = day.getHours()
    if (hours >= 0 && hours < 12) {
        speak("Good Morning Sir")
    } else if (hours >= 12 && hours < 19) {
        speak("Good afternoon sir")
    } else {
        speak("Good evening Sir")
    }
}

window.addEventListener('load', () => {
    wishMe();
})

let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
let recognition = new SpeechRecognition()
recognition.lang = "en-IN"
recognition.continuous = false
recognition.interimResults = false

recognition.onresult = (event) => {
    let currentIndex = event.resultIndex
    let transcript = event.results[currentIndex][0].transcript
    content.innerHTML = transcript
    takeCommand(transcript.toLowerCase())
}

btn.addEventListener("click", () => {
    recognition.start()
    btn.style.display = "none"
    voice.style.display = "block"
})

function takeCommand(message) {
    btn.style.display = "flex"
    voice.style.display = "none"

    if (message.includes("hello") || message.includes(" hi tutu") || message.includes("hi") || message.includes("hey")) {
        speak("Hello sir, what can I help you")
    }
    else if (message.includes("who are you")) {
        speak("I'm tutu virtual assistant, created by MakakmayumYunush")
    }
    else if (message.includes("open the youtube")) {
        speak("Opening YouTube")
        window.open("https://www.youtube.com/", "_blank")
    }
    else if (message.includes("open facebook")) {
        speak("Opening Facebook")
        window.open("https://www.facebook.com/", "_blank")
    }
    else if (message.includes("open the google")) {
        speak("Opening Google")
        window.open("https://www.google.com/", "_blank")
    }
    else if (message.includes("open instagram")) {
        speak("Opening Instagram")
        window.open("https://www.instagram.com/", "_blank")
    }

    else {
        speak(`This is what I found on the internet regarding ${message}`)
        window.open(`https://www.google.com/search?q=${message}`, "_blank")
    }
   
}


























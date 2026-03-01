let isListening = false;
let currentLang = 'hi-IN';
const outputText = document.getElementById('output-text');
const statusLabel = document.getElementById('status-label');
const toggleBtn = document.getElementById('toggle-btn');

// 1. Browser Compatibility Check (Professional Touch)
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
    alert("Web Speech API is not supported in this browser. Please use Chrome or Edge.");
}

const recognition = new SpeechRecognition();
recognition.continuous = true;
recognition.interimResults = true;
recognition.lang = currentLang; // Initial language set

// 2. Real-time Result Handling
recognition.onresult = (event) => {
    let finalTranscript = "";
    for (let i = 0; i < event.results.length; i++) {
        finalTranscript += event.results[i][0].transcript;
    }
    outputText.innerText = finalTranscript;
    outputText.style.color = "white";
    outputText.style.fontStyle = "normal";
};

// 3. Auto-Restart Logic (For continuous listening)
recognition.onend = () => {
    if (isListening) {
        recognition.start();
    }
};

// 4. Handle Language Change
function changeLang(lang, btn) {
    currentLang = lang;
    recognition.lang = lang; // API language update
    
    // UI Update for Tabs
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

// 5. Mic Control with UI Feedback
function handleMic() {
    if (!isListening) {
        try {
            recognition.start();
            isListening = true;
            updateMicUI(true);
        } catch (err) {
            console.error("Recognition error: ", err);
        }
    } else {
        recognition.stop();
        isListening = false;
        updateMicUI(false);
    }
}

// Helper function for cleaner code
function updateMicUI(isRecording) {
    if (isRecording) {
        toggleBtn.innerHTML = "🛑 Stop";
        toggleBtn.style.backgroundColor = "#ef4444";
        toggleBtn.style.color = "white";
        statusLabel.innerHTML = '<span class="recording-dot"></span> Mode: Live';
    } else {
        toggleBtn.innerHTML = "🎤 Start";
        toggleBtn.style.backgroundColor = "#4ade80";
        toggleBtn.style.color = "#064e3b";
        statusLabel.innerText = "Mode: Idle";
    }
}

// 6. Text-to-Speech Feature
function handleSpeak() {
    const text = outputText.innerText;
    // Condition to check if text is actual dictation
    if (!text || text.includes("converted into text")) {
        alert("Say something first so that I can read!");
        return;
    }

    window.speechSynthesis.cancel(); // Stop any ongoing speech
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = currentLang;
    window.speechSynthesis.speak(speech);
}

// 7. Fast Reset (No Page Reload)
function handleReset() {
    recognition.stop();
    isListening = false;
    outputText.innerText = "The voice will be converted into text here...";
    outputText.style.color = "var(--text-dim)";
    outputText.style.fontStyle = "italic";
    updateMicUI(false);
}
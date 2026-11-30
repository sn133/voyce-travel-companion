const $ = (id) => document.getElementById(id);
const translations = {
  "fr-FR": {
    "Where is the train platform?":"Où se trouve le quai du train ?",
    "Is my train delayed or cancelled?":"Mon train est-il retardé ou annulé ?",
    "Could you please help me?":"Pourriez-vous m'aider, s'il vous plaît ?",
    "Where is the nearest exit?":"Où se trouve la sortie la plus proche ?",
    "Where is platform two?":"Où se trouve le quai numéro deux ?"
  },
  "es-ES": {
    "Where is the train platform?":"¿Dónde está el andén del tren?",
    "Is my train delayed or cancelled?":"¿Mi tren está retrasado o cancelado?",
    "Could you please help me?":"¿Podría ayudarme, por favor?",
    "Where is the nearest exit?":"¿Dónde está la salida más cercana?",
    "Where is platform two?":"¿Dónde está el andén número dos?"
  },
  "de-DE": {
    "Where is the train platform?":"Wo ist der Bahnsteig?",
    "Is my train delayed or cancelled?":"Hat mein Zug Verspätung oder fällt er aus?",
    "Could you please help me?":"Könnten Sie mir bitte helfen?",
    "Where is the nearest exit?":"Wo ist der nächste Ausgang?",
    "Where is platform two?":"Wo ist Gleis zwei?"
  },
  "ja-JP": {
    "Where is the train platform?":"電車のホームはどこですか？",
    "Is my train delayed or cancelled?":"私の電車は遅延または運休していますか？",
    "Could you please help me?":"手伝っていただけますか？",
    "Where is the nearest exit?":"一番近い出口はどこですか？",
    "Where is platform two?":"2番ホームはどこですか？"
  }
};
let currentTranslation = "";
function showPhrase(text) {
  $("heardText").textContent = text;
  const lang = $("targetLang").value;
  currentTranslation = translations[lang]?.[text] || "This phrase is not in the offline demo phrasebook yet. Try one of the Quick Help phrases.";
  $("translatedText").textContent = currentTranslation;
}
document.querySelectorAll(".phrase").forEach(btn => btn.addEventListener("click", () => showPhrase(btn.dataset.phrase)));
$("speakButton").addEventListener("click", () => {
  if (!currentTranslation) return;
  if (!("speechSynthesis" in window)) { $("notice").textContent = "Speech playback is not supported in this browser."; return; }
  const utterance = new SpeechSynthesisUtterance(currentTranslation);
  utterance.lang = $("targetLang").value;
  speechSynthesis.cancel(); speechSynthesis.speak(utterance);
});
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.continuous = false; recognition.interimResults = false;
  recognition.onstart = () => { $("micStatus").textContent = "Listening… speak now"; $("micButton").classList.add("listening"); };
  recognition.onend = () => { $("micButton").classList.remove("listening"); if ($("micStatus").textContent === "Listening… speak now") $("micStatus").textContent = "Tap the microphone and speak"; };
  recognition.onerror = (event) => { $("micStatus").textContent = event.error === "not-allowed" ? "Allow microphone access in your browser" : "Couldn't hear that. Please try again."; };
  recognition.onresult = (event) => { const spoken = event.results[0][0].transcript; $("micStatus").textContent = "Got it — translation ready"; showPhrase(spoken); };
  $("micButton").addEventListener("click", () => { recognition.lang = $("sourceLang").value; try { recognition.start(); } catch(e) { $("micStatus").textContent = "Please wait a moment and try again."; } });
} else {
  $("micButton").addEventListener("click", () => { $("micStatus").textContent = "Voice input is not supported here. Try Chrome or Edge."; });
}

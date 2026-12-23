// Native bridges for the Android WebView build.
// The WebView does not provide Web Speech API, so we route it
// to Android TextToSpeech and SpeechRecognizer.

(function () {
  if (!window.AndroidBridge) {
    return;
  }

  var voices = [
    { name: "Android TTS — мужской (English US)", voiceURI: "android-male-en-US", lang: "en-US", default: false },
    { name: "Android TTS — женский (English US)", voiceURI: "android-female-en-US", lang: "en-US", default: false },
    { name: "Android TTS — мужской (English UK)", voiceURI: "android-male-en-GB", lang: "en-GB", default: false },
    { name: "Android TTS — женский (English UK)", voiceURI: "android-female-en-GB", lang: "en-GB", default: false },
    { name: "Android TTS (English US)", voiceURI: "android-en-US", lang: "en-US", default: true },
    { name: "Android TTS (English UK)", voiceURI: "android-en-GB", lang: "en-GB", default: false },
    { name: "Android TTS (Russian)", voiceURI: "android-ru-RU", lang: "ru-RU", default: false }
  ];

  function Utterance(text) {
    this.text = text;
    this.lang = "en-US";
    this.voice = null;
    this.rate = 1;
    this.pitch = 1;
    this.volume = 1;
  }
  window.SpeechSynthesisUtterance = Utterance;

  var speakSeq = 0;
  var pendingUtterances = {};

  window.__nativeSpeechDone = function (id) {
    var utterance = pendingUtterances[id];
    delete pendingUtterances[id];
    if (utterance && typeof utterance.onend === "function") {
      try { utterance.onend({}); } catch (e) {}
    }
  };

  window.speechSynthesis = {
    speaking: false,
    pending: false,
    getVoices: function () { return voices.slice(); },
    addEventListener: function () {},
    cancel: function () {
      pendingUtterances = {};
      try { window.AndroidBridge.stopSpeak(); } catch (e) {}
    },
    speak: function (utterance) {
      try {
        var lang = utterance.lang || (utterance.voice && utterance.voice.lang) || "en-US";
        if (utterance.voice && utterance.voice.lang) lang = utterance.voice.lang;
        var uri = (utterance.voice && utterance.voice.voiceURI) || "";
        var gender = uri.indexOf("android-male") === 0 ? "male" : (uri.indexOf("android-female") === 0 ? "female" : "");
        speakSeq += 1;
        var id = "u" + speakSeq;
        pendingUtterances[id] = utterance;
        if (typeof window.AndroidBridge.speakFull === "function") {
          window.AndroidBridge.speakFull(utterance.text || "", lang, utterance.rate || 1, utterance.pitch || 1, gender, id);
        } else if (typeof window.AndroidBridge.speakWithId === "function") {
          window.AndroidBridge.speakWithId(utterance.text || "", lang, utterance.rate || 1, id);
        } else {
          window.AndroidBridge.speak(utterance.text || "", lang, utterance.rate || 1);
        }
      } catch (e) {}
    }
  };

  var active = null;

  window.__nativeSpeechResult = function (transcript) {
    var session = active;
    active = null;
    if (!session) return;
    if (session.onresult) {
      session.onresult({ results: [[{ transcript: transcript }]] });
    }
    if (session.onend) session.onend();
  };

  window.__nativeSpeechError = function (code) {
    var session = active;
    active = null;
    if (!session) return;
    if (session.onerror) session.onerror({ error: code });
    if (session.onend) session.onend();
  };

  function Recognition() {
    this.lang = "en-US";
    this.continuous = false;
    this.interimResults = false;
    this.maxAlternatives = 1;
    this.onstart = null;
    this.onresult = null;
    this.onerror = null;
    this.onend = null;
  }

  Recognition.prototype.start = function () {
    active = this;
    try {
      if (this.onstart) this.onstart();
      window.AndroidBridge.startListening(this.lang || "en-US");
    } catch (e) {
      active = null;
      if (this.onerror) this.onerror({ error: "aborted" });
      if (this.onend) this.onend();
    }
  };

  Recognition.prototype.stop = function () {
    try { window.AndroidBridge.stopListening(); } catch (e) {}
  };

  Recognition.prototype.abort = Recognition.prototype.stop;

  window.SpeechRecognition = Recognition;
  window.webkitSpeechRecognition = Recognition;
})();

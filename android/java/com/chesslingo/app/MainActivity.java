package com.chesslingo.app;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.util.Log;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

public class MainActivity extends Activity {

    private static final String TAG = "ChessLingo";
    private static final String HOST = "appassets.local";
    private static final String BASE = "https://" + HOST + "/";

    private WebView webView;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private SpeechRecognizer recognizer;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#101522"));
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setMediaPlaybackRequiresUserGesture(false);

        webView.addJavascriptInterface(new Bridge(), "AndroidBridge");

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(PermissionRequest request) {
                request.grant(request.getResources());
            }
        });

        tts = new TextToSpeech(this, status -> {
            ttsReady = (status == TextToSpeech.SUCCESS);
            if (!ttsReady) {
                Log.w(TAG, "TTS init failed: " + status);
            }
        });
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            @Override public void onStart(String utteranceId) {}
            @Override public void onDone(String utteranceId) {
                callJs("window.__nativeSpeechDone && window.__nativeSpeechDone(" + JSONObject.quote(utteranceId) + ")");
            }
            @Override public void onError(String utteranceId) {
                callJs("window.__nativeSpeechDone && window.__nativeSpeechDone(" + JSONObject.quote(utteranceId) + ")");
            }
        });

        recognizer = SpeechRecognizer.createSpeechRecognizer(this);
        recognizer.setRecognitionListener(new RecognitionListener() {
            @Override public void onReadyForSpeech(Bundle params) {}
            @Override public void onBeginningOfSpeech() {}
            @Override public void onRmsChanged(float rmsdB) {}
            @Override public void onBufferReceived(byte[] buffer) {}
            @Override public void onEndOfSpeech() {}
            @Override public void onPartialResults(Bundle partialResults) {}
            @Override public void onEvent(int eventType, Bundle params) {}

            @Override
            public void onError(int error) {
                String code;
                switch (error) {
                    case SpeechRecognizer.ERROR_NO_MATCH:
                    case SpeechRecognizer.ERROR_SPEECH_TIMEOUT:
                        code = "no-speech";
                        break;
                    case SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS:
                        code = "not-allowed";
                        break;
                    case SpeechRecognizer.ERROR_AUDIO:
                        code = "audio-capture";
                        break;
                    case SpeechRecognizer.ERROR_NETWORK:
                    case SpeechRecognizer.ERROR_NETWORK_TIMEOUT:
                    case SpeechRecognizer.ERROR_SERVER:
                        code = "network";
                        break;
                    default:
                        code = "aborted";
                }
                callJs("window.__nativeSpeechError && window.__nativeSpeechError(" + JSONObject.quote(code) + ")");
            }

            @Override
            public void onResults(Bundle results) {
                ArrayList<String> matches = results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                String transcript = (matches != null && !matches.isEmpty()) ? matches.get(0) : "";
                callJs("window.__nativeSpeechResult && window.__nativeSpeechResult(" + JSONObject.quote(transcript) + ")");
            }
        });

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                String host = request.getUrl().getHost();
                if (HOST.equals(host)) {
                    String path = request.getUrl().getPath();
                    if (path == null || path.equals("/") || path.equals("/index.html")) {
                        path = "/index.html";
                    }
                    return serveAsset(path.substring(1), request);
                }
                return null;
            }
        });

        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, 11);
        }

        String html;
        try {
            html = readAsset("index.html");
        } catch (IOException e) {
            html = "<h1>ChessLingo: index.html not found</h1>";
        }
        html = html.replaceFirst("(?i)<head>", "<head><script src=\"shim.js\"></script>");
        webView.loadDataWithBaseURL(BASE, html, "text/html", "utf-8", null);
    }

    private void callJs(final String script) {
        runOnUiThread(() -> {
            if (webView != null) {
                webView.evaluateJavascript(script, null);
            }
        });
    }

    private String readAsset(String name) throws IOException {
        InputStream in = getAssets().open(name);
        try {
            byte[] data = in.readAllBytes();
            return new String(data, "UTF-8");
        } finally {
            in.close();
        }
    }

    private WebResourceResponse serveAsset(String name, WebResourceRequest request) {
        try {
            InputStream in = getAssets().open(name);
            String mime = "application/octet-stream";
            if (name.endsWith(".js")) mime = "text/javascript";
            else if (name.endsWith(".html")) mime = "text/html";
            else if (name.endsWith(".css")) mime = "text/css";
            else if (name.endsWith(".svg")) mime = "image/svg+xml";
            else if (name.endsWith(".jpg") || name.endsWith(".jpeg")) mime = "image/jpeg";
            else if (name.endsWith(".png")) mime = "image/png";
            else if (name.endsWith(".mp4")) mime = "video/mp4";
            else if (name.endsWith(".wasm")) mime = "application/wasm";
            else if (name.endsWith(".json")) mime = "application/json";

            boolean isText = mime.startsWith("text/") || mime.endsWith("json") || mime.endsWith("svg+xml");
            String encoding = isText ? "utf-8" : null;

            Map<String, String> headers = new HashMap<>();
            headers.put("Access-Control-Allow-Origin", "*");
            headers.put("Accept-Ranges", "bytes");

            long total = in.available();

            // Range-запросы нужны, чтобы видео в WebView можно было перематывать.
            String rangeHeader = request.getRequestHeaders() != null
                    ? request.getRequestHeaders().get("Range") : null;

            if (rangeHeader != null && rangeHeader.startsWith("bytes=") && total > 0) {
                String[] parts = rangeHeader.substring(6).trim().split("-", -1);
                long start = parts[0].isEmpty() ? 0 : Long.parseLong(parts[0]);
                long end = (parts.length > 1 && !parts[1].isEmpty())
                        ? Long.parseLong(parts[1]) : total - 1;
                if (end >= total) end = total - 1;

                if (start < 0 || start > end) {
                    in.close();
                    headers.put("Content-Range", "bytes */" + total);
                    return new WebResourceResponse(mime, encoding, 416, "Range Not Satisfiable", headers,
                            new ByteArrayInputStream(new byte[0]));
                }

                skipFully(in, start);

                long length = end - start + 1;
                headers.put("Content-Range", "bytes " + start + "-" + end + "/" + total);
                headers.put("Content-Length", String.valueOf(length));

                return new WebResourceResponse(mime, encoding, 206, "Partial Content", headers,
                        new LimitedInputStream(in, length));
            }

            headers.put("Content-Length", String.valueOf(total));
            return new WebResourceResponse(mime, encoding, 200, "OK", headers, in);
        } catch (Exception e) {
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", new HashMap<>(), new ByteArrayInputStream(new byte[0]));
        }
    }

    private static void skipFully(InputStream in, long amount) throws IOException {
        long remaining = amount;
        while (remaining > 0) {
            long skipped = in.skip(remaining);
            if (skipped <= 0) {
                if (in.read() == -1) return;
                skipped = 1;
            }
            remaining -= skipped;
        }
    }

    /** Отдаёт из потока только заданное число байт (для ответа 206 Partial Content). */
    private static class LimitedInputStream extends InputStream {
        private final InputStream inner;
        private long remaining;

        LimitedInputStream(InputStream inner, long limit) {
            this.inner = inner;
            this.remaining = limit;
        }

        @Override
        public int read() throws IOException {
            if (remaining <= 0) return -1;
            int value = inner.read();
            if (value >= 0) remaining--;
            return value;
        }

        @Override
        public int read(byte[] buffer, int offset, int length) throws IOException {
            if (remaining <= 0) return -1;
            int allowed = (int) Math.min(length, remaining);
            int count = inner.read(buffer, offset, allowed);
            if (count > 0) remaining -= count;
            return count;
        }

        @Override
        public void close() throws IOException {
            inner.close();
        }
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        if (tts != null) {
            tts.stop();
            tts.shutdown();
        }
        if (recognizer != null) {
            recognizer.destroy();
        }
        if (webView != null) {
            webView.destroy();
        }
        super.onDestroy();
    }

    public class Bridge {

        @JavascriptInterface
        public void speak(String text, String lang, float rate) {
            if (!ttsReady || tts == null) return;
            Locale locale = Locale.forLanguageTag(lang == null ? "en-US" : lang);
            tts.setLanguage(locale);
            tts.setSpeechRate(rate <= 0 ? 1f : rate);
            tts.speak(text, TextToSpeech.QUEUE_ADD, null, "chesslingo");
        }

        @JavascriptInterface
        public void speakWithId(String text, String lang, float rate, String id) {
            speakInternal(text, lang, rate, 1f, "", id);
        }

        @JavascriptInterface
        public void speakFull(String text, String lang, float rate, float pitch, String gender, String id) {
            speakInternal(text, lang, rate, pitch, gender, id);
        }

        private void speakInternal(String text, String lang, float rate, float pitch, String gender, String id) {
            if (!ttsReady || tts == null) return;
            Locale locale = Locale.forLanguageTag(lang == null ? "en-US" : lang);
            tts.setLanguage(locale);
            tts.setSpeechRate(rate <= 0 ? 1f : rate);

            Voice chosen = null;
            if (gender != null && !gender.isEmpty()) {
                try {
                    java.util.Set<Voice> all = tts.getVoices();
                    if (all != null) {
                        for (Voice voice : all) {
                            Locale voiceLocale = voice.getLocale();
                            if (voiceLocale == null || !voiceLocale.getLanguage().equals(locale.getLanguage())) continue;
                            String name = voice.getName() == null ? "" : voice.getName().toLowerCase(Locale.ROOT);
                            if ("male".equals(gender)) {
                                if (name.contains("female")) continue;
                                if (name.contains("male")) { chosen = voice; break; }
                            } else if ("female".equals(gender) && name.contains("female")) {
                                chosen = voice; break;
                            }
                        }
                    }
                } catch (Exception ignored) {}
            }

            if (chosen != null) {
                try { tts.setVoice(chosen); } catch (Exception ignored) {}
            }

            float finalPitch = pitch <= 0 ? 1f : pitch;
            if (chosen == null && "male".equals(gender)) {
                finalPitch = Math.max(0.55f, finalPitch * 0.75f);
            }
            tts.setPitch(finalPitch);
            tts.speak(text, TextToSpeech.QUEUE_ADD, null, id == null ? "chesslingo" : id);
        }

        @JavascriptInterface
        public void stopSpeak() {
            if (tts != null) tts.stop();
        }

        @JavascriptInterface
        public void startListening(String lang) {
            runOnUiThread(() -> {
                if (recognizer == null) return;
                if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
                    callJs("window.__nativeSpeechError && window.__nativeSpeechError('not-allowed')");
                    return;
                }
                Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
                intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
                intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang == null ? "en-US" : lang);
                intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1);
                try {
                    recognizer.startListening(intent);
                } catch (Exception e) {
                    callJs("window.__nativeSpeechError && window.__nativeSpeechError('aborted')");
                }
            });
        }

        @JavascriptInterface
        public void stopListening() {
            runOnUiThread(() -> {
                if (recognizer != null) recognizer.stopListening();
            });
        }
    }
}

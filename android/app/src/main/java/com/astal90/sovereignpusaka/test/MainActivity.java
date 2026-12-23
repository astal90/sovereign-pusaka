package com.astal90.sovereignpusaka.test;

import android.app.Activity;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.webkit.WebViewAssetLoader;
import androidx.webkit.WebViewClientCompat;
import java.util.concurrent.atomic.AtomicBoolean;

public final class MainActivity extends Activity {
    private WebView web;
    private Thread updater;
    private PatchManager patches;
    private final AtomicBoolean launched = new AtomicBoolean(false);
    private static final String HOME = "https://appassets.androidplatform.net/assets/www/index.html";

    @Override public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION |
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
        patches = new PatchManager(this);
        LinearLayout layout=new LinearLayout(this);
        layout.setOrientation(LinearLayout.VERTICAL);
        layout.setGravity(Gravity.CENTER);
        layout.setPadding(28,28,28,28);
        layout.setBackgroundColor(0xff241728);
        TextView message=new TextView(this);
        message.setText("Sovereign: Pusaka\nChecking for game updates...");
        message.setTextSize(18); message.setTextColor(0xffffe2b2);
        message.setGravity(Gravity.CENTER);
        layout.addView(message);
        Button offline=new Button(this);
        offline.setText("Play installed version");
        offline.setOnClickListener(v -> {
            if(updater!=null)updater.interrupt();
            startGame();
        });
        layout.addView(offline);
        setContentView(layout);

        updater=new Thread(() -> {
            try { patches.prepare(); }
            finally { runOnUiThread(this::startGame); }
        },"game-patch-worker");
        updater.start();
    }

    private void startGame() {
        if(!launched.compareAndSet(false,true) || isFinishing())return;
        web = new WebView(this);
        setContentView(web);
        WebSettings settings=web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.setWebChromeClient(new WebChromeClient());
        // Only ONE path handler is allowed for /assets/. Route patch first,
        // then fall back to the installed APK assets for unchanged files.
        final WebViewAssetLoader.PathHandler overlay = patches.overlay();
        final WebViewAssetLoader.PathHandler installed =
                new WebViewAssetLoader.AssetsPathHandler(this);
        final WebViewAssetLoader loader=new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", path -> {
                    WebResourceResponse updated = overlay.handle(path);
                    return updated != null ? updated : installed.handle(path);
                })
                .build();
        web.setWebViewClient(new WebViewClientCompat() {
            @Override public WebResourceResponse shouldInterceptRequest(
                    WebView view, WebResourceRequest request) {
                return loader.shouldInterceptRequest(request.getUrl());
            }
        });
        web.loadUrl(HOME);
    }

    @Override public void onBackPressed() {
        if(web!=null && web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override public void onDestroy() {
        if(updater!=null)updater.interrupt();
        if(web!=null){ web.destroy();web=null; }
        super.onDestroy();
    }
}

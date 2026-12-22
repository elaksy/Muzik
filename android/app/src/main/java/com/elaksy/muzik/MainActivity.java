package com.elaksy.muzik;

import android.Manifest;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    static final String URL = "__SITE_URL__";
    WebView web;
    static MainActivity inst;

    // Sayfadaki oynatıcı bilgisi buraya gelir
    class Bridge {
        @JavascriptInterface public void nowPlaying(String title, String artist, boolean playing) {
            MusicService s = MusicService.inst;
            if (s != null) s.update(title, artist, playing);
        }
    }

    // Bildirimdeki düğmeler sayfaya komut gönderir
    static void ctl(final String cmd) {
        final MainActivity a = inst;
        if (a == null || a.web == null) return;
        a.web.post(new Runnable() { public void run() {
            a.web.evaluateJavascript("window.__ctl&&window.__ctl('" + cmd + "')", null);
        }});
    }

    // Ekran kapanınca sayfa "görünmez" sayılmasın, müzik devam etsin
    static class KeepWebView extends WebView {
        KeepWebView(Context c) { super(c); }
        @Override protected void onWindowVisibilityChanged(int v) {
            if (v != View.GONE) super.onWindowVisibilityChanged(View.VISIBLE);
        }
    }

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        inst = this;
        int bg = Color.parseColor("#0C0E13");
        getWindow().setStatusBarColor(bg);
        getWindow().setNavigationBarColor(bg);
        getWindow().getDecorView().setBackgroundColor(bg);

        web = new KeepWebView(this);
        web.setBackgroundColor(bg);
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);

        web.addJavascriptInterface(new Bridge(), "AndroidBridge");
        web.setWebChromeClient(new WebChromeClient());
        final String host = Uri.parse(URL).getHost();
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (!r.isForMainFrame()) return false;
                Uri u = r.getUrl();
                if (host != null && host.equals(u.getHost())) return false;
                startActivity(new Intent(Intent.ACTION_VIEW, u));
                return true;
            }
        });

        if (Build.VERSION.SDK_INT >= 33
                && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 1);
        }
        try { startForegroundService(new Intent(this, MusicService.class)); } catch (Exception e) { }

        web.loadUrl(URL);
    }

    @Override public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else moveTaskToBack(true);
    }

    @Override protected void onDestroy() {
        stopService(new Intent(this, MusicService.class));
        if (inst == this) inst = null;
        if (web != null) web.destroy();
        super.onDestroy();
    }
}

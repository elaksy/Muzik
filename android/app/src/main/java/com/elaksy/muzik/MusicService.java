package com.elaksy.muzik;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.graphics.drawable.Icon;
import android.media.MediaMetadata;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.os.Build;
import android.os.IBinder;

// Arka plan servisi + kilit ekranı / bildirim kontrolleri (önceki, oynat/duraklat, sonraki)
public class MusicService extends Service {
    static MusicService inst;
    MediaSession session;
    NotificationManager nm;
    String title = "Benim Müziğim", artist = "Hazır";
    boolean playing = false;
    boolean started = false;

    @Override public IBinder onBind(Intent i) { return null; }

    @Override public void onCreate() {
        super.onCreate();
        inst = this;
        nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        nm.createNotificationChannel(new NotificationChannel("music", "Müzik", NotificationManager.IMPORTANCE_LOW));
        session = new MediaSession(this, "muzik");
        session.setCallback(new MediaSession.Callback() {
            @Override public void onPlay() { MainActivity.ctl("play"); }
            @Override public void onPause() { MainActivity.ctl("pause"); }
            @Override public void onSkipToNext() { MainActivity.ctl("next"); }
            @Override public void onSkipToPrevious() { MainActivity.ctl("prev"); }
        });
        session.setActive(true);
    }

    @Override public int onStartCommand(Intent i, int flags, int id) {
        String a = i != null ? i.getAction() : null;
        if (a != null && a.startsWith("CTL_")) {
            MainActivity.ctl(a.equals("CTL_PREV") ? "prev" : a.equals("CTL_NEXT") ? "next" : "toggle");
            return START_STICKY;
        }
        if (!started) {
            started = true;
            Notification n = build();
            if (Build.VERSION.SDK_INT >= 29) startForeground(1, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
            else startForeground(1, n);
        }
        return START_STICKY;
    }

    void update(String t, String ar, boolean p) {
        title = (t == null || t.length() == 0) ? "Benim Müziğim" : t;
        artist = (ar == null || ar.length() == 0) ? " " : ar;
        playing = p;
        if (started) nm.notify(1, build());
    }

    PendingIntent act(String action, int code) {
        Intent in = new Intent(this, MusicService.class).setAction(action);
        return PendingIntent.getService(this, code, in, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    Notification build() {
        session.setMetadata(new MediaMetadata.Builder()
                .putString(MediaMetadata.METADATA_KEY_TITLE, title)
                .putString(MediaMetadata.METADATA_KEY_ARTIST, artist).build());
        session.setPlaybackState(new PlaybackState.Builder()
                .setActions(PlaybackState.ACTION_PLAY | PlaybackState.ACTION_PAUSE | PlaybackState.ACTION_PLAY_PAUSE
                        | PlaybackState.ACTION_SKIP_TO_NEXT | PlaybackState.ACTION_SKIP_TO_PREVIOUS)
                .setState(playing ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED, -1, 1f).build());

        Intent open = new Intent(this, MainActivity.class)
                .addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(this, 0, open,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);

        Notification.Action prev = new Notification.Action.Builder(
                Icon.createWithResource(this, android.R.drawable.ic_media_previous), "Önceki", act("CTL_PREV", 1)).build();
        Notification.Action tog = new Notification.Action.Builder(
                Icon.createWithResource(this, playing ? android.R.drawable.ic_media_pause : android.R.drawable.ic_media_play),
                playing ? "Duraklat" : "Oynat", act("CTL_TOGGLE", 2)).build();
        Notification.Action next = new Notification.Action.Builder(
                Icon.createWithResource(this, android.R.drawable.ic_media_next), "Sonraki", act("CTL_NEXT", 3)).build();

        return new Notification.Builder(this, "music")
                .setContentTitle(title)
                .setContentText(artist)
                .setSmallIcon(android.R.drawable.ic_media_play)
                .setContentIntent(pi)
                .setOngoing(playing)
                .addAction(prev).addAction(tog).addAction(next)
                .setStyle(new Notification.MediaStyle().setMediaSession(session.getSessionToken()).setShowActionsInCompactView(0, 1, 2))
                .build();
    }

    @Override public void onDestroy() {
        inst = null;
        if (session != null) { session.setActive(false); session.release(); }
        super.onDestroy();
    }
}

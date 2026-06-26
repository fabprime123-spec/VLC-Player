package com.client

import android.media.MediaPlayer
import com.facebook.react.bridge.*


class AudioPlayer(
    reactContext: ReactApplicationContext
) : ReactContextBaseJavaModule(reactContext) {


    private var player: MediaPlayer? = null


    override fun getName(): String {
        return "AudioPlayer"
    }


    @ReactMethod
    fun play(path: String) {
        player?.release()
        player = MediaPlayer().apply {
            setDataSource(
              reactApplicationContext,
              android.net.Uri.parse(path)
            )
            prepare()
            start()
        }
    }


    @ReactMethod
    fun pause() {

        player?.pause()

    }


    @ReactMethod
    fun resume() {

        player?.start()

    }


    @ReactMethod
    fun stop() {

        player?.stop()

        player?.release()

        player = null

    }

}
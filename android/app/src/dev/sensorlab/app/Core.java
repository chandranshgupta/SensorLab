// Rust hub (hub/src/android.rs) ke JNI darwaze. Sirf numbers jate hain.
package dev.sensorlab.app;

final class Core {
    static {
        System.loadLibrary("sensorlab_hub");
    }

    /** Hub chalao; port lautata hai (-1 = fail). Token = high aur low ke 32 hex akshar. */
    static native int start(long high, long low);

    static native void signal(int kind, float value);

    static native void usbOpened(int fd, int endpointIn, int endpointOut, int controlInterface);

    static native void usbClosed();

    static native void pcBoard(int flags);
}

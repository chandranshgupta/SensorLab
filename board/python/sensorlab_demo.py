"""Board par check: PC ke webcam/mic sach mein pahunch rahe hain? Har second ek line."""
import time

from sensorlab import Microphone, VideoCapture

cam, mic = VideoCapture(0), Microphone()
for _ in range(10):
    ok, frame = cam.read()
    if ok:
        raw = bytes(frame) if not hasattr(frame, "tobytes") else frame.tobytes()
        video = f"video {cam.width}x{cam.height} brightness {sum(raw) // len(raw)}"
    else:
        video = "video: none (turn Webcam on in the dashboard)"
    samples = mic.read(16000)
    audio = f"audio {len(samples)} samples peak {max(map(abs, samples))}" if samples else "audio: none (turn Microphone on)"
    print(video, "|", audio, flush=True)
    time.sleep(1)

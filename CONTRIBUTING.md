# Contributing to SensorLab

Thanks for helping. SensorLab works with one board today, the Arduino UNO Q. The next person who has an ESP32, a Pico or a Nano needs it to work with their board too, so that's the most useful thing to add. You don't need to own the board to help.

## Adding a board

A board works with SensorLab when it does three things over USB serial:

1. **Answers the hello.** SensorLab sends one JSON line, for example
   `{"source":"laptop","sensor":"hello","values":[1],"time":1793404655}`.
   The board replies with one JSON line per fact, for example `board_info`, `i2c` or a sensor reading, in the format in [PROTOCOL.md](PROTOCOL.md).
2. **Shows up as a device.** The hub finds the board by its USB vendor and product IDs. The UNO Q case is in [hub/src/board.rs](hub/src/board.rs).
3. **Sends only real sensor values.** A sensor the board doesn't have must not be sent as a made-up number. The UNO Q bridge sends `-1` for a value it can't read, so check what the protocol says before you copy that. Simulated values must be labelled `sim`. The desk only draws parts that were detected.

The UNO Q's board side is the best example: [board/python/sl_bridge.py](board/python/sl_bridge.py) answers the hello.

### Steps

1. Open an issue that names the board, its USB IDs and the sensors it has. Someone else may already be working on it.
2. Write the board's side: the code that answers the hello in the protocol format.
3. Add the board to the detection in `hub/src/board.rs`.
4. Add a test. Protocol tests live in `tests/`, and Rust tests in `hub/tests/`.
5. Run the test suites (below) and open a pull request.

## Running the tests

```powershell
python -m unittest discover -s tests -p "test_*.py"
node --test tests/*.test.js
cargo test --workspace
```

## Tell us what you tested

In your pull request, say exactly what you ran:
- **On hardware:** the board, its USB IDs and the commit you tested.
- **Without hardware:** say so, and say which tests you ran. A pull request that says "not tested on a real board" is welcome.

Never claim a board works if you haven't seen it answer.

## No hardware? Still helpful

- Try the app on your own PC or phone and report what breaks.
- Improve these docs or the website.
- Read a pull request and tell us what's unclear or missing from the tests.

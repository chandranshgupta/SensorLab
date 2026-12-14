"""Simulator waveform preset generator unit tests.
PROTOCOL.md ke hisaab se sabhi 4 presets ka output schema verify karta hai.
"""
import unittest
from simulator.main import (
    PRESET_GENERATORS,
    generate_drone_flight,
    generate_sine_wave,
    generate_erratic_shake,
    generate_free_fall
)


class TestSimulatorPresets(unittest.TestCase):
    def _assert_valid_frame(self, frame: dict, expected_sensor: str, expected_len: int):
        self.assertEqual(frame.get("source"), "sim")
        self.assertEqual(frame.get("sensor"), expected_sensor)
        values = frame.get("values")
        self.assertIsInstance(values, list)
        self.assertEqual(len(values), expected_len)
        self.assertTrue(all(isinstance(v, (int, float)) for v in values))
        self.assertGreater(frame.get("time"), 0)

    def test_drone_flight_preset(self):
        # Drone flight orientation aur accel check karo
        orient, accel = generate_drone_flight(1.5)
        self._assert_valid_frame(orient, "orientation", 3)
        self._assert_valid_frame(accel, "accel", 3)

    def test_sine_wave_preset(self):
        # Sine wave harmonic frames check karo
        orient, accel = generate_sine_wave(2.0)
        self._assert_valid_frame(orient, "orientation", 3)
        self._assert_valid_frame(accel, "accel", 3)

    def test_erratic_shake_preset(self):
        # Erratic shake high-frequency frames check karo
        orient, accel = generate_erratic_shake(0.8)
        self._assert_valid_frame(orient, "orientation", 3)
        self._assert_valid_frame(accel, "accel", 3)

    def test_free_fall_preset(self):
        # Free fall cycle (drop, impact, settling) check karo
        for t_test in [0.5, 1.5, 2.5]:
            orient, accel = generate_free_fall(t_test)
            self._assert_valid_frame(orient, "orientation", 3)
            self._assert_valid_frame(accel, "accel", 3)

    def test_all_registered_presets(self):
        # Ensure all registered presets produce valid tuples
        self.assertIn("drone_flight", PRESET_GENERATORS)
        self.assertIn("sine_wave", PRESET_GENERATORS)
        self.assertIn("erratic_shake", PRESET_GENERATORS)
        self.assertIn("free_fall", PRESET_GENERATORS)
        for name, fn in PRESET_GENERATORS.items():
            orient, accel = fn(0.0)
            self._assert_valid_frame(orient, "orientation", 3)
            self._assert_valid_frame(accel, "accel", 3)


if __name__ == "__main__":
    unittest.main()


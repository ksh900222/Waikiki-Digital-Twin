import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

from report import report, summarize


class TimingTests(unittest.TestCase):
    def test_summary(self):
        result = summarize([10.0] * 99 + [110.0])
        self.assertEqual(result["average_fps"], 90.91)
        self.assertEqual(result["slowest_1_percent_fps"], 9.09)
        self.assertEqual(result["frames_over_50ms"], 1)
        self.assertEqual(result["p95_ms"], 10)

    def test_completion_and_viewport(self):
        with TemporaryDirectory() as folder:
            path = Path(folder) / "example.csv"
            frames = "metres,frame_ms,width,height\n" + "".join(
                f"{i * 0.0316:.5f},20,1920,1080\n" for i in range(3165)
            )
            path.write_text(frames)
            result = report(path)
            self.assertEqual(len(result["segments"]), 10)
            self.assertEqual(result["overall"]["average_fps"], 50)
            for invalid in (
                frames[:-1300],
                frames.replace("1920", "1536"),
                frames.replace("20,1920", "16,1920"),
            ):
                path.write_text(invalid)
                with self.assertRaises(ValueError):
                    report(path)


if __name__ == "__main__":
    unittest.main()

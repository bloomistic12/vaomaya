"""Convert the two rendered poses to the website's matching frame sequences."""
from pathlib import Path
import subprocess

root = Path(__file__).resolve().parent
output = root.parents[1] / "src" / "assets" / "tara"
output.mkdir(parents=True, exist_ok=True)
for prefix, pose in (("f", "float"), ("p", "point")):
    for index in range(11):
        source = root / "renders" / f"{prefix}{index:02}.png"
        target = output / f"{pose}-{index:02}.webp"
        subprocess.run(["magick", source, "-quality", "90", target], check=True)

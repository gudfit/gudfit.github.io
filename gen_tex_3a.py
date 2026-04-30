"""Compatibility wrapper for the Lesson 3PM MA0 figure generator."""

from pathlib import Path
import runpy


SCRIPT = Path(__file__).resolve().parent / "public/pdfs/MA0/Imgs/gen_lesson3a_figs.py"

runpy.run_path(str(SCRIPT), run_name="__main__")

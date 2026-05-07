"""Generate MA0 Recitation 4 figures: shadow geometry diagram."""

import os
from pathlib import Path

os.environ.setdefault("MPLCONFIGDIR", "/tmp/matplotlib")

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt

OUT_DIR = Path(__file__).resolve().parent

axis_color = "#8a8a8a"
text_color = "#b0b0b0"
curve_color = "#cc3333"
accent_color = "#3a6fa8"
soft_color = "#6f8f61"


def save(fig, name):
    fig.savefig(OUT_DIR / name, dpi=180, bbox_inches="tight", transparent=True, pad_inches=0.18)
    plt.close(fig)
    print(f"Saved {name}")


def fig_lamp_post_shadow():
    """A lamp post on the left, a pedestrian at distance x, and the shadow tip at s."""
    fig, ax = plt.subplots(figsize=(7.0, 3.8))
    ax.set_aspect("equal")
    ax.axis("off")

    # Geometry: lamp at x = 0, height H = 5; pedestrian at x = 4, height h = 1.8;
    # shadow tip at s = (5/3.2) * 4 = 6.25.
    H = 5.0
    h = 1.8
    px = 4.0
    sx = (H / (H - h)) * px

    # Ground.
    ax.plot([-0.4, sx + 1.5], [0, 0], color=axis_color, lw=1.4)

    # Lamp post.
    ax.plot([0, 0], [0, H], color=curve_color, lw=2.6)
    ax.plot(0, H, "o", color=curve_color, markersize=6)
    ax.text(-0.25, H / 2, "$5$ m", color=text_color, fontsize=10,
            fontfamily="serif", ha="right", va="center")
    ax.text(-0.05, H + 0.25, "lamp",
            color=text_color, fontsize=9.5, fontfamily="serif",
            fontstyle="italic", ha="right")

    # Pedestrian.
    ax.plot([px, px], [0, h], color=accent_color, lw=2.6)
    ax.plot(px, h, "o", color=accent_color, markersize=6)
    ax.text(px + 0.12, h / 2, "$1.8$ m", color=text_color, fontsize=10,
            fontfamily="serif", va="center")
    ax.text(px, -0.35, "$x$", color=text_color, fontsize=11,
            fontfamily="serif", fontstyle="italic", ha="center")

    # Light ray from top of lamp through pedestrian's head to shadow tip.
    ax.plot([0, sx], [H, 0], color=soft_color, lw=1.4, linestyle="--")
    ax.plot(sx, 0, "o", color=soft_color, markersize=5)

    # Distance s from foot of lamp to shadow tip — labelled below the ground line.
    ax.annotate("", xy=(sx, -0.7), xytext=(0, -0.7),
                arrowprops=dict(arrowstyle="<->", color=text_color, lw=1.0))
    ax.text(sx / 2, -0.95, "$s$", color=text_color, fontsize=11,
            fontfamily="serif", fontstyle="italic", ha="center", va="top")

    # x-axis label arrow on the right.
    ax.annotate("", xy=(sx + 1.5, 0), xytext=(sx + 1.45, 0),
                arrowprops=dict(arrowstyle="->", color=axis_color, lw=1.2))

    ax.set_xlim(-1.2, sx + 2.0)
    ax.set_ylim(-1.6, H + 1.0)
    save(fig, "ma0-r5-1.png")


def main():
    fig_lamp_post_shadow()


if __name__ == "__main__":
    main()

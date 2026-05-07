"""Generate MA0 Lesson 5 figures for exponential functions."""

import os
from pathlib import Path

os.environ.setdefault("MPLCONFIGDIR", "/tmp/matplotlib")

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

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


def style_axes(ax, xlim, ylim, xticks=None, yticks=None, xlabel="$x$", ylabel="$y$"):
    ax.set_xlim(*xlim)
    ax.set_ylim(*ylim)
    for side in ("top", "right"):
        ax.spines[side].set_visible(False)
    for side in ("left", "bottom"):
        ax.spines[side].set_color(axis_color)
        ax.spines[side].set_position("zero")
        ax.spines[side].set_linewidth(1.2)

    if xticks is None:
        xticks = []
    if yticks is None:
        yticks = []
    ax.set_xticks(xticks)
    ax.set_yticks(yticks)
    ax.tick_params(colors=text_color, labelsize=9)
    for label in ax.get_xticklabels() + ax.get_yticklabels():
        label.set_fontfamily("serif")

    ax.annotate("", xy=(xlim[1], 0), xytext=(xlim[1] - 0.01, 0),
                arrowprops=dict(arrowstyle="->", color=axis_color, lw=1.2))
    ax.annotate("", xy=(0, ylim[1]), xytext=(0, ylim[1] - 0.01),
                arrowprops=dict(arrowstyle="->", color=axis_color, lw=1.2))
    ax.text(xlim[1] + 0.03 * (xlim[1] - xlim[0]), -0.03 * (ylim[1] - ylim[0]), xlabel,
            color=text_color, fontsize=12, fontfamily="serif", fontstyle="italic", va="top")
    ax.text(0.03 * (xlim[1] - xlim[0]), ylim[1] + 0.03 * (ylim[1] - ylim[0]), ylabel,
            color=text_color, fontsize=12, fontfamily="serif", fontstyle="italic", va="bottom")


def mark_point(ax, x, y, label=None, dx=0.0, dy=0.0, size=6, color=None):
    if color is None:
        color = accent_color
    ax.plot(x, y, "o", color=color, markersize=size, zorder=5)
    if label:
        ax.text(x + dx, y + dy, label, color=text_color, fontsize=9,
                fontfamily="serif", fontstyle="italic")


def fig_three_panel_motivation():
    """Three small panels: 15% investment, bacteria growth, U-235 decay."""
    fig, axes = plt.subplots(1, 3, figsize=(11.0, 3.4))

    # --- Panel 1: 15% investment over 20 years ---
    ax = axes[0]
    t = np.linspace(0, 20, 400)
    B = 1000 * (1.15) ** t
    ax.plot(t, B, color=curve_color, lw=2.2)
    ax.set_title(r"Investment at $15\%$ per year",
                 color=text_color, fontsize=10, fontfamily="serif")
    ax.set_xlim(0, 20)
    ax.set_ylim(0, 18000)
    for side in ("top", "right"):
        ax.spines[side].set_visible(False)
    for side in ("left", "bottom"):
        ax.spines[side].set_color(axis_color)
        ax.spines[side].set_linewidth(1.0)
    ax.set_xticks([0, 10, 20])
    ax.set_yticks([1000, 16000])
    ax.set_yticklabels([r"£1000", r"£16k"])
    ax.tick_params(colors=text_color, labelsize=8)
    for lab in ax.get_xticklabels() + ax.get_yticklabels():
        lab.set_fontfamily("serif")
    ax.text(20.6, -1500, "$t$", color=text_color, fontsize=10,
            fontfamily="serif", fontstyle="italic")

    # --- Panel 2: bacteria culture, doubling each unit ---
    ax = axes[1]
    t = np.linspace(0, 6, 400)
    N = 100 * 2 ** t
    ax.plot(t, N, color=curve_color, lw=2.2)
    ax.set_title("Bacteria culture (doubling)",
                 color=text_color, fontsize=10, fontfamily="serif")
    ax.set_xlim(0, 6)
    ax.set_ylim(0, 7200)
    for side in ("top", "right"):
        ax.spines[side].set_visible(False)
    for side in ("left", "bottom"):
        ax.spines[side].set_color(axis_color)
        ax.spines[side].set_linewidth(1.0)
    ax.set_xticks([0, 3, 6])
    ax.set_yticks([100, 6400])
    ax.set_yticklabels(["100", "6400"])
    ax.tick_params(colors=text_color, labelsize=8)
    for lab in ax.get_xticklabels() + ax.get_yticklabels():
        lab.set_fontfamily("serif")
    ax.text(6.2, -600, "$t$", color=text_color, fontsize=10,
            fontfamily="serif", fontstyle="italic")

    # --- Panel 3: U-235 decay ---
    ax = axes[2]
    t = np.linspace(0, 20, 400)
    M = 100 * (0.5) ** (t / 7.0)  # half-life around 7 (illustrative)
    ax.plot(t, M, color=curve_color, lw=2.2)
    ax.set_title(r"$^{235}\mathrm{U}$ decay",
                 color=text_color, fontsize=10, fontfamily="serif")
    ax.set_xlim(0, 20)
    ax.set_ylim(0, 110)
    for side in ("top", "right"):
        ax.spines[side].set_visible(False)
    for side in ("left", "bottom"):
        ax.spines[side].set_color(axis_color)
        ax.spines[side].set_linewidth(1.0)
    ax.set_xticks([0, 7, 14])
    ax.set_yticks([50, 100])
    ax.set_yticklabels(["50%", "100%"])
    ax.tick_params(colors=text_color, labelsize=8)
    for lab in ax.get_xticklabels() + ax.get_yticklabels():
        lab.set_fontfamily("serif")
    ax.text(20.5, -10, "$t$", color=text_color, fontsize=10,
            fontfamily="serif", fontstyle="italic")
    ax.axhline(50, color=soft_color, lw=0.9, linestyle=":")

    fig.tight_layout(w_pad=2.2)
    save(fig, "ma0-5-1.png")


def fig_y_eq_2x_with_points():
    """Graph of y = 2^x with seven sample points marked."""
    fig, ax = plt.subplots(figsize=(6.4, 4.8))
    xs = np.linspace(-3.4, 3.4, 600)
    ys = 2 ** xs
    ax.plot(xs, ys, color=curve_color, lw=2.4)

    sample = [-3, -2, -1, 0, 1, 2, 3]
    labels = [r"$\!\!\!\frac{1}{8}$", r"$\!\!\frac{1}{4}$", r"$\!\!\frac{1}{2}$",
              "$1$", "$2$", "$4$", "$8$"]
    for x, lab in zip(sample, labels):
        y = 2 ** x
        mark_point(ax, x, y, size=5)
        ax.text(x + 0.18, y + 0.2, lab, color=text_color, fontsize=9,
                fontfamily="serif")

    style_axes(ax, (-3.6, 3.8), (-1.0, 9.5),
               xticks=[-3, -2, -1, 1, 2, 3], yticks=[1, 4, 8],
               xlabel="$x$", ylabel="$y$")
    ax.text(2.4, 7.2, r"$y = 2^{x}$", color=curve_color,
            fontsize=12, fontfamily="serif")
    save(fig, "ma0-5-2.png")


def fig_five_curves():
    """Comparison of y = 5^x, 3^x, 2^x, 1.1^x, 0.5^x on the same axes."""
    fig, ax = plt.subplots(figsize=(6.6, 4.8))
    xs = np.linspace(-2.0, 2.0, 600)
    bases = [(5, "$5^{x}$", curve_color, 2.4),
             (3, "$3^{x}$", "#9a3030", 2.0),
             (2, "$2^{x}$", "#cc7733", 2.0),
             (1.1, "$(1.1)^{x}$", "#888888", 1.6),
             (0.5, "$(0.5)^{x}$", accent_color, 2.0)]
    for b, lab, color, lw in bases:
        ax.plot(xs, b ** xs, color=color, lw=lw, label=lab)

    # Annotations near the right edge of each curve.
    placements = [(1.85, 5 ** 1.85, "$5^{x}$", curve_color),
                  (1.85, 3 ** 1.85, "$3^{x}$", "#9a3030"),
                  (1.85, 2 ** 1.85, "$2^{x}$", "#cc7733"),
                  (1.85, 1.1 ** 1.85, "$(1.1)^{x}$", "#888888"),
                  (1.85, 0.5 ** 1.85, "$(0.5)^{x}$", accent_color)]
    for x, y, lab, color in placements:
        ax.text(x + 0.07, y, lab, color=color, fontsize=9.5, fontfamily="serif",
                va="center")

    mark_point(ax, 0, 1, label="$(0,\\,1)$", dx=0.1, dy=0.4, size=5)

    style_axes(ax, (-2.2, 2.6), (-1.0, 18.5),
               xticks=[-2, -1, 1, 2], yticks=[1, 5, 10, 15],
               xlabel="$x$", ylabel="$y$")
    save(fig, "ma0-5-3.png")


def fig_tangent_slopes():
    """Three tangent lines on y = 2^x at x = -1, 0, 1, showing slope ratios m/2, m, 2m."""
    fig, ax = plt.subplots(figsize=(6.6, 4.8))
    xs = np.linspace(-2.0, 2.4, 600)
    ax.plot(xs, 2 ** xs, color=curve_color, lw=2.4)

    # The slope of 2^x at any point is m * 2^x where m is the slope at 0.
    # We use a placeholder symbolic m by drawing the tangents with slope
    # m * 2^x using m = ln(2) so the figure is geometrically faithful.
    m = np.log(2.0)  # exact slope of 2^x at x = 0 — used here only for drawing

    def tangent(x0):
        y0 = 2 ** x0
        slope = m * y0
        xv = np.linspace(x0 - 0.7, x0 + 0.7, 50)
        return xv, y0 + slope * (xv - x0), slope, y0

    for x0, color, label in [(-1, soft_color, r"slope $m/2$"),
                             (0, accent_color, r"slope $m$"),
                             (1, "#cc7733", r"slope $2m$")]:
        xv, yv, _, y0 = tangent(x0)
        ax.plot(xv, yv, color=color, lw=2.0)
        mark_point(ax, x0, y0, size=5, color=color)
        # Place label below or above depending on x0
        if x0 < 0:
            ax.text(x0 - 0.85, y0 - 0.55, label, color=color, fontsize=9.5,
                    fontfamily="serif", fontstyle="italic")
        elif x0 == 0:
            ax.text(x0 + 0.55, y0 - 0.7, label, color=color, fontsize=9.5,
                    fontfamily="serif", fontstyle="italic")
        else:
            ax.text(x0 + 0.4, y0 + 0.6, label, color=color, fontsize=9.5,
                    fontfamily="serif", fontstyle="italic")

    ax.text(2.0, 4.4, r"$y = 2^{x}$", color=curve_color,
            fontsize=12, fontfamily="serif")

    style_axes(ax, (-2.4, 2.8), (-0.8, 6.5),
               xticks=[-1, 1], yticks=[1, 2],
               xlabel="$x$", ylabel="$y$")
    ax.set_xticklabels([r"$-1$", r"$1$"])
    save(fig, "ma0-5-4.png")


def main():
    fig_three_panel_motivation()
    fig_y_eq_2x_with_points()
    fig_five_curves()
    fig_tangent_slopes()


if __name__ == "__main__":
    main()

"""Generate Lesson 3PM figures in the same style as the MA0 figure set."""

import os
from pathlib import Path

os.environ.setdefault("MPLCONFIGDIR", "/tmp/matplotlib")

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np


OUT_DIR = Path(__file__).resolve().parent

bar_color = "#8a8a8a"
text_color = "#b0b0b0"
pt_color = "#cc3333"
alt_color = "#3a6fa8"


def style_axes(ax, xlim, ylim, xticks=None, yticks=None):
    ax.set_xlim(*xlim)
    ax.set_ylim(*ylim)
    for side in ("top", "right"):
        ax.spines[side].set_visible(False)
    for side in ("left", "bottom"):
        ax.spines[side].set_color(bar_color)
        ax.spines[side].set_position("zero")
        ax.spines[side].set_linewidth(1.2)

    if xticks is None:
        xticks = [
            t
            for t in range(int(np.ceil(xlim[0])), int(np.floor(xlim[1])) + 1)
            if t != 0
        ]
    if yticks is None:
        yticks = [
            t
            for t in range(int(np.ceil(ylim[0])), int(np.floor(ylim[1])) + 1)
            if t != 0
        ]

    ax.set_xticks(xticks)
    ax.set_yticks(yticks)
    ax.tick_params(colors=text_color, labelsize=9)
    for lab in ax.get_xticklabels() + ax.get_yticklabels():
        lab.set_fontfamily("serif")

    ax.annotate(
        "",
        xy=(xlim[1], 0),
        xytext=(xlim[1] - 0.01, 0),
        arrowprops=dict(arrowstyle="->", color=bar_color, lw=1.2),
    )
    ax.annotate(
        "",
        xy=(0, ylim[1]),
        xytext=(0, ylim[1] - 0.01),
        arrowprops=dict(arrowstyle="->", color=bar_color, lw=1.2),
    )
    ax.text(
        xlim[1] + 0.08,
        -0.05,
        "$x$",
        color=text_color,
        fontsize=12,
        fontfamily="serif",
        fontstyle="italic",
        va="top",
    )
    ax.text(
        0.08,
        ylim[1] + 0.05,
        "$y$",
        color=text_color,
        fontsize=12,
        fontfamily="serif",
        fontstyle="italic",
        va="bottom",
    )


def save(fig, name):
    fig.savefig(
        OUT_DIR / name,
        dpi=180,
        bbox_inches="tight",
        transparent=True,
        pad_inches=0.18,
    )
    plt.close(fig)
    print(f"Saved {name}")


def draw_point(ax, x, y, size=7):
    ax.plot(x, y, "o", color=alt_color, markersize=size, zorder=5)


def fig_quadratic_intercepts():
    f = lambda x: 0.5 * x**2 - 4 * x + 7
    x1 = 4 - np.sqrt(2)
    x2 = 4 + np.sqrt(2)

    fig, ax = plt.subplots(figsize=(6.5, 4.8))
    xs = np.linspace(0, 8, 500)
    ax.plot(xs, f(xs), color=pt_color, lw=2.4)

    for x, y in [(0, 7), (x1, 0), (4, -1), (x2, 0)]:
        draw_point(ax, x, y)

    ax.plot([4, 4], [0, -1], color=bar_color, lw=1.1, linestyle=":")
    ax.plot([0, 4], [-1, -1], color=bar_color, lw=1.1, linestyle=":")
    ax.text(
        4.15,
        -1.45,
        "relative min",
        color=text_color,
        fontsize=12,
        fontfamily="serif",
        fontstyle="italic",
    )
    ax.text(
        0.25,
        7.25,
        "$(0,7)$",
        color=alt_color,
        fontsize=11,
        fontfamily="serif",
    )

    style_axes(ax, (-0.5, 8.3), (-2.0, 8.2), xticks=[x1, 4, x2], yticks=[-1, 7])
    ax.set_xticklabels([r"$4-\sqrt{2}$", r"$4$", r"$4+\sqrt{2}$"])
    ax.set_yticklabels([r"$-1$", r"$7$"])
    save(fig, "ma0-3a-1.png")


def fig_increasing_cubic():
    f = lambda x: x**3 / 6 - 1.5 * x**2 + 5 * x + 1
    tangent = lambda x: 7 + 0.5 * (x - 3)

    fig, ax = plt.subplots(figsize=(6.5, 4.8))
    xs = np.linspace(-0.6, 6.1, 500)
    ax.plot(xs, f(xs), color=pt_color, lw=2.4)

    tx = np.linspace(0.9, 5.1, 80)
    ax.plot(tx, tangent(tx), color=bar_color, lw=1.3, linestyle="--")

    draw_point(ax, 0, 1)
    draw_point(ax, 3, 7)
    ax.plot([3, 3], [0, 7], color=bar_color, lw=1.1, linestyle=":")
    ax.plot([0, 3], [7, 7], color=bar_color, lw=1.1, linestyle=":")

    ax.text(
        2.05,
        8.1,
        "inflection",
        color=text_color,
        fontsize=12,
        fontfamily="serif",
        fontstyle="italic",
    )
    ax.text(
        4.25,
        9.0,
        "tangent slope $1/2$",
        color=text_color,
        fontsize=11,
        fontfamily="serif",
        fontstyle="italic",
    )
    ax.text(
        0.25,
        1.25,
        "$(0,1)$",
        color=alt_color,
        fontsize=11,
        fontfamily="serif",
    )

    style_axes(ax, (-1.0, 6.5), (-1.0, 14.5), xticks=[3], yticks=[1, 7])
    ax.set_xticklabels([r"$3$"])
    ax.set_yticklabels([r"$1$", r"$7$"])
    save(fig, "ma0-3a-2.png")


def fig_flat_quartic():
    f = lambda x: (x - 2) ** 4 - 1

    fig, ax = plt.subplots(figsize=(6.5, 4.8))
    xs = np.linspace(-0.05, 4.05, 500)
    ax.plot(xs, f(xs), color=pt_color, lw=2.4)

    for x, y in [(0, 15), (1, 0), (2, -1), (3, 0)]:
        draw_point(ax, x, y)

    ax.plot([2, 2], [0, -1], color=bar_color, lw=1.1, linestyle=":")
    ax.plot([0, 2], [-1, -1], color=bar_color, lw=1.1, linestyle=":")
    ax.plot([1.25, 2.75], [-1, -1], color=bar_color, lw=1.1, linestyle="--")
    ax.text(
        2.16,
        -1.65,
        "relative min",
        color=text_color,
        fontsize=12,
        fontfamily="serif",
        fontstyle="italic",
    )
    ax.text(
        0.18,
        15.25,
        "$(0,15)$",
        color=alt_color,
        fontsize=11,
        fontfamily="serif",
    )

    style_axes(ax, (-0.5, 4.6), (-2.0, 16.7), xticks=[1, 2, 3], yticks=[-1, 15])
    ax.set_xticklabels([r"$1$", r"$2$", r"$3$"])
    ax.set_yticklabels([r"$-1$", r"$15$"])
    save(fig, "ma0-3a-3.png")


def main():
    fig_quadratic_intercepts()
    fig_increasing_cubic()
    fig_flat_quartic()


if __name__ == "__main__":
    main()

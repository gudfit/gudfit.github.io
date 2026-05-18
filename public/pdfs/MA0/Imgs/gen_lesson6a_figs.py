"""Generate MA0 Lesson 6PM figures for Newton's method."""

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
    fig.savefig(OUT_DIR / name, dpi=180, bbox_inches="tight",
                transparent=True, pad_inches=0.18)
    plt.close(fig)
    print(f"Saved {name}")


def style_axes(ax, xlim, ylim, xticks=None, yticks=None,
               xlabel="$x$", ylabel="$y$"):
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
    ax.text(xlim[1] + 0.03 * (xlim[1] - xlim[0]), -0.03 * (ylim[1] - ylim[0]),
            xlabel, color=text_color, fontsize=12, fontfamily="serif",
            fontstyle="italic", va="top")
    ax.text(0.03 * (xlim[1] - xlim[0]), ylim[1] + 0.03 * (ylim[1] - ylim[0]),
            ylabel, color=text_color, fontsize=12, fontfamily="serif",
            fontstyle="italic", va="bottom")


def mark_point(ax, x, y, label=None, dx=0.0, dy=0.0, size=6, color=None):
    if color is None:
        color = accent_color
    ax.plot(x, y, "o", color=color, markersize=size, zorder=5)
    if label:
        ax.text(x + dx, y + dy, label, color=text_color, fontsize=9,
                fontfamily="serif", fontstyle="italic")


def fig_xex_tangent_step():
    """y = x e^x - 1 with tangent at x0 = 1 crossing the x-axis at x1."""
    fig, ax = plt.subplots(figsize=(6.8, 4.8))

    def f(x):
        return x * np.exp(x) - 1.0

    def fp(x):
        return (x + 1.0) * np.exp(x)

    xs = np.linspace(-2.4, 1.4, 600)
    ax.plot(xs, f(xs), color=curve_color, lw=2.4)

    # Tangent at x0 = 1
    x0 = 1.0
    y0 = f(x0)
    slope = fp(x0)
    x1 = x0 - y0 / slope  # ≈ 0.6839
    # Plot tangent over range from x1 - 0.1 to x0 + 0.25
    tan_xs = np.linspace(x1 - 0.25, x0 + 0.4, 60)
    tan_ys = y0 + slope * (tan_xs - x0)
    ax.plot(tan_xs, tan_ys, color=accent_color, lw=1.8, linestyle="--")

    # Mark points
    mark_point(ax, x0, y0, size=6, color=accent_color)
    ax.text(x0 + 0.06, y0 + 0.12, r"$(x_{0},\,f(x_{0}))$",
            color=accent_color, fontsize=10, fontfamily="serif")
    mark_point(ax, x1, 0.0, size=6, color=soft_color)
    ax.text(x1 - 0.18, -0.32, r"$x_{1}$",
            color=soft_color, fontsize=11, fontfamily="serif",
            fontstyle="italic")
    mark_point(ax, x0, 0.0, size=4, color=accent_color)
    ax.text(x0 - 0.08, -0.32, r"$x_{0}$",
            color=accent_color, fontsize=11, fontfamily="serif",
            fontstyle="italic")

    # True root (~0.5671) for orientation
    true_root = 0.5671432904
    mark_point(ax, true_root, 0.0, size=4, color=curve_color)
    ax.text(true_root - 0.45, 0.32, r"true root",
            color=curve_color, fontsize=9, fontfamily="serif",
            fontstyle="italic")

    ax.text(1.0, 1.55, r"$y = x e^{x} - 1$", color=curve_color,
            fontsize=12, fontfamily="serif")

    style_axes(ax, (-2.6, 1.7), (-2.0, 2.8),
               xticks=[-2, -1, 1], yticks=[-1, 1, 2],
               xlabel="$x$", ylabel="$y$")
    save(fig, "ma0-6a-1.png")


def fig_quartic_root():
    """f(x) = x^4 + 2x^3 - x^2 - 1 with the positive root near 0.8445."""
    fig, ax = plt.subplots(figsize=(6.6, 4.6))

    def f(x):
        return x ** 4 + 2 * x ** 3 - x ** 2 - 1.0

    xs = np.linspace(-2.6, 1.4, 600)
    ax.plot(xs, f(xs), color=curve_color, lw=2.4)

    # Root near 0.8445
    root_pos = 0.84452
    mark_point(ax, root_pos, 0.0, size=6, color=accent_color)
    ax.text(root_pos + 0.06, 0.28,
            r"$x \approx 0.8445$",
            color=accent_color, fontsize=10, fontfamily="serif")

    # Mark x0 = 2 (off the right; show the iterate scheme starts far away)
    ax.text(0.85, -1.85, r"start at $x_{0} = 2$ (off-frame)",
            color=text_color, fontsize=9, fontfamily="serif",
            fontstyle="italic")

    ax.text(-2.4, 2.6, r"$y = x^{4} + 2 x^{3} - x^{2} - 1$",
            color=curve_color, fontsize=11, fontfamily="serif")

    style_axes(ax, (-2.8, 1.7), (-2.4, 3.4),
               xticks=[-2, -1, 1], yticks=[-2, -1, 1, 2, 3],
               xlabel="$x$", ylabel="$y$")
    save(fig, "ma0-6a-2.png")


def fig_divergent_start():
    """y = x e^x - 1 zoomed out, showing that x0 = -2 sends Newton's iteration far left."""
    fig, ax = plt.subplots(figsize=(7.2, 4.6))

    def f(x):
        return x * np.exp(x) - 1.0

    def fp(x):
        return (x + 1.0) * np.exp(x)

    xs = np.linspace(-12.0, 1.5, 700)
    ax.plot(xs, f(xs), color=curve_color, lw=2.4)

    # Horizontal asymptote y = -1
    ax.axhline(-1.0, color=soft_color, lw=1.2, linestyle=":")
    ax.text(-11.5, -0.85, r"$y = -1$  (asymptote)", color=soft_color,
            fontsize=9.5, fontfamily="serif", fontstyle="italic")

    x0 = -2.0
    y0 = f(x0)
    slope = fp(x0)
    x1 = x0 - y0 / slope  # ≈ -11.39

    # Tangent line extending from x0 to past x1
    tan_xs = np.linspace(x1 - 0.5, x0 + 1.5, 60)
    tan_ys = y0 + slope * (tan_xs - x0)
    ax.plot(tan_xs, tan_ys, color=accent_color, lw=1.6, linestyle="--")

    mark_point(ax, x0, y0, size=6, color=accent_color)
    ax.text(x0 + 0.2, y0 + 0.18, r"$(x_{0},\,f(x_{0}))$",
            color=accent_color, fontsize=10, fontfamily="serif")
    mark_point(ax, x1, 0.0, size=6, color=accent_color)
    ax.text(x1 - 0.8, 0.18, r"$x_{1} \approx -11.39$",
            color=accent_color, fontsize=10, fontfamily="serif")

    ax.text(-1.5, 1.5, r"$y = x e^{x} - 1$", color=curve_color,
            fontsize=11, fontfamily="serif")

    style_axes(ax, (-12.5, 2.0), (-2.0, 2.6),
               xticks=[-12, -8, -4, 1], yticks=[-1, 1, 2],
               xlabel="$x$", ylabel="$y$")
    save(fig, "ma0-6a-3.png")


def fig_chaotic_iterates():
    """Iterates of Newton's method on f(x) = x^2 + 1 starting from x0 = 2,
    plotted as (n, x_n) scatter showing chaotic oscillation."""
    fig, ax = plt.subplots(figsize=(6.8, 4.6))

    def step(x):
        return x - (x ** 2 + 1.0) / (2.0 * x)

    xs = [2.0]
    for _ in range(11):
        xs.append(step(xs[-1]))

    ns = np.arange(len(xs))
    arr = np.array(xs)
    ax.plot(ns, arr, "-o", color=curve_color, lw=1.4, markersize=6)

    # Mark a few values
    for n in (0, 1, 2, 3, 4, 5, 6, 7):
        ax.text(ns[n] + 0.12, arr[n] + 0.18,
                f"${arr[n]:.2f}$",
                color=text_color, fontsize=8.5, fontfamily="serif")

    ax.axhline(0.0, color=axis_color, lw=0.8)
    ax.text(7.8, 2.8, r"$f(x) = x^{2} + 1$",
            color=curve_color, fontsize=11, fontfamily="serif")
    ax.text(7.8, 2.2, r"no real root", color=text_color,
            fontsize=9.5, fontfamily="serif", fontstyle="italic")

    style_axes(ax, (-0.5, 12.0), (-4.5, 3.8),
               xticks=[0, 2, 4, 6, 8, 10],
               yticks=[-3, -1, 1, 3],
               xlabel="$n$", ylabel="$x_{n}$")
    save(fig, "ma0-6a-4.png")


def main():
    fig_xex_tangent_step()
    fig_quartic_root()
    fig_divergent_start()
    fig_chaotic_iterates()


if __name__ == "__main__":
    main()

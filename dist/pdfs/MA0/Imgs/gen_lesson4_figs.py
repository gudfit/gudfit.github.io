"""Generate Lesson 4AM figures: asymptotes and optimization."""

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


def style_axes(ax, xlim, ylim, xticks=None, yticks=None, xlabel="$x$", ylabel="$y$"):
    ax.set_xlim(*xlim)
    ax.set_ylim(*ylim)
    for side in ("top", "right"):
        ax.spines[side].set_visible(False)
    for side in ("left", "bottom"):
        ax.spines[side].set_color(bar_color)
        ax.spines[side].set_position("zero")
        ax.spines[side].set_linewidth(1.2)

    if xticks is None:
        xticks = [t for t in range(int(np.ceil(xlim[0])), int(np.floor(xlim[1])) + 1) if t != 0]
    if yticks is None:
        yticks = [t for t in range(int(np.ceil(ylim[0])), int(np.floor(ylim[1])) + 1) if t != 0]

    ax.set_xticks(xticks)
    ax.set_yticks(yticks)
    ax.tick_params(colors=text_color, labelsize=9)
    for lab in ax.get_xticklabels() + ax.get_yticklabels():
        lab.set_fontfamily("serif")

    ax.annotate("", xy=(xlim[1], 0), xytext=(xlim[1] - 0.01, 0),
                arrowprops=dict(arrowstyle="->", color=bar_color, lw=1.2))
    ax.annotate("", xy=(0, ylim[1]), xytext=(0, ylim[1] - 0.01),
                arrowprops=dict(arrowstyle="->", color=bar_color, lw=1.2))
    ax.text(xlim[1] + 0.08, -0.05, xlabel, color=text_color, fontsize=12,
            fontfamily="serif", fontstyle="italic", va="top")
    ax.text(0.08, ylim[1] + 0.05, ylabel, color=text_color, fontsize=12,
            fontfamily="serif", fontstyle="italic", va="bottom")


def save(fig, name):
    fig.savefig(OUT_DIR / name, dpi=180, bbox_inches="tight",
                transparent=True, pad_inches=0.18)
    plt.close(fig)
    print(f"Saved {name}")


def draw_point(ax, x, y, size=7):
    ax.plot(x, y, "o", color=alt_color, markersize=size, zorder=5)


def fig_asymptote_curve():
    """f(x) = x + 1/x for x > 0, showing vertical and oblique asymptotes."""
    f = lambda x: x + 1 / x

    fig, ax = plt.subplots(figsize=(6.5, 5.0))
    xs = np.linspace(0.14, 6.7, 900)
    ax.plot(xs, f(xs), color=pt_color, lw=2.4)

    # Oblique asymptote y = x
    xa = np.linspace(0.4, 6.7, 100)
    ax.plot(xa, xa, color=bar_color, lw=1.4, linestyle="--")
    ax.text(5.8, 5.15, "$y = x$", color=text_color, fontsize=11,
            fontfamily="serif", fontstyle="italic")

    # Vertical asymptote annotation
    ax.annotate("", xy=(0.18, 7.0), xytext=(1.1, 7.0),
                arrowprops=dict(arrowstyle="->", color=text_color, lw=1.0))
    ax.text(1.15, 7.0, "vertical asymptote", color=text_color, fontsize=9,
            fontfamily="serif", fontstyle="italic", va="center")

    # Minimum at (1, 2)
    draw_point(ax, 1, 2)
    ax.plot([1, 1], [0, 2], color=bar_color, lw=1.1, linestyle=":")
    ax.plot([0, 1], [2, 2], color=bar_color, lw=1.1, linestyle=":")
    ax.text(1.15, 1.6, "relative min $(1,\\ 2)$", color=text_color, fontsize=9,
            fontfamily="serif", fontstyle="italic")

    style_axes(ax, (-0.4, 7.3), (-0.5, 9.0),
               xticks=[1, 2, 3, 4, 5, 6], yticks=[2, 4, 6, 8])
    save(fig, "ma0-4-1.png")


def fig_cubic_extrema():
    """f(x) = 2x^3 - 15x^2 + 24x + 19, x >= 0."""
    f = lambda x: 2 * x**3 - 15 * x**2 + 24 * x + 19

    fig, ax = plt.subplots(figsize=(6.5, 5.0))
    xs = np.linspace(0, 5.3, 600)
    ax.plot(xs, f(xs), color=pt_color, lw=2.4)

    # Local max at (1, 30), local min at (4, 3)
    draw_point(ax, 1, 30)
    ax.plot([1, 1], [0, 30], color=bar_color, lw=1.1, linestyle=":")
    ax.plot([0, 1], [30, 30], color=bar_color, lw=1.1, linestyle=":")
    ax.text(1.15, 28.5, "local max $(1,\\ 30)$", color=text_color, fontsize=9,
            fontfamily="serif", fontstyle="italic")

    draw_point(ax, 4, 3)
    ax.plot([4, 4], [0, 3], color=bar_color, lw=1.1, linestyle=":")
    ax.plot([0, 4], [3, 3], color=bar_color, lw=1.1, linestyle=":")
    ax.text(4.15, 1.5, "local min $(4,\\ 3)$", color=text_color, fontsize=9,
            fontfamily="serif", fontstyle="italic")

    style_axes(ax, (-0.3, 5.9), (-2, 35),
               xticks=[1, 2, 3, 4, 5], yticks=[3, 10, 19, 30])
    ax.set_yticklabels(["$3$", "$10$", "$19$", "$30$"])
    save(fig, "ma0-4-2.png")


def fig_ball_height():
    """h(t) = 4 + 48t - 16t^2. Peak at (3/2, 40)."""
    h = lambda t: 4 + 48 * t - 16 * t**2

    # t-intercepts: 16t^2 - 48t - 4 = 0 => t = (48 + sqrt(2304+256))/32
    t_right = (48 + np.sqrt(2560)) / 32  # ~3.08

    fig, ax = plt.subplots(figsize=(6.5, 5.0))
    ts = np.linspace(0, t_right, 600)
    ax.plot(ts, h(ts), color=pt_color, lw=2.4)

    # Max at (1.5, 40)
    draw_point(ax, 1.5, 40)
    ax.plot([1.5, 1.5], [0, 40], color=bar_color, lw=1.1, linestyle=":")
    ax.plot([0, 1.5], [40, 40], color=bar_color, lw=1.1, linestyle=":")
    ax.text(1.65, 38, r"$(3/2,\ 40)$", color=text_color, fontsize=10,
            fontfamily="serif")

    # y-intercept at (0, 4)
    draw_point(ax, 0, 4)
    ax.text(0.1, 5.5, "$(0,\\ 4)$", color=alt_color, fontsize=10, fontfamily="serif")

    style_axes(ax, (-0.2, 3.4), (-3, 46),
               xticks=[1, 2, 3], yticks=[4, 10, 20, 30, 40],
               xlabel="$t$", ylabel="$h$")
    ax.set_yticklabels(["$4$", "$10$", "$20$", "$30$", "$40$"])
    save(fig, "ma0-4-3.png")


def fig_garden_diagram():
    """Geometric diagram of the rectangular garden along one side of the house."""
    fig, ax = plt.subplots(figsize=(6.0, 3.8))
    ax.set_aspect("equal")
    ax.axis("off")

    rx, ry, rw, rh = 1.0, 0.6, 4.2, 2.0

    # House wall (top side, in alt_color)
    ax.plot([rx - 0.35, rx + rw + 0.35], [ry + rh, ry + rh],
            color=alt_color, lw=4.0, solid_capstyle="round")
    # Three fenced sides (red)
    for seg in [
        ([rx, rx + rw], [ry, ry]),           # bottom
        ([rx, rx], [ry, ry + rh]),            # left
        ([rx + rw, rx + rw], [ry, ry + rh]), # right
    ]:
        ax.plot(seg[0], seg[1], color=pt_color, lw=2.6)

    # Labels
    ax.text(rx + rw / 2, ry - 0.28, "$w$", ha="center", va="top",
            color=bar_color, fontsize=18, fontfamily="serif")
    ax.text(rx - 0.28, ry + rh / 2, "$x$", ha="right", va="center",
            color=bar_color, fontsize=18, fontfamily="serif")
    ax.text(rx + rw + 0.28, ry + rh / 2, "$x$", ha="left", va="center",
            color=bar_color, fontsize=18, fontfamily="serif")
    ax.text(rx + rw / 2, ry + rh + 0.28, "house", ha="center", va="bottom",
            color=alt_color, fontsize=12, fontfamily="serif", fontstyle="italic")
    ax.text(rx + rw / 2, ry + rh / 2, "garden", ha="center", va="center",
            color=text_color, fontsize=12, fontfamily="serif", fontstyle="italic")

    ax.set_xlim(0, 6.5)
    ax.set_ylim(0, 4.0)
    save(fig, "ma0-4-4.png")


def fig_area_parabola():
    """A(x) = 40x - 2x^2 for x in [0, 20]. Max at (10, 200)."""
    A = lambda x: 40 * x - 2 * x**2

    fig, ax = plt.subplots(figsize=(6.5, 5.0))
    xs = np.linspace(0, 20, 600)
    ax.plot(xs, A(xs), color=pt_color, lw=2.4)

    draw_point(ax, 10, 200)
    ax.plot([10, 10], [0, 200], color=bar_color, lw=1.1, linestyle=":")
    ax.plot([0, 10], [200, 200], color=bar_color, lw=1.1, linestyle=":")
    ax.text(10.4, 190, "$(10,\\ 200)$", color=text_color, fontsize=10,
            fontfamily="serif", fontstyle="italic")

    style_axes(ax, (-0.8, 22), (-10, 220),
               xticks=[5, 10, 15, 20], yticks=[50, 100, 150, 200])
    save(fig, "ma0-4-5.png")


def fig_cost_curve():
    """C(x) = 42x + 16800/x for x > 0. Min at (20, 1680)."""
    C = lambda x: 42 * x + 16800 / x

    fig, ax = plt.subplots(figsize=(6.5, 5.0))
    xs = np.linspace(3.5, 54, 800)
    ax.plot(xs, C(xs), color=pt_color, lw=2.4)

    draw_point(ax, 20, 1680)
    ax.plot([20, 20], [0, 1680], color=bar_color, lw=1.1, linestyle=":")
    ax.plot([0, 20], [1680, 1680], color=bar_color, lw=1.1, linestyle=":")
    ax.text(21, 1600, "$(20,\\ 1680)$", color=text_color, fontsize=9,
            fontfamily="serif", fontstyle="italic")

    style_axes(ax, (-2, 57), (-80, 3900),
               xticks=[10, 20, 30, 40, 50], yticks=[1000, 1680, 2000, 3000])
    ax.set_yticklabels(["$1000$", "$1680$", "$2000$", "$3000$"])
    save(fig, "ma0-4-6.png")


def fig_volume_curve():
    """V(r) = 84*pi*r^2 - 2*pi^2*r^3. Max at r = 28/pi."""
    V = lambda r: 84 * np.pi * r**2 - 2 * np.pi**2 * r**3
    r_dom = 42 / np.pi   # upper endpoint of domain (~13.37)
    r_opt = 28 / np.pi   # maximiser (~8.91)
    V_opt = V(r_opt)     # ~6985

    fig, ax = plt.subplots(figsize=(6.5, 5.0))
    rs = np.linspace(0, r_dom, 700)
    ax.plot(rs, V(rs), color=pt_color, lw=2.4)

    draw_point(ax, r_opt, V_opt)
    ax.plot([r_opt, r_opt], [0, V_opt], color=bar_color, lw=1.1, linestyle=":")
    ax.plot([0, r_opt], [V_opt, V_opt], color=bar_color, lw=1.1, linestyle=":")
    ax.text(r_opt + 0.3, V_opt - 600,
            r"$r = \frac{28}{\pi}$", color=text_color, fontsize=10, fontfamily="serif")

    style_axes(ax, (-0.5, 14.5), (-200, 8200),
               xticks=[r_opt, r_dom], yticks=[2000, 4000, 6000],
               xlabel="$r$", ylabel="$V$")
    ax.set_xticklabels([r"$\dfrac{28}{\pi}$", r"$\dfrac{42}{\pi}$"])
    ax.set_yticklabels(["$2000$", "$4000$", "$6000$"])
    save(fig, "ma0-4-7.png")


def main():
    fig_asymptote_curve()
    fig_cubic_extrema()
    fig_ball_height()
    fig_garden_diagram()
    fig_area_parabola()
    fig_cost_curve()
    fig_volume_curve()


if __name__ == "__main__":
    main()

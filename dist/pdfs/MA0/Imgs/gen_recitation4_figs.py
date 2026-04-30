"""Generate MA0A Recitation 3 figures for optimization applications."""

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


def mark_point(ax, x, y, label=None, dx=0.0, dy=0.0):
    ax.plot(x, y, "o", color=accent_color, markersize=6, zorder=5)
    if label:
        ax.text(x + dx, y + dy, label, color=text_color, fontsize=9,
                fontfamily="serif", fontstyle="italic")


def fig_inventory_sawtooth():
    fig, axes = plt.subplots(1, 3, figsize=(10.5, 3.1), sharey=True)
    data = [
        ("(a) one order", 1, 1200, 600),
        ("(b) two orders", 2, 600, 300),
        ("(c) four orders", 4, 300, 150),
    ]

    for ax, (title, orders, peak, avg) in zip(axes, data):
        ax.set_title(title, color=text_color, fontsize=10, fontfamily="serif")
        ax.set_xlim(0, 12)
        ax.set_ylim(0, 1280)
        for side in ("top", "right"):
            ax.spines[side].set_visible(False)
        for side in ("left", "bottom"):
            ax.spines[side].set_color(axis_color)
            ax.spines[side].set_linewidth(1.0)
        ax.tick_params(colors=text_color, labelsize=8)
        ax.set_xticks([0, 6, 12])
        ax.set_yticks([0, avg, peak])
        ax.set_yticklabels([r"$0$", rf"${avg}$", rf"${peak}$"])

        period = 12 / orders
        for j in range(orders):
            start = j * period
            end = (j + 1) * period
            ax.plot([start, end], [peak, 0], color=curve_color, lw=2.0)
            if j + 1 < orders:
                ax.plot([end, end], [0, peak], color=curve_color, lw=1.4)
        ax.axhline(avg, color=soft_color, lw=1.2, linestyle=":")
        ax.text(0.3, avg + 35, rf"average ${avg}$", color=soft_color,
                fontsize=8, fontfamily="serif", fontstyle="italic")
        ax.text(12.2, -40, "$t$", color=text_color, fontsize=10,
                fontfamily="serif", fontstyle="italic")

    axes[0].set_ylabel("cases", color=text_color, fontfamily="serif")
    fig.tight_layout(w_pad=1.6)
    save(fig, "ma0-r4-1.png")


def fig_eoq_cost():
    C = lambda x: 90000 / x + 4 * x
    xs = np.linspace(35, 420, 700)
    fig, ax = plt.subplots(figsize=(6.3, 4.6))
    ax.plot(xs, C(xs), color=curve_color, lw=2.4)
    mark_point(ax, 150, 1200, r"$(150,\ 1200)$", dx=12, dy=-100)
    ax.plot([150, 150], [0, 1200], color=axis_color, linestyle=":", lw=1.1)
    ax.plot([0, 150], [1200, 1200], color=axis_color, linestyle=":", lw=1.1)
    style_axes(ax, (-20, 450), (-100, 3200), xticks=[150, 300, 400],
               yticks=[1200, 2000, 3000], xlabel="$x$", ylabel="$C$")
    save(fig, "ma0-r4-2.png")


def fig_windpipe_velocity():
    r0 = 1.0
    r = np.linspace(0, r0, 600)
    v = r0 * r**2 - r**3
    r_star = 2 / 3
    v_star = r0 * r_star**2 - r_star**3

    fig, ax = plt.subplots(figsize=(6.1, 4.4))
    ax.plot(r, v, color=curve_color, lw=2.4)
    mark_point(ax, r_star, v_star, r"$r=\frac{2}{3}r_0$", dx=0.04, dy=0.014)
    ax.plot([r_star, r_star], [0, v_star], color=axis_color, linestyle=":", lw=1.1)
    ax.plot([0, r_star], [v_star, v_star], color=axis_color, linestyle=":", lw=1.1)
    style_axes(ax, (-0.05, 1.12), (-0.02, 0.18),
               xticks=[0, r_star, 1], yticks=[v_star],
               xlabel="$r$", ylabel="$v$")
    ax.set_xticklabels([r"$0$", r"$\frac{2}{3}r_0$", r"$r_0$"])
    ax.set_yticklabels([r"$v_{\max}$"])
    save(fig, "ma0-r4-3.png")


def fig_corrals_diagram():
    fig, ax = plt.subplots(figsize=(6.1, 3.6))
    ax.set_aspect("equal")
    ax.axis("off")

    # Square corral.
    sx, sy, h = 0.5, 0.6, 2.2
    square = plt.Rectangle((sx, sy), h, h, fill=False, lw=2.5, edgecolor=curve_color)
    ax.add_patch(square)
    ax.text(sx + h / 2, sy - 0.22, "$h$", ha="center", va="top",
            color=text_color, fontsize=14, fontfamily="serif")
    ax.text(sx - 0.22, sy + h / 2, "$h$", ha="right", va="center",
            color=text_color, fontsize=14, fontfamily="serif")
    ax.text(sx + h / 2, sy + h / 2, "square", ha="center", va="center",
            color=text_color, fontsize=10, fontfamily="serif", fontstyle="italic")

    # Rectangular corral, drawn separately so no shared fence is implied.
    rx, ry, w, length = 3.6, 0.85, 1.2, 2.4
    rect = plt.Rectangle((rx, ry), length, w, fill=False, lw=2.5, edgecolor=accent_color)
    ax.add_patch(rect)
    ax.text(rx + length / 2, ry - 0.22, "$2x$", ha="center", va="top",
            color=text_color, fontsize=14, fontfamily="serif")
    ax.text(rx - 0.22, ry + w / 2, "$x$", ha="right", va="center",
            color=text_color, fontsize=14, fontfamily="serif")
    ax.text(rx + length / 2, ry + w / 2, "rectangle", ha="center", va="center",
            color=text_color, fontsize=10, fontfamily="serif", fontstyle="italic")

    ax.text(3.25, 3.05, "total fencing: $4h+6x=204$", color=text_color,
            fontsize=12, fontfamily="serif")
    ax.set_xlim(0, 6.5)
    ax.set_ylim(0, 3.5)
    save(fig, "ma0-r4-4.png")


def fig_corrals_area():
    A = lambda x: 2601 - 153 * x + (17 / 4) * x**2
    xs = np.linspace(0, 34, 600)
    fig, ax = plt.subplots(figsize=(6.3, 4.6))
    ax.plot(xs, A(xs), color=curve_color, lw=2.4)

    points = [(0, A(0), r"maximum $(0,\ 2601)$", 1.2, -140),
              (18, A(18), r"minimum $(18,\ 1224)$", 1.0, 80),
              (34, A(34), r"$(34,\ 2312)$", -10.5, -155)]
    for x, y, label, dx, dy in points:
        mark_point(ax, x, y, label, dx=dx, dy=dy)
        ax.plot([x, x], [0, y], color=axis_color, linestyle=":", lw=1.0)

    style_axes(ax, (-2, 37), (-120, 2850), xticks=[18, 34],
               yticks=[1224, 2312, 2601], xlabel="$x$", ylabel="$A$")
    ax.set_yticklabels([r"$1224$", r"$2312$", r"$2601$"])
    save(fig, "ma0-r4-5.png")


def fig_ad_profit():
    s = np.linspace(0, 420, 700)
    P = 20 * np.sqrt(s) - s
    fig, ax = plt.subplots(figsize=(6.3, 4.6))
    ax.plot(s, P, color=curve_color, lw=2.4)
    mark_point(ax, 100, 100, r"$(100,\ 100)$", dx=18, dy=-11)
    ax.plot([100, 100], [0, 100], color=axis_color, linestyle=":", lw=1.1)
    ax.plot([0, 100], [100, 100], color=axis_color, linestyle=":", lw=1.1)
    ax.plot([400], [0], "o", color=axis_color, markersize=4)
    ax.text(365, -24, "$400$", color=text_color, fontsize=9, fontfamily="serif")
    style_axes(ax, (-25, 430), (-80, 130), xticks=[100, 200, 300, 400],
               yticks=[100], xlabel="$s$", ylabel="$P$")
    save(fig, "ma0-r4-6.png")


def fig_marginal_cost():
    Cp = lambda x: 3e-6 * x**2 - 0.006 * x + 5
    xs = np.linspace(0, 2200, 700)
    fig, ax = plt.subplots(figsize=(6.3, 4.6))
    ax.plot(xs, Cp(xs), color=curve_color, lw=2.4)
    mark_point(ax, 1000, 2, r"$(1000,\ 2)$", dx=60, dy=0.6)
    ax.plot([1000, 1000], [0, 2], color=axis_color, linestyle=":", lw=1.1)
    ax.plot([0, 1000], [2, 2], color=axis_color, linestyle=":", lw=1.1)
    style_axes(ax, (-100, 2300), (-1.5, 11),
               xticks=[1000, 2000], yticks=[2, 5, 10],
               xlabel="$x$", ylabel="$C'(x)$")
    ax.text(1700, 8.2, r"$C'(x)=3\cdot 10^{-6}x^{2}-0.006x+5$",
            color=curve_color, fontsize=10, fontfamily="serif", ha="right")
    save(fig, "ma0-r4-7.png")


def fig_cost_inflection():
    C = lambda x: 1e-6 * x**3 - 0.003 * x**2 + 5 * x + 1000
    xs = np.linspace(0, 2200, 700)
    fig, ax = plt.subplots(figsize=(6.3, 4.6))
    ax.plot(xs, C(xs), color=curve_color, lw=2.4)
    yi = C(1000)  # 1000 - 3000 + 5000 + 1000 = 4000
    mark_point(ax, 1000, yi, r"inflection $(1000,\ 4000)$", dx=60, dy=-650)
    ax.plot([1000, 1000], [0, yi], color=axis_color, linestyle=":", lw=1.1)
    ax.plot([0, 1000], [yi, yi], color=axis_color, linestyle=":", lw=1.1)
    style_axes(ax, (-100, 2300), (-800, 9500),
               xticks=[1000, 2000], yticks=[1000, 4000, 7000, 9000],
               xlabel="$x$", ylabel="$C(x)$")
    ax.text(2200, 1500, r"$C(x)=10^{-6}x^{3}-0.003x^{2}+5x+1000$",
            color=curve_color, fontsize=10, fontfamily="serif", ha="right")
    save(fig, "ma0-r4-8.png")


def fig_revenue_parabola():
    R = lambda x: 6 * x - 0.5 * x**2
    xs = np.linspace(0, 12, 600)
    fig, ax = plt.subplots(figsize=(6.0, 4.4))
    ax.plot(xs, R(xs), color=curve_color, lw=2.4)
    mark_point(ax, 6, 18, r"$(6,\ 18)$", dx=0.3, dy=-2.5)
    ax.plot([6, 6], [0, 18], color=axis_color, linestyle=":", lw=1.1)
    ax.plot([0, 6], [18, 18], color=axis_color, linestyle=":", lw=1.1)
    style_axes(ax, (-0.6, 13), (-3, 22),
               xticks=[6, 12], yticks=[18],
               xlabel="$x$", ylabel="$R(x)$")
    ax.text(11.7, 4, r"$R(x)=6x-\frac{1}{2}x^{2}$",
            color=curve_color, fontsize=11, fontfamily="serif", ha="right")
    save(fig, "ma0-r4-9.png")


def fig_demand_line():
    p = lambda x: 12 - x / 200
    xs = np.linspace(400, 2200, 400)
    fig, ax = plt.subplots(figsize=(6.0, 4.4))
    ax.plot(xs, p(xs), color=curve_color, lw=2.4)

    for (x, y) in [(1000, 7), (1200, 6)]:
        mark_point(ax, x, y)
        ax.plot([x, x], [0, y], color=axis_color, linestyle=":", lw=0.9)
        ax.plot([0, x], [y, y], color=axis_color, linestyle=":", lw=0.9)

    ax.text(1000 - 30, 7 + 0.45, r"$(1000,\ 7)$", color=text_color,
            fontsize=10, fontfamily="serif", fontstyle="italic", ha="right")
    ax.text(1280, 5.1, r"$(1200,\ 6)$", color=text_color,
            fontsize=10, fontfamily="serif", fontstyle="italic")
    ax.text(2300, 9.5, r"$p=12-\dfrac{x}{200}$",
            color=curve_color, fontsize=10, fontfamily="serif", ha="right")

    style_axes(ax, (-100, 2400), (-1.6, 13.5),
               xticks=[1000, 1200, 2000], yticks=[6, 7, 12],
               xlabel="$x$ (customers)", ylabel="$p$ (£)")
    save(fig, "ma0-r4-10.png")


def fig_profit_tax_overlay():
    P_pre = lambda x: -0.01 * x**2 + 50 * x - 10000
    P_post = lambda x: -0.01 * x**2 + 40 * x - 10000
    xs = np.linspace(0, 5200, 700)
    fig, ax = plt.subplots(figsize=(6.6, 4.8))
    ax.plot(xs, P_pre(xs), color=curve_color, lw=2.4, label="pre-tax")
    ax.plot(xs, P_post(xs), color=accent_color, lw=2.2, linestyle="--", label="post-tax")

    mark_point(ax, 2500, 52500, r"$(2500,\ 52500)$", dx=120, dy=2200)
    ax.plot(2000, 30000, "o", color=accent_color, markersize=6, zorder=5)
    ax.text(150, 30000 - 1200, r"$(2000,\ 30000)$",
            color=text_color, fontsize=9, fontfamily="serif", fontstyle="italic")

    ax.plot([2500, 2500], [0, 52500], color=axis_color, linestyle=":", lw=0.9)
    ax.plot([2000, 2000], [0, 30000], color=axis_color, linestyle=":", lw=0.9)
    ax.plot([2000, 2500], [30000, 30000], color=soft_color, linestyle=":", lw=0.9)

    ax.text(4400, 38000, r"pre-tax", color=curve_color,
            fontsize=10, fontfamily="serif")
    ax.text(4400, 6000, r"post-tax", color=accent_color,
            fontsize=10, fontfamily="serif")

    style_axes(ax, (-200, 5400), (-15000, 65000),
               xticks=[2000, 2500, 5000],
               yticks=[30000, 52500],
               xlabel="$x$", ylabel="$P(x)$")
    ax.set_yticklabels([r"$30{,}000$", r"$52{,}500$"])
    save(fig, "ma0-r4-11.png")


def main():
    fig_inventory_sawtooth()
    fig_eoq_cost()
    fig_windpipe_velocity()
    fig_corrals_diagram()
    fig_corrals_area()
    fig_ad_profit()
    fig_marginal_cost()
    fig_cost_inflection()
    fig_revenue_parabola()
    fig_demand_line()
    fig_profit_tax_overlay()


if __name__ == "__main__":
    main()

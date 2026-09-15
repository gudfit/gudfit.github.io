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


def fig_secant_at_zero():
    """Secant line on y = 2^x from (0, 1) to (h, 2^h) for h = 0.7, with tangent at x = 0."""
    fig, ax = plt.subplots(figsize=(6.6, 4.8))
    xs = np.linspace(-1.2, 1.6, 600)
    ax.plot(xs, 2 ** xs, color=curve_color, lw=2.4)

    h = 0.7
    yh = 2 ** h
    # Secant
    sec_x = np.linspace(-0.4, 1.4, 50)
    sec_slope = (yh - 1.0) / h
    sec_y = 1.0 + sec_slope * sec_x
    ax.plot(sec_x, sec_y, color=soft_color, lw=1.6, linestyle="--")

    # Tangent at x = 0 (true slope = ln 2)
    tan_x = np.linspace(-0.7, 0.9, 50)
    tan_slope = np.log(2.0)
    tan_y = 1.0 + tan_slope * tan_x
    ax.plot(tan_x, tan_y, color=accent_color, lw=2.0)

    mark_point(ax, 0, 1, label="$(0,\\,1)$", dx=-0.55, dy=-0.05, size=5)
    mark_point(ax, h, yh, label="$(h,\\,2^{h})$", dx=0.08, dy=0.18, size=5,
               color=soft_color)

    ax.text(1.05, 1.0 + tan_slope * 1.05 - 0.05, "tangent at $0$", color=accent_color,
            fontsize=9.5, fontfamily="serif", fontstyle="italic")
    ax.text(1.05, 1.0 + sec_slope * 1.05 + 0.18, "secant", color=soft_color,
            fontsize=9.5, fontfamily="serif", fontstyle="italic")
    ax.text(1.45, 2.4, "$y = 2^{x}$", color=curve_color, fontsize=12, fontfamily="serif")

    style_axes(ax, (-1.4, 1.9), (-0.6, 3.4),
               xticks=[-1, 1], yticks=[1, 2],
               xlabel="$x$", ylabel="$y$")
    save(fig, "ma0-5-5.png")


def fig_ex_slope_equals_value():
    """y = e^x with tangents at x = -1, 0, 1, 2; each has slope equal to the value of the function."""
    fig, ax = plt.subplots(figsize=(6.8, 4.8))
    xs = np.linspace(-1.6, 2.2, 600)
    ax.plot(xs, np.exp(xs), color=curve_color, lw=2.4)

    points = [(-1, "#6f8f61"), (0, accent_color), (1, "#cc7733"), (2, "#9a3030")]
    for x0, color in points:
        y0 = np.exp(x0)
        slope = y0  # d/dx e^x = e^x
        xv = np.linspace(x0 - 0.55, x0 + 0.55, 40)
        ax.plot(xv, y0 + slope * (xv - x0), color=color, lw=1.8)
        mark_point(ax, x0, y0, size=5, color=color)
        # Label
        if x0 == -1:
            ax.text(x0 - 0.4, y0 + 0.35, "slope $1/e$", color=color,
                    fontsize=9, fontfamily="serif", fontstyle="italic")
        elif x0 == 0:
            ax.text(x0 + 0.55, y0 - 0.55, "slope $1$", color=color,
                    fontsize=9, fontfamily="serif", fontstyle="italic")
        elif x0 == 1:
            ax.text(x0 + 0.18, y0 + 0.4, "slope $e$", color=color,
                    fontsize=9, fontfamily="serif", fontstyle="italic")
        else:
            ax.text(x0 - 0.85, y0 + 0.55, "slope $e^{2}$", color=color,
                    fontsize=9, fontfamily="serif", fontstyle="italic")

    ax.text(1.4, 2.6, "$y = e^{x}$", color=curve_color, fontsize=12, fontfamily="serif")

    style_axes(ax, (-1.8, 2.4), (-1.2, 9.0),
               xticks=[-1, 1, 2], yticks=[1, np.e, np.e ** 2],
               xlabel="$x$", ylabel="$y$")
    ax.set_yticklabels(["$1$", "$e$", "$e^{2}$"])
    save(fig, "ma0-5-6.png")


def fig_e_minus_x():
    """Graph of y = e^{-x} reflected from y = e^x."""
    fig, ax = plt.subplots(figsize=(6.4, 4.8))
    xs = np.linspace(-2.2, 3.0, 600)
    ax.plot(xs, np.exp(-xs), color=curve_color, lw=2.4, label="$y = e^{-x}$")
    ax.plot(xs, np.exp(xs), color=accent_color, lw=1.4, linestyle=":",
            label="$y = e^{x}$")
    mark_point(ax, 0, 1, label="$(0,\\,1)$", dx=0.15, dy=0.4, size=5)

    ax.text(2.3, np.exp(-2.3) + 0.45, "$y = e^{-x}$", color=curve_color,
            fontsize=11, fontfamily="serif")
    ax.text(2.0, np.exp(2.0) - 1.0, "$y = e^{x}$", color=accent_color,
            fontsize=10, fontfamily="serif", fontstyle="italic")

    style_axes(ax, (-2.4, 3.2), (-1.0, 8.0),
               xticks=[-2, -1, 1, 2], yticks=[1, np.e],
               xlabel="$x$", ylabel="$y$")
    ax.set_yticklabels(["$1$", "$e$"])
    save(fig, "ma0-5-7.png")


def fig_ekx_family():
    """Two side panels: y = e^{kx} for several k > 0, and for several k < 0."""
    fig, axes = plt.subplots(1, 2, figsize=(11.4, 4.6))

    # --- Panel 1: positive k ---
    ax = axes[0]
    xs_pos = np.linspace(-1.5, 1.5, 600)
    pos = [(0.4, "$k = 0.4$", "#888888", 1.6),
           (0.8, "$k = 0.8$", "#cc7733", 2.0),
           (1.2, "$k = 1.2$", "#9a3030", 2.0),
           (1.6, "$k = 1.6$", curve_color, 2.4)]
    for k, lab, color, lw in pos:
        ax.plot(xs_pos, np.exp(k * xs_pos), color=color, lw=lw)
        y_at_right = np.exp(k * 1.4)
        ax.text(1.55, min(y_at_right, 10.5), lab, color=color, fontsize=9.5,
                fontfamily="serif", va="center")
    mark_point(ax, 0, 1, label="$(0,\\,1)$", dx=-0.5, dy=0.05, size=5)
    style_axes(ax, (-1.7, 2.3), (-0.9, 11.5),
               xticks=[-1, 1], yticks=[1, 5, 10],
               xlabel="$x$", ylabel="$y$")

    # --- Panel 2: negative k ---
    ax = axes[1]
    xs_neg = np.linspace(-1.5, 1.5, 600)
    neg = [(-0.4, "$k = -0.4$", "#888888", 1.6),
           (-0.8, "$k = -0.8$", "#cc7733", 2.0),
           (-1.2, "$k = -1.2$", "#9a3030", 2.0),
           (-1.6, "$k = -1.6$", curve_color, 2.4)]
    for k, lab, color, lw in neg:
        ax.plot(xs_neg, np.exp(k * xs_neg), color=color, lw=lw)
        y_at_left = np.exp(k * -1.4)
        ax.text(-1.55, min(y_at_left, 10.5), lab, color=color, fontsize=9.5,
                fontfamily="serif", va="center", ha="right")
    mark_point(ax, 0, 1, label="$(0,\\,1)$", dx=0.12, dy=0.4, size=5)
    style_axes(ax, (-2.3, 1.7), (-0.9, 11.5),
               xticks=[-1, 1], yticks=[1, 5, 10],
               xlabel="$x$", ylabel="$y$")

    fig.tight_layout(w_pad=2.2)
    save(fig, "ma0-5-8.png")


def fig_two_x_as_ekx():
    """y = 2^x overlaid with y = e^{kx} where e^k = 2 — same curve, two formulas."""
    fig, ax = plt.subplots(figsize=(6.4, 4.8))
    xs = np.linspace(-2.0, 3.0, 600)
    k = np.log(2.0)  # the unique k with e^k = 2
    ax.plot(xs, 2 ** xs, color=curve_color, lw=3.2, label="$y = 2^{x}$")
    ax.plot(xs, np.exp(k * xs), color=accent_color, lw=1.4, linestyle="--",
            label="$y = e^{k x}$")

    mark_point(ax, 1, 2, label="$(1,\\,2)$", dx=0.12, dy=0.35, size=5)
    mark_point(ax, 0, 1, label="$(0,\\,1)$", dx=-0.6, dy=0.05, size=5)

    ax.text(2.3, 2 ** 2.3 - 0.6, "$y = 2^{x}$", color=curve_color,
            fontsize=11, fontfamily="serif")
    ax.text(2.3, np.exp(k * 2.3) + 0.6, "$y = e^{k x}$", color=accent_color,
            fontsize=11, fontfamily="serif", fontstyle="italic")
    ax.text(-1.6, 5.0, "same curve,\ntwo formulas",
            color=text_color, fontsize=9, fontfamily="serif", fontstyle="italic")

    style_axes(ax, (-2.2, 3.2), (-1.0, 9.5),
               xticks=[-2, -1, 1, 2, 3], yticks=[1, 2, 4, 8],
               xlabel="$x$", ylabel="$y$")
    save(fig, "ma0-5-9.png")


def fig_reflection_ex_to_lnx():
    """y = e^x reflected through the line y = x to produce y = ln x.

    Two curves drawn on the same axes with the reflecting line y = x as a
    dotted reference, plus a sample pair (a, e^a) and (e^a, a) joined by a
    segment perpendicular to y = x.
    """
    fig, ax = plt.subplots(figsize=(6.4, 5.0))
    xs_pos = np.linspace(0.05, 3.4, 600)
    xs_all = np.linspace(-2.4, 3.4, 600)

    # y = e^x
    ax.plot(xs_all, np.exp(xs_all), color=curve_color, lw=2.4, label=r"$y = e^{x}$")
    # y = ln x
    ax.plot(xs_pos, np.log(xs_pos), color=accent_color, lw=2.4, label=r"$y = \ln x$")
    # y = x dotted
    diag = np.linspace(-2.4, 3.4, 50)
    ax.plot(diag, diag, color=text_color, lw=1.0, linestyle=":", alpha=0.8)

    # Sample reflected pair
    a = 1.1
    ea = np.exp(a)
    ax.plot([a, ea], [ea, a], color=soft_color, lw=1.2, linestyle="--")
    mark_point(ax, a, ea, size=5, color=curve_color)
    mark_point(ax, ea, a, size=5, color=accent_color)
    ax.text(a - 1.05, ea + 0.05, r"$(a,\,e^{a})$", color=curve_color,
            fontsize=10, fontfamily="serif")
    ax.text(ea + 0.15, a - 0.15, r"$(e^{a},\,a)$", color=accent_color,
            fontsize=10, fontfamily="serif")

    # (1, 0) and (0, 1)
    mark_point(ax, 1, 0, size=4, color=accent_color)
    mark_point(ax, 0, 1, size=4, color=curve_color)
    ax.text(1.05, -0.55, r"$(1,\,0)$", color=accent_color,
            fontsize=9, fontfamily="serif")
    ax.text(-0.95, 1.05, r"$(0,\,1)$", color=curve_color,
            fontsize=9, fontfamily="serif")

    ax.text(2.45, 2.8, r"$y = x$", color=text_color, fontsize=10,
            fontfamily="serif", fontstyle="italic")
    ax.text(2.05, np.exp(2.05) - 0.7, r"$y = e^{x}$", color=curve_color,
            fontsize=11, fontfamily="serif")
    ax.text(2.7, np.log(2.7) - 0.55, r"$y = \ln x$", color=accent_color,
            fontsize=11, fontfamily="serif", fontstyle="italic")

    style_axes(ax, (-2.6, 3.8), (-2.6, 7.0),
               xticks=[-2, -1, 1, 2, 3], yticks=[-2, -1, 1, 2, 3],
               xlabel="$x$", ylabel="$y$")
    save(fig, "ma0-5a-1.png")


def fig_log_family():
    """y = log_2 x, y = ln x, y = log_10 x on the same axes; all pass through (1, 0)."""
    fig, ax = plt.subplots(figsize=(6.6, 4.6))
    xs = np.linspace(0.05, 6.5, 700)

    ax.plot(xs, np.log2(xs), color=curve_color, lw=2.2, label=r"$y = \log_{2} x$")
    ax.plot(xs, np.log(xs), color=accent_color, lw=2.2, label=r"$y = \ln x$")
    ax.plot(xs, np.log10(xs), color=soft_color, lw=2.0, label=r"$y = \log_{10} x$")

    mark_point(ax, 1, 0, label=r"$(1,\,0)$", dx=0.15, dy=-0.5, size=5)

    # Right-edge labels
    ax.text(5.6, np.log2(5.6) + 0.05, r"$y = \log_{2} x$", color=curve_color,
            fontsize=10, fontfamily="serif")
    ax.text(5.6, np.log(5.6) + 0.05, r"$y = \ln x$", color=accent_color,
            fontsize=10, fontfamily="serif", fontstyle="italic")
    ax.text(5.6, np.log10(5.6) - 0.4, r"$y = \log_{10} x$", color=soft_color,
            fontsize=10, fontfamily="serif")

    style_axes(ax, (-0.4, 7.4), (-3.2, 3.4),
               xticks=[1, 2, 3, 4, 5, 6], yticks=[-3, -2, -1, 1, 2, 3],
               xlabel="$x$", ylabel="$y$")
    save(fig, "ma0-5a-2.png")


def fig_lnx_over_x():
    """y = (ln x)/x with relative maximum at (e, 1/e) marked."""
    fig, ax = plt.subplots(figsize=(6.4, 4.6))
    xs = np.linspace(0.18, 9.0, 700)
    ys = np.log(xs) / xs
    ax.plot(xs, ys, color=curve_color, lw=2.4)

    # Mark (e, 1/e)
    mark_point(ax, np.e, 1.0 / np.e, size=6, color=accent_color)
    ax.text(np.e + 0.18, 1.0 / np.e + 0.05, r"$(e,\,1/e)$", color=accent_color,
            fontsize=10, fontfamily="serif")

    # Horizontal dotted reference from y-axis to the point
    ax.plot([0, np.e], [1.0 / np.e, 1.0 / np.e], color=text_color, lw=0.9,
            linestyle=":", alpha=0.7)
    # Vertical from x-axis up to the point
    ax.plot([np.e, np.e], [0, 1.0 / np.e], color=text_color, lw=0.9,
            linestyle=":", alpha=0.7)

    ax.text(5.5, 0.42, r"$f(x) = \dfrac{\ln x}{x}$", color=curve_color,
            fontsize=11, fontfamily="serif")

    style_axes(ax, (-0.4, 9.6), (-1.6, 0.65),
               xticks=[1, np.e, 5, 7, 9], yticks=[1.0 / np.e],
               xlabel="$x$", ylabel="$y$")
    ax.set_xticklabels([r"$1$", r"$e$", r"$5$", r"$7$", r"$9$"])
    ax.set_yticklabels([r"$1/e$"])
    save(fig, "ma0-5a-3.png")


def fig_ln_abs_x():
    """Graph of y = ln |x|, defined for all nonzero x, symmetric about y-axis."""
    fig, ax = plt.subplots(figsize=(6.4, 4.6))
    xs_pos = np.linspace(0.05, 5.5, 600)
    xs_neg = np.linspace(-5.5, -0.05, 600)
    ax.plot(xs_pos, np.log(np.abs(xs_pos)), color=curve_color, lw=2.4)
    ax.plot(xs_neg, np.log(np.abs(xs_neg)), color=curve_color, lw=2.4)

    # Mark (-1, 0) and (1, 0)
    mark_point(ax, 1, 0, size=5, color=accent_color)
    mark_point(ax, -1, 0, size=5, color=accent_color)
    ax.text(1.05, -0.55, r"$(1,\,0)$", color=accent_color, fontsize=9.5, fontfamily="serif")
    ax.text(-2.0, -0.55, r"$(-1,\,0)$", color=accent_color, fontsize=9.5, fontfamily="serif")

    ax.text(3.0, np.log(3.0) + 0.1, r"$y = \ln |x|$", color=curve_color,
            fontsize=11, fontfamily="serif")

    style_axes(ax, (-6.2, 6.2), (-3.4, 2.4),
               xticks=[-5, -3, -1, 1, 3, 5], yticks=[-3, -2, -1, 1, 2],
               xlabel="$x$", ylabel="$y$")
    save(fig, "ma0-5a-4.png")


def fig_time_constant_decay():
    """Recitation 5: y = C e^{-λt} with tangent at t=0 hitting the t-axis at tau=1/λ."""
    fig, ax = plt.subplots(figsize=(6.6, 4.6))
    lam = 1.0
    C = 1.0
    tau = 1.0 / lam

    ts = np.linspace(0.0, 4.0, 600)
    ax.plot(ts, C * np.exp(-lam * ts), color=curve_color, lw=2.4)

    # Tangent at t = 0: y = C - C λ t
    tan_t = np.linspace(0.0, tau + 0.05, 60)
    tan_y = C - C * lam * tan_t
    ax.plot(tan_t, tan_y, color=accent_color, lw=1.6, linestyle="--")

    # Mark (0, C), (tau, 0), (tau, C/e)
    mark_point(ax, 0, C, label=r"$(0,\,C)$", dx=0.12, dy=0.05, size=5)
    mark_point(ax, tau, 0, label=r"$\tau = 1/\lambda$", dx=0.07, dy=-0.13, size=5,
               color=accent_color)
    mark_point(ax, tau, C / np.e, size=5, color=curve_color)
    ax.text(tau + 0.08, C / np.e + 0.02, r"$C/e$", color=curve_color,
            fontsize=10, fontfamily="serif")

    # Vertical dotted from (tau, 0) to (tau, C/e)
    ax.plot([tau, tau], [0, C / np.e], color=text_color, lw=0.9, linestyle=":", alpha=0.7)

    ax.text(2.4, 0.32, r"$y = C\,e^{-\lambda t}$", color=curve_color,
            fontsize=12, fontfamily="serif")
    ax.text(0.55, 0.62, r"tangent at $0$", color=accent_color,
            fontsize=9.5, fontfamily="serif", fontstyle="italic")

    style_axes(ax, (-0.35, 4.2), (-0.35, 1.25),
               xticks=[tau], yticks=[C / np.e, C],
               xlabel="$t$", ylabel="$y$")
    ax.set_xticklabels([r"$\tau$"])
    ax.set_yticklabels([r"$C/e$", r"$C$"])
    save(fig, "ma0-r5-2.png")


def fig_bell_curve():
    """Recitation 5: y = e^{-x²} with peak (0, 1) and inflection points x = ±1/√2."""
    fig, ax = plt.subplots(figsize=(6.6, 4.6))
    xs = np.linspace(-2.5, 2.5, 600)
    ys = np.exp(-xs ** 2)
    ax.plot(xs, ys, color=curve_color, lw=2.4)

    # Peak
    mark_point(ax, 0, 1, size=5, color=accent_color)
    ax.text(0.12, 1.04, r"$(0,\,1)$", color=accent_color,
            fontsize=10, fontfamily="serif")

    # Inflection points
    x_inf = 1.0 / np.sqrt(2.0)
    y_inf = np.exp(-x_inf ** 2)
    for sign in (-1, 1):
        mark_point(ax, sign * x_inf, y_inf, size=5, color=soft_color)
    ax.text(x_inf + 0.08, y_inf + 0.04, r"$(1/\sqrt{2},\,e^{-1/2})$",
            color=soft_color, fontsize=9.5, fontfamily="serif")
    ax.text(-x_inf - 1.55, y_inf + 0.04, r"$(-1/\sqrt{2},\,e^{-1/2})$",
            color=soft_color, fontsize=9.5, fontfamily="serif")

    ax.text(1.5, 0.45, r"$y = e^{-x^{2}}$", color=curve_color,
            fontsize=12, fontfamily="serif")

    style_axes(ax, (-2.7, 2.9), (-0.25, 1.35),
               xticks=[-x_inf, x_inf], yticks=[y_inf, 1],
               xlabel="$x$", ylabel="$y$")
    ax.set_xticklabels([r"$-1/\sqrt{2}$", r"$1/\sqrt{2}$"])
    ax.set_yticklabels([r"$e^{-1/2}$", r"$1$"])
    save(fig, "ma0-r5-3.png")


def fig_softplus():
    """Recitation 5: y = ln(1 + e^x) with asymptotes y = 0 (left) and y = x (right)."""
    fig, ax = plt.subplots(figsize=(6.6, 4.6))
    xs = np.linspace(-5.0, 5.0, 700)
    ys = np.log1p(np.exp(xs))
    ax.plot(xs, ys, color=curve_color, lw=2.4)

    # Slant asymptote y = x on the right
    asy_x = np.linspace(0.5, 5.2, 50)
    ax.plot(asy_x, asy_x, color=accent_color, lw=1.2, linestyle=":")
    ax.text(4.2, 4.55, r"$y = x$", color=accent_color,
            fontsize=10, fontfamily="serif", fontstyle="italic")

    # Horizontal asymptote y = 0 on the left
    asy_left = np.linspace(-5.2, -0.5, 50)
    ax.plot(asy_left, np.zeros_like(asy_left), color=soft_color, lw=1.2, linestyle=":")
    ax.text(-4.2, -0.55, r"$y = 0$", color=soft_color,
            fontsize=10, fontfamily="serif", fontstyle="italic")

    # (0, ln 2)
    mark_point(ax, 0, np.log(2.0), size=5, color=curve_color)
    ax.text(0.18, np.log(2.0) + 0.08, r"$(0,\,\ln 2)$", color=curve_color,
            fontsize=9.5, fontfamily="serif")

    ax.text(2.4, 1.2, r"$y = \ln(1 + e^{x})$", color=curve_color,
            fontsize=12, fontfamily="serif")

    style_axes(ax, (-5.4, 5.6), (-1.2, 5.6),
               xticks=[-4, -2, 2, 4], yticks=[1, 2, 4],
               xlabel="$x$", ylabel="$y$")
    save(fig, "ma0-r5-4.png")


def main():
    fig_three_panel_motivation()
    fig_y_eq_2x_with_points()
    fig_five_curves()
    fig_tangent_slopes()
    fig_secant_at_zero()
    fig_ex_slope_equals_value()
    fig_e_minus_x()
    fig_ekx_family()
    fig_two_x_as_ekx()
    fig_reflection_ex_to_lnx()
    fig_log_family()
    fig_lnx_over_x()
    fig_ln_abs_x()
    fig_time_constant_decay()
    fig_bell_curve()
    fig_softplus()


if __name__ == "__main__":
    main()

"""Generate Lesson 4PM figures: implicit differentiation."""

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


def draw_point(ax, x, y, size=7, color=None):
    ax.plot(x, y, "o", color=color or alt_color, markersize=size, zorder=5)


def fig_circle_tangents():
    """x^2 + y^2 = 4, with tangent lines drawn at (1, sqrt(3)) and (1, -sqrt(3))."""
    fig, ax = plt.subplots(figsize=(5.6, 5.6))
    ax.set_aspect("equal")

    theta = np.linspace(0, 2 * np.pi, 400)
    ax.plot(2 * np.cos(theta), 2 * np.sin(theta), color=pt_color, lw=2.4)

    # Tangent at (1, sqrt(3)): slope -1/sqrt(3); line: y - sqrt(3) = (-1/sqrt(3))(x - 1)
    s3 = np.sqrt(3)
    xt = np.linspace(-0.6, 2.7, 50)
    ax.plot(xt, s3 - (1 / s3) * (xt - 1), color=alt_color, lw=1.6, linestyle="--")
    ax.plot(xt, -s3 + (1 / s3) * (xt - 1), color=alt_color, lw=1.6, linestyle="--")

    draw_point(ax, 1, s3)
    draw_point(ax, 1, -s3)

    ax.text(1.15, s3 + 0.05, r"$(1,\ \sqrt{3})$", color=text_color, fontsize=10,
            fontfamily="serif", fontstyle="italic")
    ax.text(1.15, -s3 - 0.35, r"$(1,\ -\sqrt{3})$", color=text_color, fontsize=10,
            fontfamily="serif", fontstyle="italic")

    ax.text(2.2, 0.95, r"slope $= -\dfrac{1}{\sqrt{3}}$", color=alt_color,
            fontsize=10, fontfamily="serif", fontstyle="italic")
    ax.text(2.2, -1.45, r"slope $= +\dfrac{1}{\sqrt{3}}$", color=alt_color,
            fontsize=10, fontfamily="serif", fontstyle="italic")

    style_axes(ax, (-2.9, 3.4), (-2.9, 2.9),
               xticks=[-2, -1, 1, 2], yticks=[-2, -1, 1, 2])
    save(fig, "ma0-4a-1.png")


def fig_isoquant():
    """Production isoquant 60 x^(3/4) y^(1/4) = 3240, i.e. y = 54^4 / x^3.
    Mark the point (81, 16) where the slope is -16/27."""
    y_iso = lambda x: (54.0 ** 4) / (x ** 3)

    fig, ax = plt.subplots(figsize=(6.6, 5.0))
    xs = np.linspace(35, 220, 700)
    ax.plot(xs, y_iso(xs), color=pt_color, lw=2.4)

    # Mark (81, 16)
    x0, y0 = 81, 16
    draw_point(ax, x0, y0)
    ax.plot([x0, x0], [0, y0], color=bar_color, lw=1.0, linestyle=":")
    ax.plot([0, x0], [y0, y0], color=bar_color, lw=1.0, linestyle=":")

    # Tangent line: slope -16/27, through (81, 16)
    slope = -16 / 27
    xt = np.linspace(35, 145, 50)
    yt = y0 + slope * (xt - x0)
    yt_clipped = np.clip(yt, 0, 80)
    ax.plot(xt, yt_clipped, color=alt_color, lw=1.6, linestyle="--")

    ax.text(x0 + 6, y0 + 4, r"$(81,\ 16)$", color=text_color, fontsize=10,
            fontfamily="serif", fontstyle="italic")
    ax.text(115, 9, r"slope $= -\dfrac{16}{27}$", color=alt_color, fontsize=10,
            fontfamily="serif", fontstyle="italic")
    ax.text(50, 60, r"$60\, x^{3/4} y^{1/4} = 3240$", color=text_color,
            fontsize=11, fontfamily="serif", fontstyle="italic")

    style_axes(ax, (-10, 235), (-5, 80),
               xticks=[50, 81, 100, 150, 200],
               yticks=[16, 30, 50, 70],
               xlabel="$x$ (input 1)", ylabel="$y$ (input 2)")
    ax.set_xticklabels(["$50$", "$81$", "$100$", "$150$", "$200$"])
    ax.set_yticklabels(["$16$", "$30$", "$50$", "$70$"])
    save(fig, "ma0-4a-2.png")


def fig_folium():
    r"""Folium of Descartes x^3 + y^3 = 3xy. Parametric form with t in R \ {-1}.
    Draw the loop (t in [0, +inf)) and the wings (t in (-1, 0) and (-inf, -1)),
    mark the symmetric point (3/2, 3/2) where the tangent has slope -1."""
    def folium(t):
        denom = 1 + t ** 3
        return 3 * t / denom, 3 * t ** 2 / denom

    fig, ax = plt.subplots(figsize=(5.8, 5.8))
    ax.set_aspect("equal")

    # Loop branch: t in [0, large]
    t_loop = np.linspace(0, 60, 4000)
    xl, yl = folium(t_loop)
    ax.plot(xl, yl, color=pt_color, lw=2.2)

    # Lower wing: t in (-1+eps, 0)
    t_low = np.linspace(-0.9999 + 1e-3, -1e-3, 2000)
    xlw, ylw = folium(t_low)
    ax.plot(xlw, ylw, color=pt_color, lw=2.2)

    # Upper wing: t in (-inf, -1-eps), but |t| not too large
    t_up = np.linspace(-60, -1.0001 - 1e-3, 2000)
    xup, yup = folium(t_up)
    ax.plot(xup, yup, color=pt_color, lw=2.2)

    # Asymptote y = -x - 1
    xa = np.linspace(-3.4, 2.0, 50)
    ax.plot(xa, -xa - 1, color=bar_color, lw=1.2, linestyle="--")
    ax.text(-3.0, 1.7, "$y = -x - 1$", color=text_color, fontsize=10,
            fontfamily="serif", fontstyle="italic")

    # Mark the symmetric self-intersection-style point (3/2, 3/2), tangent slope -1
    px, py = 1.5, 1.5
    draw_point(ax, px, py)
    xt = np.linspace(0.3, 2.7, 50)
    ax.plot(xt, py - (xt - px), color=alt_color, lw=1.6, linestyle="--")
    ax.text(1.65, 1.65, r"$(3/2,\ 3/2)$",
            color=text_color, fontsize=10, fontfamily="serif", fontstyle="italic")
    ax.text(2.05, 0.85, "slope $= -1$", color=alt_color, fontsize=10,
            fontfamily="serif", fontstyle="italic")

    ax.text(-2.2, -1.7, "$x^3 + y^3 = 3xy$", color=text_color, fontsize=11,
            fontfamily="serif", fontstyle="italic")

    style_axes(ax, (-3.2, 3.2), (-3.2, 3.2),
               xticks=[-2, -1, 1, 2], yticks=[-2, -1, 1, 2])
    save(fig, "ma0-4a-3.png")


def fig_ellipse_motion():
    """x^2 + 5 y^2 = 36 ellipse, with the point (4, 2) marked and a velocity
    arrow showing dx/dt = 5, dy/dt = -2 (clockwise motion along the curve)."""
    fig, ax = plt.subplots(figsize=(6.0, 4.6))
    ax.set_aspect("equal")

    a = 6.0
    b = 6.0 / np.sqrt(5)
    theta = np.linspace(0, 2 * np.pi, 400)
    ax.plot(a * np.cos(theta), b * np.sin(theta), color=pt_color, lw=2.4)

    # Mark (4, 2)
    px, py = 4.0, 2.0
    draw_point(ax, px, py)
    ax.text(px + 0.15, py + 0.18, r"$(4,\ 2)$", color=text_color, fontsize=10,
            fontfamily="serif", fontstyle="italic")

    # Velocity arrow: (dx/dt, dy/dt) = (5, -2), drawn scaled
    scale = 0.35
    ax.annotate("", xy=(px + scale * 5, py + scale * (-2)),
                xytext=(px, py),
                arrowprops=dict(arrowstyle="->", color=alt_color, lw=2.0))
    ax.text(px + scale * 5 + 0.1, py + scale * (-2) - 0.05,
            r"$\left(\dfrac{dx}{dt},\ \dfrac{dy}{dt}\right) = (5,\ -2)$",
            color=alt_color, fontsize=10, fontfamily="serif", fontstyle="italic")

    # Equation label
    ax.text(-5.5, 2.2, "$x^2 + 5 y^2 = 36$", color=text_color, fontsize=11,
            fontfamily="serif", fontstyle="italic")

    style_axes(ax, (-7.0, 8.5), (-3.4, 3.4),
               xticks=[-6, -3, 3, 4, 6], yticks=[-2, 2])
    ax.set_xticklabels(["$-6$", "$-3$", "$3$", "$4$", "$6$"])
    save(fig, "ma0-4a-4.png")


def fig_demand_curve():
    """Demand curve p + 2x + x p = 38, i.e. p = (38 - 2x)/(1 + x).
    Mark the point (x, p) = (4, 6) with the falling-price annotation."""
    p_of_x = lambda x: (38.0 - 2.0 * x) / (1.0 + x)

    fig, ax = plt.subplots(figsize=(6.6, 4.6))
    xs = np.linspace(0, 18, 700)
    ax.plot(xs, p_of_x(xs), color=pt_color, lw=2.4)

    # Point (4, 6)
    x0, p0 = 4.0, 6.0
    draw_point(ax, x0, p0)
    ax.plot([x0, x0], [0, p0], color=bar_color, lw=1.0, linestyle=":")
    ax.plot([0, x0], [p0, p0], color=bar_color, lw=1.0, linestyle=":")
    ax.text(x0 + 0.25, p0 + 0.6, r"$(4,\ 6)$", color=text_color, fontsize=10,
            fontfamily="serif", fontstyle="italic")

    # Equation label
    ax.text(8, 18, "$p + 2x + x p = 38$", color=text_color, fontsize=11,
            fontfamily="serif", fontstyle="italic")
    ax.text(7, 12, r"price falling: $\dfrac{dp}{dt} = -0.40$",
            color=alt_color, fontsize=10, fontfamily="serif", fontstyle="italic")

    style_axes(ax, (-1.0, 19.5), (-3.0, 40),
               xticks=[2, 4, 6, 10, 15],
               yticks=[6, 10, 20, 30],
               xlabel="$x$ (thousand units / week)", ylabel="$p$ (£ / unit)")
    ax.set_yticklabels(["$6$", "$10$", "$20$", "$30$"])
    save(fig, "ma0-4a-5.png")


def main():
    fig_circle_tangents()
    fig_isoquant()
    fig_folium()
    fig_ellipse_motion()
    fig_demand_curve()


if __name__ == "__main__":
    main()

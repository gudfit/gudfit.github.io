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
    r_opt = 28 / np.pi   # maximizer (~8.91)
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


def fig_product_rectangle():
    """Geometric rectangle interpretation of the product rule:
    a rectangle of sides f and g is enlarged by df and dg; the change
    in area decomposes into f*dg + g*df + df*dg."""
    fig, ax = plt.subplots(figsize=(6.0, 5.2))
    ax.set_aspect("equal")
    ax.axis("off")

    f, g = 3.4, 2.4
    df, dg = 0.9, 0.7
    x0, y0 = 0.5, 0.5

    # Inner rectangle f x g
    ax.fill([x0, x0 + f, x0 + f, x0],
            [y0, y0, y0 + g, y0 + g],
            color=alt_color, alpha=0.18, zorder=1)
    # f * dg strip (top)
    ax.fill([x0, x0 + f, x0 + f, x0],
            [y0 + g, y0 + g, y0 + g + dg, y0 + g + dg],
            color=pt_color, alpha=0.22, zorder=1)
    # g * df strip (right)
    ax.fill([x0 + f, x0 + f + df, x0 + f + df, x0 + f],
            [y0, y0, y0 + g, y0 + g],
            color=pt_color, alpha=0.22, zorder=1)
    # df * dg corner
    ax.fill([x0 + f, x0 + f + df, x0 + f + df, x0 + f],
            [y0 + g, y0 + g, y0 + g + dg, y0 + g + dg],
            color=text_color, alpha=0.35, zorder=1)

    # Outer rectangle
    for seg in [
        ([x0, x0 + f + df], [y0, y0]),
        ([x0, x0 + f + df], [y0 + g + dg, y0 + g + dg]),
        ([x0, x0], [y0, y0 + g + dg]),
        ([x0 + f + df, x0 + f + df], [y0, y0 + g + dg]),
    ]:
        ax.plot(seg[0], seg[1], color=bar_color, lw=1.4)
    # Inner rectangle border
    for seg in [
        ([x0, x0 + f], [y0 + g, y0 + g]),
        ([x0 + f, x0 + f], [y0, y0 + g]),
    ]:
        ax.plot(seg[0], seg[1], color=bar_color, lw=1.0, linestyle="--")

    # Labels for sides
    ax.text(x0 + f / 2, y0 - 0.22, "$f(x)$", ha="center", va="top",
            color=alt_color, fontsize=12, fontfamily="serif")
    ax.text(x0 + f + df / 2, y0 - 0.22, r"$\Delta f$", ha="center", va="top",
            color=pt_color, fontsize=11, fontfamily="serif")
    ax.text(x0 - 0.18, y0 + g / 2, "$g(x)$", ha="right", va="center",
            color=alt_color, fontsize=12, fontfamily="serif")
    ax.text(x0 - 0.18, y0 + g + dg / 2, r"$\Delta g$", ha="right", va="center",
            color=pt_color, fontsize=11, fontfamily="serif")

    # Cell labels
    ax.text(x0 + f / 2, y0 + g / 2, "$f g$", ha="center", va="center",
            color=alt_color, fontsize=14, fontfamily="serif", fontstyle="italic")
    ax.text(x0 + f / 2, y0 + g + dg / 2, r"$f \, \Delta g$", ha="center", va="center",
            color=pt_color, fontsize=11, fontfamily="serif", fontstyle="italic")
    ax.text(x0 + f + df / 2, y0 + g / 2, r"$g \, \Delta f$", ha="center", va="center",
            color=pt_color, fontsize=11, fontfamily="serif", fontstyle="italic", rotation=90)
    ax.text(x0 + f + df / 2, y0 + g + dg / 2, r"$\Delta f \Delta g$",
            ha="center", va="center",
            color=text_color, fontsize=8, fontfamily="serif", fontstyle="italic")

    ax.set_xlim(-0.4, x0 + f + df + 0.6)
    ax.set_ylim(-0.4, y0 + g + dg + 0.6)
    save(fig, "ma0-4-8.png")


def fig_revenue_product():
    """Two factor curves p(t), q(t) and their product R(t) = p(t)q(t)
    over a shift, illustrating that R'(t) is not p'(t)q'(t)."""
    p = lambda t: 12 - 0.05 * t**2
    q = lambda t: 100 + 4 * t
    R = lambda t: p(t) * q(t)

    fig, ax = plt.subplots(figsize=(7.0, 5.0))
    ts = np.linspace(0, 6, 400)

    # Scaled to share a single panel: plot p(t), q(t)/10, R(t)/100
    ax.plot(ts, p(ts), color=alt_color, lw=2.2,
            label=r"$p(t)$  (£/unit)".replace("\\u00a3", "£"))
    ax.plot(ts, q(ts) / 10, color=bar_color, lw=2.2, linestyle="--",
            label=r"$q(t)/10$  (units)")
    ax.plot(ts, R(ts) / 100, color=pt_color, lw=2.4,
            label=r"$R(t)/100$")

    # Mark t = 2
    t0 = 2.0
    for fn, col in [(p, alt_color), (lambda x: q(x) / 10, bar_color),
                    (lambda x: R(x) / 100, pt_color)]:
        ax.plot([t0], [fn(t0)], "o", color=col, markersize=6, zorder=5)
    ax.axvline(t0, color=text_color, lw=0.9, linestyle=":")

    ax.text(t0 + 0.08, 2.0, "$t = 2$", color=text_color, fontsize=10,
            fontfamily="serif", fontstyle="italic")

    style_axes(ax, (-0.2, 7.0), (-1.5, 19),
               xticks=[1, 2, 3, 4, 5, 6], yticks=[5, 10, 15],
               xlabel="$t$ (hr)", ylabel="")
    ax.legend(loc="upper left", fontsize=9, frameon=False,
              labelcolor=text_color)
    save(fig, "ma0-4-9.png")


def fig_drug_concentration():
    """C(t) = (3t+1)^2 (2 - t) on [0, 2]; max at t = 11/9."""
    C = lambda t: (3 * t + 1) ** 2 * (2 - t)
    t_max = 11 / 9
    C_max = C(t_max)

    fig, ax = plt.subplots(figsize=(6.5, 5.0))
    ts = np.linspace(0, 2, 400)
    ax.plot(ts, C(ts), color=pt_color, lw=2.4)

    draw_point(ax, t_max, C_max)
    ax.plot([t_max, t_max], [0, C_max], color=bar_color, lw=1.0, linestyle=":")
    ax.plot([0, t_max], [C_max, C_max], color=bar_color, lw=1.0, linestyle=":")
    ax.text(t_max + 0.05, C_max + 0.8,
            r"$\left(\dfrac{11}{9},\ \dfrac{1372}{81}\right)$",
            color=text_color, fontsize=10, fontfamily="serif", fontstyle="italic")

    # Endpoint values
    draw_point(ax, 0, C(0))
    ax.text(0.06, C(0) + 0.9, "$(0,\\ 2)$", color=alt_color,
            fontsize=10, fontfamily="serif")
    draw_point(ax, 2, 0)
    ax.text(1.78, 1.0, "$(2,\\ 0)$", color=alt_color,
            fontsize=10, fontfamily="serif")

    style_axes(ax, (-0.1, 2.3), (-1.5, 21),
               xticks=[0.5, 1, 1.5, 2], yticks=[2, 5, 10, 15, 20],
               xlabel="$t$ (hr)", ylabel="$C$")
    ax.set_xticklabels(["$0.5$", "$1$", "$1.5$", "$2$"])
    save(fig, "ma0-4-10.png")


def fig_ac_mc_intersection():
    """Average cost AC(x) = C(x)/x and marginal cost MC(x) = C'(x)
    intersect exactly at the minimum of AC. Concrete: C(x) = x^2 + 16x + 100,
    so AC(x) = x + 16 + 100/x and MC(x) = 2x + 16. Both equal 36 at x = 10."""
    AC = lambda x: x + 16 + 100 / x
    MC = lambda x: 2 * x + 16

    fig, ax = plt.subplots(figsize=(6.6, 5.0))
    xs = np.linspace(2.5, 26, 700)
    ax.plot(xs, AC(xs), color=pt_color, lw=2.4, label="$AC(x)$")
    ax.plot(xs, MC(xs), color=alt_color, lw=2.2, label="$MC(x)$")

    # Intersection at (10, 36)
    draw_point(ax, 10, 36)
    ax.plot([10, 10], [0, 36], color=bar_color, lw=1.0, linestyle=":")
    ax.plot([0, 10], [36, 36], color=bar_color, lw=1.0, linestyle=":")
    ax.text(10.5, 33, "$AC = MC = 36$", color=text_color, fontsize=10,
            fontfamily="serif", fontstyle="italic")

    style_axes(ax, (-0.5, 28), (-3, 70),
               xticks=[5, 10, 15, 20, 25],
               yticks=[16, 36, 50, 60],
               xlabel="$x$", ylabel="")
    ax.set_yticklabels(["$16$", "$36$", "$50$", "$60$"])
    ax.legend(loc="upper left", fontsize=10, frameon=False,
              labelcolor=text_color)
    save(fig, "ma0-4-11.png")


def fig_roi_curve():
    """R(t) = 50 t / (t^2 + 25). Maximum at t = 5, R = 5."""
    R = lambda t: 50 * t / (t**2 + 25)

    fig, ax = plt.subplots(figsize=(6.5, 4.6))
    ts = np.linspace(0, 24, 700)
    ax.plot(ts, R(ts), color=pt_color, lw=2.4)

    # Max at (5, 5)
    draw_point(ax, 5, 5)
    ax.plot([5, 5], [0, 5], color=bar_color, lw=1.0, linestyle=":")
    ax.plot([0, 5], [5, 5], color=bar_color, lw=1.0, linestyle=":")
    ax.text(5.4, 4.55, "$(5,\\ 5)$", color=text_color, fontsize=10,
            fontfamily="serif", fontstyle="italic")

    style_axes(ax, (-0.5, 26), (-0.6, 6.5),
               xticks=[5, 10, 15, 20, 25],
               yticks=[1, 2, 3, 4, 5],
               xlabel="$t$ (months)", ylabel="$R$")
    save(fig, "ma0-4-12.png")


def fig_chain_cascade():
    """Two-panel diagram showing u = g(x) on the left with tangent slope du/dx,
    and y = f(u) on the right with tangent slope dy/du. The composed rate
    dy/dx multiplies the two slopes."""
    fig, axes = plt.subplots(1, 2, figsize=(9.6, 4.4))

    # Left panel: u = g(x) = x^2 + 1; at x = 1, u = 2, slope = 2
    ax = axes[0]
    g = lambda x: x**2 + 1
    xs = np.linspace(0, 2.4, 200)
    ax.plot(xs, g(xs), color=pt_color, lw=2.4)
    # tangent at x = 1: u = 2 + 2(x-1) = 2x
    xt = np.linspace(0.2, 1.85, 50)
    ax.plot(xt, 2 * xt, color=alt_color, lw=1.6, linestyle="--")
    draw_point(ax, 1, 2)
    ax.text(1.1, 1.55, "$(1,\\ 2)$", color=text_color, fontsize=10,
            fontfamily="serif", fontstyle="italic")
    ax.text(1.6, 2.2, r"slope $= \dfrac{du}{dx} = 2$",
            color=alt_color, fontsize=10, fontfamily="serif", fontstyle="italic")
    ax.set_title(r"$u = g(x) = x^2 + 1$", color=text_color,
                 fontfamily="serif", fontsize=12)
    style_axes(ax, (-0.2, 2.6), (-0.5, 7.5),
               xticks=[1, 2], yticks=[2, 5],
               xlabel="$x$", ylabel="$u$")

    # Right panel: y = f(u) = u^3; at u = 2, y = 8, slope = 12
    ax = axes[1]
    f = lambda u: u**3
    us = np.linspace(0, 2.6, 200)
    ax.plot(us, f(us), color=pt_color, lw=2.4)
    # tangent at u = 2: y = 8 + 12(u - 2) = 12u - 16
    ut = np.linspace(1.55, 2.45, 50)
    ax.plot(ut, 12 * ut - 16, color=alt_color, lw=1.6, linestyle="--")
    draw_point(ax, 2, 8)
    ax.text(1.55, 7.0, "$(2,\\ 8)$", color=text_color, fontsize=10,
            fontfamily="serif", fontstyle="italic")
    ax.text(0.55, 13, r"slope $= \dfrac{dy}{du} = 12$",
            color=alt_color, fontsize=10, fontfamily="serif", fontstyle="italic")
    ax.set_title(r"$y = f(u) = u^3$", color=text_color,
                 fontfamily="serif", fontsize=12)
    style_axes(ax, (-0.2, 2.85), (-1.5, 18),
               xticks=[1, 2], yticks=[5, 8, 15],
               xlabel="$u$", ylabel="$y$")
    ax.set_yticklabels(["$5$", "$8$", "$15$"])

    fig.text(0.5, -0.02,
             r"$\dfrac{dy}{dx} = \dfrac{dy}{du}\,\dfrac{du}{dx} = 12 \cdot 2 = 24$"
             "  at  $x = 1$",
             ha="center", color=text_color, fontsize=12,
             fontfamily="serif", fontstyle="italic")

    fig.tight_layout()
    save(fig, "ma0-4-13.png")


def fig_calculator_revenue():
    """R(x) = -0.002 x^2 + 86 x for x in [0, 43000]. Mark x = 6000 with
    tangent slope dR/dx = 62 (so dR/dt = 62 * 200 = 12400 when dx/dt = 200)."""
    R = lambda x: -0.002 * x**2 + 86 * x

    fig, ax = plt.subplots(figsize=(7.0, 4.8))
    xs = np.linspace(0, 43000, 800)
    ax.plot(xs, R(xs) / 1000, color=pt_color, lw=2.4)

    x0 = 6000
    y0 = R(x0) / 1000  # = (444000) / 1000 = 444
    # tangent: y = y0 + 62 * (x - x0)/1000  in scaled units
    xt = np.linspace(x0 - 6000, x0 + 7500, 50)
    yt = (R(x0) + 62 * (xt - x0)) / 1000
    ax.plot(xt, yt, color=alt_color, lw=1.6, linestyle="--")

    draw_point(ax, x0, y0)
    ax.plot([x0, x0], [0, y0], color=bar_color, lw=1.0, linestyle=":")
    ax.text(x0 + 700, y0 - 100,
            r"$x = 6000,\ R = \pounds 444\,000$".replace(r"\pounds", "£"),
            color=text_color, fontsize=10, fontfamily="serif", fontstyle="italic")
    ax.text(13000, 250, r"slope $\dfrac{dR}{dx} = 62$ per unit",
            color=alt_color, fontsize=10, fontfamily="serif", fontstyle="italic")

    style_axes(ax, (-1500, 46000), (-50, 1000),
               xticks=[10000, 20000, 30000, 40000],
               yticks=[200, 400, 600, 800],
               xlabel="$x$ (units)", ylabel="$R$ ($\\times 1000$ pounds)")
    ax.set_xticklabels(["$10^4$", "$2\\!\\times\\!10^4$", "$3\\!\\times\\!10^4$", "$4\\!\\times\\!10^4$"])
    save(fig, "ma0-4-14.png")


def main():
    fig_asymptote_curve()
    fig_cubic_extrema()
    fig_ball_height()
    fig_garden_diagram()
    fig_area_parabola()
    fig_cost_curve()
    fig_volume_curve()
    fig_product_rectangle()
    fig_revenue_product()
    fig_drug_concentration()
    fig_ac_mc_intersection()
    fig_roi_curve()
    fig_chain_cascade()
    fig_calculator_revenue()


if __name__ == "__main__":
    main()

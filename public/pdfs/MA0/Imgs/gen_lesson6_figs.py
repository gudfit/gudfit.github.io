"""Generate MA0 Lesson 6 figures for continuous compound interest."""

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


def fig_compounding_convergence():
    """Balance after 1 year on £1000 at 6%, as compounding frequency m grows.

    A log-x scatter of P(1 + r/m)^m for m = 1, 2, 4, 12, 52, 360, 8760, 525600,
    with horizontal asymptote at P e^{r} = 1000 e^{0.06} ≈ 1061.84.
    """
    fig, ax = plt.subplots(figsize=(6.8, 4.6))

    P, r = 1000.0, 0.06
    ms = np.array([1, 2, 4, 12, 52, 360, 8760, 525600])
    balances = P * (1 + r / ms) ** ms
    xs = np.log10(ms)

    asymp = P * np.exp(r)

    # Connecting curve (smooth interpolation across the same range)
    m_smooth = np.logspace(0.0, np.log10(ms[-1]), 400)
    bal_smooth = P * (1 + r / m_smooth) ** m_smooth
    ax.plot(np.log10(m_smooth), bal_smooth, color=curve_color, lw=1.8, alpha=0.85)
    ax.plot(xs, balances, "o", color=accent_color, markersize=6, zorder=5)

    # Horizontal asymptote
    ax.axhline(asymp, color=soft_color, lw=1.2, linestyle="--")
    ax.text(np.log10(ms[-1]) - 1.2, asymp + 0.18,
            r"$P\,e^{r}\approx 1061.84$",
            color=soft_color, fontsize=10, fontfamily="serif", fontstyle="italic")

    # Annotate selected m values
    annotations = {
        0: ("$m=1$", 0.05, -0.18),
        2: ("$m=4$", 0.05, -0.18),
        3: ("$m=12$", 0.05, -0.20),
        5: ("$m=360$", 0.05, -0.20),
        7: ("$m=525\\,600$", -0.85, -0.22),
    }
    for idx, (lab, dx, dy) in annotations.items():
        x, y = xs[idx], balances[idx]
        ax.text(x + dx, y + dy, lab, color=text_color, fontsize=9,
                fontfamily="serif")

    # Custom axis styling — y range does not include zero, so we cannot use
    # spines at "zero". Use a plain bordered axis instead.
    ax.set_xlim(-0.4, 6.2)
    ax.set_ylim(1059.6, 1062.4)
    for side in ("top", "right"):
        ax.spines[side].set_visible(False)
    for side in ("left", "bottom"):
        ax.spines[side].set_color(axis_color)
        ax.spines[side].set_linewidth(1.2)
    ax.set_xticks([0, 2, 4, 6])
    ax.set_yticks([1060.0, asymp, 1062.0])
    ax.set_yticklabels([r"$1060$", r"$Pe^{r}$", r"$1062$"])
    ax.tick_params(colors=text_color, labelsize=9)
    for label in ax.get_xticklabels() + ax.get_yticklabels():
        label.set_fontfamily("serif")
    ax.set_xlabel(r"$\log_{10} m$", color=text_color, fontsize=11,
                  fontfamily="serif", fontstyle="italic")
    ax.set_ylabel(r"balance after 1 year (£)", color=text_color, fontsize=11,
                  fontfamily="serif", fontstyle="italic")
    save(fig, "ma0-6-1.png")


def fig_one_plus_h_to_one_over_h():
    """y = (1 + h)^{1/h} for h in (-0.4, 1.5), with horizontal y = e and a hole at h = 0."""
    fig, ax = plt.subplots(figsize=(6.6, 4.6))

    h_left = np.linspace(-0.40, -0.005, 400)
    h_right = np.linspace(0.005, 1.5, 400)
    f_left = (1.0 + h_left) ** (1.0 / h_left)
    f_right = (1.0 + h_right) ** (1.0 / h_right)

    ax.plot(h_left, f_left, color=curve_color, lw=2.2)
    ax.plot(h_right, f_right, color=curve_color, lw=2.2)

    # Horizontal line y = e
    ax.axhline(np.e, color=accent_color, lw=1.2, linestyle="--")
    ax.text(1.05, np.e + 0.06, "$y = e$", color=accent_color, fontsize=11,
            fontfamily="serif", fontstyle="italic")

    # Hollow circle at the limit point (0, e)
    ax.plot(0.0, np.e, "o", markerfacecolor="white",
            markeredgecolor=accent_color, markersize=7, zorder=6)

    # A few sample values
    for h_val in [-0.2, 0.2, 0.5, 1.0]:
        y_val = (1.0 + h_val) ** (1.0 / h_val)
        mark_point(ax, h_val, y_val, size=4, color=soft_color)

    ax.text(0.55, 2.1, "$y = (1+h)^{1/h}$", color=curve_color,
            fontsize=11, fontfamily="serif")

    style_axes(ax, (-0.55, 1.7), (1.6, 4.0),
               xticks=[-0.4, -0.2, 0.5, 1.0, 1.5], yticks=[2, np.e, 3, 4],
               xlabel="$h$", ylabel="$y$")
    ax.set_yticklabels([r"$2$", r"$e$", r"$3$", r"$4$"])
    save(fig, "ma0-6-2.png")


def fig_continuous_account_with_tangent():
    """A(t) = P e^{r t} for P = 1000, r = 0.05, with tangents at t = 0 and t = 10."""
    fig, ax = plt.subplots(figsize=(6.8, 4.8))

    P, r = 1000.0, 0.05
    ts = np.linspace(0.0, 18.0, 600)
    A = P * np.exp(r * ts)
    ax.plot(ts, A, color=curve_color, lw=2.4)

    # Tangent at t = 0: slope = rP, passes through (0, P)
    tan_t0 = np.linspace(-0.5, 5.5, 60)
    tan_y0 = P + r * P * tan_t0
    ax.plot(tan_t0, tan_y0, color=accent_color, lw=1.6, linestyle="--")
    ax.text(4.6, P + r * P * 4.6 - 110, "slope $= r P$",
            color=accent_color, fontsize=10, fontfamily="serif",
            fontstyle="italic")

    # Tangent at t = 10: slope = r * A(10)
    t1 = 10.0
    A1 = P * np.exp(r * t1)
    tan_t1 = np.linspace(t1 - 3.0, t1 + 3.5, 60)
    tan_y1 = A1 + r * A1 * (tan_t1 - t1)
    ax.plot(tan_t1, tan_y1, color=soft_color, lw=1.6, linestyle="--")
    ax.text(t1 + 1.4, A1 + r * A1 * 3.5 - 100, "slope $= r\\,A(10)$",
            color=soft_color, fontsize=10, fontfamily="serif",
            fontstyle="italic")

    mark_point(ax, 0, P, label="$(0,\\,P)$", dx=-1.4, dy=120, size=5)
    mark_point(ax, t1, A1, size=5, color=soft_color)
    ax.text(t1 - 1.6, A1 + 130, r"$(10,\,A(10))$",
            color=soft_color, fontsize=10, fontfamily="serif")

    ax.text(13.5, 1700, "$A(t) = P\\,e^{r t}$", color=curve_color,
            fontsize=12, fontfamily="serif")

    style_axes(ax, (-0.6, 19.5), (-220, 2700),
               xticks=[0, 5, 10, 15], yticks=[P, A1],
               xlabel="$t$ (years)", ylabel="balance (£)")
    ax.set_yticklabels([r"$P$", r"$A(10)$"])
    save(fig, "ma0-6-3.png")


def fig_present_value():
    """Present-value diagram: exponential curve from (0, P) to (T, A) with
    forward arrow above (compound) and backward arrow below (discount).
    """
    fig, ax = plt.subplots(figsize=(6.8, 4.8))

    r = 0.10
    T = 5.0
    P = 1.0
    A = P * np.exp(r * T)

    ts = np.linspace(0.0, T, 400)
    Ats = P * np.exp(r * ts)
    ax.plot(ts, Ats, color=curve_color, lw=2.4)

    # Mark endpoints
    mark_point(ax, 0, P, size=6, color=accent_color)
    mark_point(ax, T, A, size=6, color=accent_color)

    # Dashed reference lines
    ax.plot([T, T], [0, A], color=text_color, lw=0.8, linestyle=":", alpha=0.7)
    ax.plot([0, T], [A, A], color=text_color, lw=0.8, linestyle=":", alpha=0.7)

    # Endpoint labels
    ax.text(0.12, P + 0.04, r"$(0,\,P)$", color=accent_color, fontsize=10,
            fontfamily="serif")
    ax.text(T + 0.10, A, r"$(T,\,A) = (T,\,Pe^{rT})$", color=accent_color,
            fontsize=10, fontfamily="serif", va="center")

    # Two directional arrows along the t-axis, above and below
    # Forward arrow (along x-axis, top)
    ax.annotate("", xy=(T - 0.05, A + 0.32), xytext=(0.05, A + 0.32),
                arrowprops=dict(arrowstyle="->", color=curve_color, lw=1.4))
    ax.text(T / 2 - 1.4, A + 0.40, r"compound: $A = P e^{r T}$",
            color=curve_color, fontsize=10, fontfamily="serif",
            fontstyle="italic")

    # Reverse arrow (along x-axis, bottom)
    ax.annotate("", xy=(0.05, -0.18), xytext=(T - 0.05, -0.18),
                arrowprops=dict(arrowstyle="->", color=soft_color, lw=1.4))
    ax.text(T / 2 - 1.4, -0.27, r"discount: $P = A e^{-r T}$",
            color=soft_color, fontsize=10, fontfamily="serif",
            fontstyle="italic")

    ax.text(T - 0.5, P * np.exp(r * (T - 0.5)) + 0.10,
            r"$A(t) = P e^{r t}$", color=curve_color,
            fontsize=11, fontfamily="serif", va="bottom")

    style_axes(ax, (-0.7, T + 2.1), (-0.30, A + 0.55),
               xticks=[0, T], yticks=[P, A],
               xlabel="$t$", ylabel="balance")
    ax.set_xticklabels([r"$0$", r"$T$"])
    ax.set_yticklabels([r"$P$", r"$A$"])
    save(fig, "ma0-6-4.png")


def main():
    fig_compounding_convergence()
    fig_one_plus_h_to_one_over_h()
    fig_continuous_account_with_tangent()
    fig_present_value()


if __name__ == "__main__":
    main()

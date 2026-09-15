"""Generate MA0 Recitation 6 figures: elasticity, bounded growth, and logistic curves."""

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


def style_axes(ax, xlim, ylim, xlabel=None, ylabel=None):
    ax.spines["left"].set_color(axis_color)
    ax.spines["bottom"].set_color(axis_color)
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)
    ax.tick_params(colors=text_color, labelsize=9)
    for label in ax.get_xticklabels() + ax.get_yticklabels():
        label.set_fontfamily("serif")
    ax.set_xlim(xlim)
    ax.set_ylim(ylim)
    if xlabel:
        ax.set_xlabel(xlabel, color=text_color, fontfamily="serif", fontsize=11)
    if ylabel:
        ax.set_ylabel(ylabel, color=text_color, fontfamily="serif", fontsize=11, rotation=0, labelpad=10)


def fig_demand_revenue():
    """Demand q = 100 - 2p and revenue R = p(100 - 2p), with the unit-elastic price p = 25 marked."""
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(8.6, 3.8))

    p = np.linspace(0, 50, 400)
    q = 100 - 2 * p
    R = p * (100 - 2 * p)

    style_axes(ax1, (-2, 52), (-8, 110), xlabel="$p$", ylabel="$q$")
    ax1.plot(p, q, color=curve_color, lw=2.0)
    ax1.plot([25, 25], [0, 50], color=soft_color, lw=1.1, linestyle="--")
    ax1.plot(25, 50, "o", color=accent_color, markersize=5)
    ax1.text(25.6, 52, "$p=25$", color=text_color, fontsize=9.5, fontfamily="serif")
    ax1.text(10.5, 78, "elastic", color=text_color, fontsize=10,
             fontfamily="serif", fontstyle="italic", ha="center")
    ax1.text(38, 28, "inelastic", color=text_color, fontsize=10,
             fontfamily="serif", fontstyle="italic", ha="center")
    ax1.set_title("Demand $q = 100 - 2p$", color=text_color, fontfamily="serif", fontsize=11)

    style_axes(ax2, (-2, 52), (-90, 1500), xlabel="$p$", ylabel="$R$")
    ax2.plot(p, R, color=curve_color, lw=2.0)
    ax2.plot([25, 25], [0, 1250], color=soft_color, lw=1.1, linestyle="--")
    ax2.plot(25, 1250, "o", color=accent_color, markersize=5)
    ax2.text(25, 1330, "$(25,\\,1250)$", color=text_color, fontsize=9.5,
             fontfamily="serif", ha="center")
    ax2.text(11.5, 850, "revenue\nrising", color=text_color, fontsize=9,
             fontfamily="serif", fontstyle="italic", ha="center")
    ax2.text(38, 850, "revenue\nfalling", color=text_color, fontsize=9,
             fontfamily="serif", fontstyle="italic", ha="center")
    ax2.set_title("Revenue $R = p\\,(100 - 2p)$", color=text_color, fontfamily="serif", fontsize=11)

    plt.tight_layout()
    save(fig, "ma0-r6-1.png")


def fig_bounded_growth():
    """y = M(1 - e^{-kt}) starting at zero and approaching M from below."""
    fig, ax = plt.subplots(figsize=(7.0, 3.8))

    M = 1.0
    k = 0.7
    t = np.linspace(0, 7, 400)
    y = M * (1 - np.exp(-k * t))

    style_axes(ax, (-0.3, 7.6), (-0.08, 1.22), xlabel="$t$", ylabel="$y$")
    ax.plot(t, y, color=curve_color, lw=2.0)
    ax.axhline(M, color=soft_color, lw=1.2, linestyle="--")
    ax.text(7.65, M, "$M$", color=text_color, fontsize=11, fontfamily="serif", va="center")

    # Tangent at t = 0 has slope kM; meets the line y = M at t = 1/k.
    t_meet = 1.0 / k
    ax.plot([0, t_meet], [0, M], color=accent_color, lw=1.1, linestyle=":")
    ax.plot(t_meet, M, "o", color=accent_color, markersize=4)
    ax.text(t_meet + 0.1, M - 0.1, "$t = 1/k$", color=text_color, fontsize=9.5, fontfamily="serif")

    ax.text(0.15, 1.08, "$y = M\\,(1 - e^{-kt})$", color=text_color, fontsize=10.5, fontfamily="serif")
    ax.text(0.15, -0.06, "$0$", color=text_color, fontsize=9, fontfamily="serif")

    plt.tight_layout()
    save(fig, "ma0-r6-2.png")


def fig_logistic():
    """y = M / (1 + B e^{-ct}) — the S-curve with inflection at y = M/2."""
    fig, ax = plt.subplots(figsize=(7.0, 3.8))

    M = 1.0
    B = 9.0
    c = 0.9
    t = np.linspace(0, 9, 400)
    y = M / (1 + B * np.exp(-c * t))

    t_inflect = np.log(B) / c

    style_axes(ax, (-0.3, 9.4), (-0.08, 1.22), xlabel="$t$", ylabel="$y$")
    ax.plot(t, y, color=curve_color, lw=2.0)
    ax.axhline(M, color=soft_color, lw=1.2, linestyle="--")
    ax.axhline(M / 2, color=accent_color, lw=0.9, linestyle=":")
    ax.plot(t_inflect, M / 2, "o", color=accent_color, markersize=5)
    ax.text(9.45, M, "$M$", color=text_color, fontsize=11, fontfamily="serif", va="center")
    ax.text(9.45, M / 2, "$M/2$", color=text_color, fontsize=10, fontfamily="serif", va="center")
    ax.text(t_inflect + 0.2, M / 2 - 0.10, "inflection", color=text_color, fontsize=9.5,
            fontfamily="serif", fontstyle="italic")
    ax.text(0.15, 1.08, "$y = \\dfrac{M}{1 + B\\,e^{-ct}}$", color=text_color, fontsize=10.5, fontfamily="serif")

    plt.tight_layout()
    save(fig, "ma0-r6-3.png")


def main():
    fig_demand_revenue()
    fig_bounded_growth()
    fig_logistic()


if __name__ == "__main__":
    main()

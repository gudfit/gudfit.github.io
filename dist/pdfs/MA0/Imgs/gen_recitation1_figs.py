"""Generate Recitation 1 figures: three discriminant cases and a parabola-line intersection."""

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np

OUT_DIR = '/home/crow/Documents/gudfit/public/pdfs/MA0/Imgs'

bar_color = '#8a8a8a'
text_color = '#b0b0b0'
pt_color = '#cc3333'
alt_color = '#3a6fa8'


def style_axes(ax, xlim, ylim):
    ax.set_xlim(*xlim)
    ax.set_ylim(*ylim)
    for side in ('top', 'right'):
        ax.spines[side].set_visible(False)
    for side in ('left', 'bottom'):
        ax.spines[side].set_color(bar_color)
        ax.spines[side].set_position('zero')
        ax.spines[side].set_linewidth(1.2)
    xticks = [t for t in range(int(np.ceil(xlim[0])), int(np.floor(xlim[1])) + 1) if t != 0]
    yticks = [t for t in range(int(np.ceil(ylim[0])), int(np.floor(ylim[1])) + 1) if t != 0]
    ax.set_xticks(xticks)
    ax.set_yticks(yticks)
    ax.tick_params(colors=text_color, labelsize=9)
    for lab in ax.get_xticklabels() + ax.get_yticklabels():
        lab.set_fontfamily('serif')
    ax.annotate('', xy=(xlim[1], 0), xytext=(xlim[1] - 0.01, 0),
                arrowprops=dict(arrowstyle='->', color=bar_color, lw=1.2))
    ax.annotate('', xy=(0, ylim[1]), xytext=(0, ylim[1] - 0.01),
                arrowprops=dict(arrowstyle='->', color=bar_color, lw=1.2))
    ax.text(xlim[1] + 0.08, -0.05, '$x$', color=text_color,
            fontsize=11, fontfamily='serif', va='top')
    ax.text(0.08, ylim[1] + 0.05, '$y$', color=text_color,
            fontsize=11, fontfamily='serif', va='bottom')


def save(fig, name):
    fig.savefig(f'{OUT_DIR}/{name}', dpi=180, bbox_inches='tight',
                transparent=True, pad_inches=0.2)
    plt.close(fig)
    print(f'Saved {name}')


def fig_discriminant_cases():
    fig, axes = plt.subplots(1, 3, figsize=(13.5, 4.4))

    ax = axes[0]
    x = np.linspace(-1.2, 3.2, 400)
    y = x ** 2 - 2 * x - 1
    ax.plot(x, y, color=pt_color, lw=2)
    r1, r2 = 1 - np.sqrt(2), 1 + np.sqrt(2)
    ax.plot([r1, r2], [0, 0], 'o', color=alt_color, markersize=7, zorder=3)
    ax.text(1.8, 3.2, r'$\Delta > 0$', color=pt_color, fontsize=13, fontfamily='serif')
    ax.text(-1.0, -2.5, 'two zeros', color=text_color, fontsize=10,
            fontfamily='serif', style='italic')
    style_axes(ax, (-1.6, 3.6), (-2.9, 4.6))

    ax = axes[1]
    x = np.linspace(-1.4, 3.4, 400)
    y = (x - 1) ** 2
    ax.plot(x, y, color=pt_color, lw=2)
    ax.plot(1, 0, 'o', color=alt_color, markersize=7, zorder=3)
    ax.text(1.8, 3.2, r'$\Delta = 0$', color=pt_color, fontsize=13, fontfamily='serif')
    ax.text(-1.2, -1.5, 'one repeated zero', color=text_color, fontsize=10,
            fontfamily='serif', style='italic')
    style_axes(ax, (-1.6, 3.6), (-2.0, 4.6))

    ax = axes[2]
    x = np.linspace(-2.2, 2.2, 400)
    y = x ** 2 + 1
    ax.plot(x, y, color=pt_color, lw=2)
    ax.text(0.9, 3.7, r'$\Delta < 0$', color=pt_color, fontsize=13, fontfamily='serif')
    ax.text(-2.0, -0.8, 'no real zero', color=text_color, fontsize=10,
            fontfamily='serif', style='italic')
    style_axes(ax, (-2.5, 2.5), (-1.2, 5.2))

    fig.subplots_adjust(wspace=0.32)
    save(fig, 'ma0-r1-1.png')


def fig_parabola_line_intersection():
    fig, ax = plt.subplots(figsize=(5.6, 5.2))
    x = np.linspace(-2.2, 2.6, 400)
    ax.plot(x, x ** 2 - 2, color=pt_color, lw=2)
    xl = np.linspace(-2.0, 2.6, 200)
    ax.plot(xl, xl, color=alt_color, lw=2)
    pts = [(-1, -1), (2, 2)]
    for (px, py) in pts:
        ax.plot(px, py, 'o', color='#1f1f1f', markersize=7, zorder=4,
                markerfacecolor=alt_color, markeredgecolor=pt_color, markeredgewidth=1.4)
    ax.annotate(r'$(-1,\,-1)$', xy=(-1, -1), xytext=(-2.0, -2.0),
                color=text_color, fontsize=10, fontfamily='serif',
                arrowprops=dict(arrowstyle='-', color=bar_color, lw=0.8))
    ax.annotate(r'$(2,\,2)$', xy=(2, 2), xytext=(0.7, 3.4),
                color=text_color, fontsize=10, fontfamily='serif',
                arrowprops=dict(arrowstyle='-', color=bar_color, lw=0.8))
    ax.text(-2.4, 4.0, r'$y = x^2 - 2$', color=pt_color, fontsize=12, fontfamily='serif')
    ax.text(2.0, 1.1, r'$y = x$', color=alt_color, fontsize=12, fontfamily='serif')
    style_axes(ax, (-2.7, 3.2), (-3.2, 5.4))
    save(fig, 'ma0-r1-2.png')


if __name__ == '__main__':
    fig_discriminant_cases()
    fig_parabola_line_intersection()

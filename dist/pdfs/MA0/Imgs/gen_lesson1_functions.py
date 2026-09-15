"""Generate Lesson 1 figures 3-7: parabola, linear, vertical shift, horizontal shift, piecewise."""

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


def fig_parabola():
    fig, ax = plt.subplots(figsize=(5.2, 4.6))
    x = np.linspace(-2.5, 2.5, 400)
    ax.plot(x, x ** 2, color=pt_color, lw=2)
    ax.plot(2, 4, 'o', color=pt_color, markersize=7, zorder=3)
    ax.plot([2, 2], [0, 4], '--', color=bar_color, lw=1)
    ax.plot([0, 2], [4, 4], '--', color=bar_color, lw=1)
    ax.text(2.3, 4.5, r'$y = x^2$', color=pt_color, fontsize=13, fontfamily='serif')
    style_axes(ax, (-3, 3.2), (-0.8, 6.2))
    save(fig, 'ma0-1-3.png')


def fig_linear():
    fig, ax = plt.subplots(figsize=(5.2, 4.6))
    x = np.linspace(-2, 2.5, 400)
    ax.plot(x, 2 * x + 1, color=pt_color, lw=2)
    ax.plot([0, 1], [1, 1], color=bar_color, lw=1.2, linestyle=':')
    ax.plot([1, 1], [1, 3], color=bar_color, lw=1.2, linestyle=':')
    ax.text(0.5, 0.45, r'run $1$', ha='center', color=text_color,
            fontsize=10, fontfamily='serif')
    ax.text(1.1, 2, r'rise $2$', va='center', color=text_color,
            fontsize=10, fontfamily='serif')
    ax.text(-1.7, -1.9, r'$y = 2x + 1$', color=pt_color, fontsize=13, fontfamily='serif')
    style_axes(ax, (-2.3, 3), (-3.5, 6.2))
    save(fig, 'ma0-1-4.png')


def fig_vshift():
    fig, ax = plt.subplots(figsize=(6, 5))
    x = np.linspace(-1.5, 2.5, 400)
    ax.plot(x, 2 * x + 1, color=pt_color, lw=2)
    ax.plot(x, 2 * x + 6, color=alt_color, lw=2)
    ax.annotate('', xy=(1, 8), xytext=(1, 3),
                arrowprops=dict(arrowstyle='->', color=bar_color, lw=1.4))
    ax.text(1.1, 5.4, r'$+5$', color=text_color, fontsize=12, fontfamily='serif')
    ax.text(1.9, 4.5, r'$f(x) = 2x + 1$', color=pt_color, fontsize=11, fontfamily='serif')
    ax.text(-1.4, 6.5, r'$g(x) = f(x) + 5$', color=alt_color, fontsize=11, fontfamily='serif')
    style_axes(ax, (-2, 3), (-3.2, 10))
    save(fig, 'ma0-1-5.png')


def fig_hshift():
    fig, ax = plt.subplots(figsize=(6, 5))
    x = np.linspace(-3, 2.3, 400)
    ax.plot(x, x ** 2, color=pt_color, lw=2)
    ax.plot(x, (x + 1) ** 2, color=alt_color, lw=2)
    ax.annotate('', xy=(-0.6, 2.5), xytext=(0.4, 2.5),
                arrowprops=dict(arrowstyle='->', color=bar_color, lw=1.4))
    ax.text(-0.1, 2.9, r'$-1$', color=text_color, fontsize=12,
            fontfamily='serif', ha='center')
    ax.text(1.6, 4, r'$f(x) = x^2$', color=pt_color, fontsize=11, fontfamily='serif')
    ax.text(-3.3, 4.5, r'$h(x) = f(x + 1)$', color=alt_color, fontsize=11, fontfamily='serif')
    style_axes(ax, (-3.5, 3), (-1, 7))
    save(fig, 'ma0-1-6.png')


def fig_piecewise():
    fig, ax = plt.subplots(figsize=(6, 5))
    x1 = np.linspace(-2, 1, 200)
    ax.plot(x1, -x1, color=pt_color, lw=2)
    ax.plot(1, -1, 'o', color=pt_color, markersize=7, zorder=3)
    x2 = np.linspace(1, 2.2, 200)
    ax.plot(x2, x2 ** 2, color=pt_color, lw=2)
    ax.plot(1, 1, 'o', markerfacecolor='white', markeredgecolor=pt_color,
            markersize=7, markeredgewidth=1.6, zorder=3)
    ax.text(-1.7, 2.0, r'$y = -x$', color=pt_color, fontsize=12, fontfamily='serif')
    ax.text(2.0, 3.2, r'$y = x^2$', color=pt_color, fontsize=12, fontfamily='serif')
    style_axes(ax, (-2.5, 3), (-1.7, 5.5))
    save(fig, 'ma0-1-7.png')


if __name__ == '__main__':
    fig_parabola()
    fig_linear()
    fig_vshift()
    fig_hshift()
    fig_piecewise()

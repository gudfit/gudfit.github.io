"""Generate Lesson 1 figures 8-9: reading a graph, and the vertical line test."""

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


def fig_reading_graph():
    fig, ax = plt.subplots(figsize=(6.8, 4.8))
    xs_pts = np.array([-3, -2, -0.5, 1, 2, 3, 4, 5], dtype=float)
    ys_pts = np.array([0.5, 1.0, 2.15, 2.5, 2.35, 2.0, 0.7, -0.6], dtype=float)
    try:
        from scipy.interpolate import PchipInterpolator
        interp = PchipInterpolator(xs_pts, ys_pts)
        x_plot = np.linspace(-3, 5, 600)
        y_plot = interp(x_plot)
    except ImportError:
        p = np.polyfit(xs_pts, ys_pts, 7)
        x_plot = np.linspace(-3, 5, 600)
        y_plot = np.polyval(p, x_plot)
    ax.plot(x_plot, y_plot, color=pt_color, lw=2)
    ax.plot([-3], [0.5], 'o', color=pt_color, markersize=7, zorder=3)
    ax.plot([5], [-0.6], 'o', color=pt_color, markersize=7, zorder=3)
    labelled = [(3, 2, r'(3,\,2)', 0.2, 0.22, 'left'),
                (-2, 1, r'(-2,\,1)', -0.2, 0.28, 'right')]
    for x0, y0, lab, dx, dy, ha in labelled:
        ax.plot(x0, y0, 'o', color=alt_color, markersize=7, zorder=4)
        ax.plot([x0, x0], [0, y0], color=bar_color, lw=1, linestyle='--')
        ax.plot([0, x0], [y0, y0], color=bar_color, lw=1, linestyle='--')
        ax.text(x0 + dx, y0 + dy, f'${lab}$', color=alt_color,
                fontsize=10, fontfamily='serif', ha=ha)
    style_axes(ax, (-4, 6), (-1.3, 3.2))
    save(fig, 'ma0-1-8.png')


def fig_vlt():
    fig, axes = plt.subplots(1, 3, figsize=(13, 4.2))

    ax = axes[0]
    x = np.linspace(0, 4, 300)
    ax.plot(x, np.sqrt(x), color=pt_color, lw=2)
    ax.plot([0], [0], 'o', color=pt_color, markersize=6, zorder=3)
    ax.axvline(1.8, color=alt_color, lw=1.2, linestyle='--')
    ax.plot(1.8, np.sqrt(1.8), 'o', color=alt_color, markersize=6, zorder=4)
    style_axes(ax, (-1.5, 4.5), (-1, 2.6))
    ax.text(1.5, -1.3, '(a)', ha='center', color=text_color,
            fontsize=12, fontfamily='serif')

    ax = axes[1]
    t = np.linspace(-1.6, 1.6, 400)
    xx = t ** 2 - 1
    yy = t * 1.3
    ax.plot(xx, yy, color=pt_color, lw=2)
    ax.axvline(0.5, color=alt_color, lw=1.2, linestyle='--')
    tf = np.sqrt(1.5)
    ax.plot([0.5, 0.5], [tf * 1.3, -tf * 1.3], 'o', color=alt_color,
            markersize=6, zorder=4)
    style_axes(ax, (-2, 2.5), (-2.7, 2.7))
    ax.text(0.25, -3.3, '(b)', ha='center', color=text_color,
            fontsize=12, fontfamily='serif')

    ax = axes[2]
    x1 = np.linspace(-3.2, -0.33, 300)
    x2 = np.linspace(0.33, 3.2, 300)
    ax.plot(x1, 1 / x1, color=pt_color, lw=2)
    ax.plot(x2, 1 / x2, color=pt_color, lw=2)
    ax.axvline(1.5, color=alt_color, lw=1.2, linestyle='--')
    ax.plot(1.5, 1 / 1.5, 'o', color=alt_color, markersize=6, zorder=4)
    style_axes(ax, (-3.5, 3.5), (-3.5, 3.5))
    ax.text(0, -4.3, '(c)', ha='center', color=text_color,
            fontsize=12, fontfamily='serif')

    fig.subplots_adjust(wspace=0.35)
    save(fig, 'ma0-1-9.png')


if __name__ == '__main__':
    fig_reading_graph()
    fig_vlt()

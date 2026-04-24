"""Generate Lesson 1 figures 10-12: sketch by plotting points (x^3 and 1/x), and domain/range projection."""

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np

OUT_DIR = '/home/crow/Documents/gudfit/public/pdfs/MA0/Imgs'

bar_color = '#8a8a8a'
text_color = '#b0b0b0'
pt_color = '#cc3333'
alt_color = '#3a6fa8'
shade_color = '#e09f5f'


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


def fig_cubic_plot():
    fig, ax = plt.subplots(figsize=(5.4, 5.6))
    x = np.linspace(-2.1, 2.1, 400)
    ax.plot(x, x ** 3, color=pt_color, lw=2)
    xs_pts = np.array([-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2])
    ys_pts = xs_pts ** 3
    ax.plot(xs_pts, ys_pts, 'o', color=alt_color, markersize=6, zorder=3)
    ax.text(1.4, 5.5, r'$y = x^3$', color=pt_color, fontsize=13, fontfamily='serif')
    style_axes(ax, (-2.7, 2.9), (-9, 9))
    save(fig, 'ma0-1-10.png')


def fig_reciprocal_plot():
    fig, ax = plt.subplots(figsize=(5.8, 5.2))
    x1 = np.linspace(-3.2, -0.28, 400)
    x2 = np.linspace(0.28, 3.2, 400)
    ax.plot(x1, 1 / x1, color=pt_color, lw=2)
    ax.plot(x2, 1 / x2, color=pt_color, lw=2)
    xs_pts = np.array([-3, -2, -1, -0.5, 0.5, 1, 2, 3], dtype=float)
    ys_pts = 1 / xs_pts
    ax.plot(xs_pts, ys_pts, 'o', color=alt_color, markersize=6, zorder=3)
    ax.text(1.2, 2.6, r'$y = \dfrac{1}{x}$', color=pt_color, fontsize=13, fontfamily='serif')
    style_axes(ax, (-3.7, 4), (-3.8, 3.8))
    save(fig, 'ma0-1-11.png')


def fig_domain_range_projection():
    fig, ax = plt.subplots(figsize=(7, 5.2))
    x = np.linspace(-2, 4, 400)
    y = 1.75 + 1.15 * np.sin((x - 0.3) * np.pi / 3.5)
    y_min = float(np.min(y))
    y_max = float(np.max(y))
    x_at_ymax = float(x[int(np.argmax(y))])
    x_at_ymin = float(x[int(np.argmin(y))])

    ax.plot(x, y, color=pt_color, lw=2)
    ax.plot([-2, 4], [y[0], y[-1]], 'o', color=pt_color, markersize=7, zorder=3)

    ax.plot([-2, 4], [0, 0], color=shade_color, lw=6,
            solid_capstyle='butt', zorder=5)
    ax.plot([0, 0], [y_min, y_max], color=shade_color, lw=6,
            solid_capstyle='butt', zorder=5)

    for xi in [-2, 4]:
        yi = 1.75 + 1.15 * np.sin((xi - 0.3) * np.pi / 3.5)
        ax.plot([xi, xi], [0, yi], color=bar_color, lw=0.8,
                linestyle=':', alpha=0.65)
    ax.plot([x_at_ymax, 0], [y_max, y_max], color=bar_color, lw=0.8,
            linestyle=':', alpha=0.65)
    ax.plot([x_at_ymin, 0], [y_min, y_min], color=bar_color, lw=0.8,
            linestyle=':', alpha=0.65)

    ax.text(1, -0.6, 'domain', ha='center', color=shade_color,
            fontsize=12, fontfamily='serif', style='italic')
    ax.text(-0.55, (y_min + y_max) / 2, 'range', ha='right', va='center',
            color=shade_color, fontsize=12, fontfamily='serif',
            style='italic', rotation=90)

    style_axes(ax, (-3, 5), (-1.3, 4))
    save(fig, 'ma0-1-12.png')


if __name__ == '__main__':
    fig_cubic_plot()
    fig_reciprocal_plot()
    fig_domain_range_projection()

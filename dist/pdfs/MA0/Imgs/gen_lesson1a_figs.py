"""Generate Lesson 1a (MA0) figures: vertical line, general-form line, intercepts, cost, piecewise jump."""

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np

OUT_DIR = '/home/crow/Documents/gudfit/public/pdfs/MA0/Imgs'

bar_color = '#8a8a8a'
text_color = '#b0b0b0'
pt_color = '#cc3333'
alt_color = '#3a6fa8'


def style_axes(ax, xlim, ylim, xticks=None, yticks=None):
    ax.set_xlim(*xlim)
    ax.set_ylim(*ylim)
    for side in ('top', 'right'):
        ax.spines[side].set_visible(False)
    for side in ('left', 'bottom'):
        ax.spines[side].set_color(bar_color)
        ax.spines[side].set_position('zero')
        ax.spines[side].set_linewidth(1.2)
    if xticks is None:
        xticks = [t for t in range(int(np.ceil(xlim[0])), int(np.floor(xlim[1])) + 1) if t != 0]
    if yticks is None:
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


def fig_vertical_line():
    fig, ax = plt.subplots(figsize=(5.2, 4.6))
    a = 2
    ys = np.linspace(-3, 3.8, 200)
    ax.plot([a] * len(ys), ys, color=pt_color, lw=2)
    # dashed vertical test line coincides with curve — instead show two sample hits
    ax.plot([a, a], [1.2, 1.2], 'o', color=alt_color, markersize=6, zorder=3)
    ax.plot([a, a], [-0.8, -0.8], 'o', color=alt_color, markersize=6, zorder=3)
    ax.text(a + 0.15, 1.3, r'$(a, y_1)$', color=alt_color,
            fontsize=11, fontfamily='serif')
    ax.text(a + 0.15, -0.95, r'$(a, y_2)$', color=alt_color,
            fontsize=11, fontfamily='serif')
    ax.text(a + 0.15, 3.3, r'$x = a$', color=pt_color,
            fontsize=12, fontfamily='serif')
    ax.text(a, -0.45, r'$a$', color=text_color,
            fontsize=11, fontfamily='serif', ha='center', va='top')
    style_axes(ax, (-2.3, 4.6), (-3.2, 4.5),
               xticks=[-2, -1, 1, 3, 4],
               yticks=[-3, -2, -1, 1, 2, 3, 4])
    save(fig, 'ma0-1a-1.png')


def fig_general_line():
    fig, ax = plt.subplots(figsize=(5.4, 4.8))
    x = np.linspace(-1.3, 2.6, 400)
    ax.plot(x, 3 * x - 2, color=pt_color, lw=2)
    pts = [(-1, -5), (0, -2), (1, 1), (2, 4)]
    for xi, yi in pts:
        ax.plot(xi, yi, 'o', color=alt_color, markersize=6, zorder=3)
    ax.text(1.8, 5.0, r'$3x - y = 2$', color=pt_color,
            fontsize=12, fontfamily='serif')
    style_axes(ax, (-2.1, 3.2), (-6.2, 6.2))
    save(fig, 'ma0-1a-2.png')


def fig_intercepts():
    fig, ax = plt.subplots(figsize=(5.4, 4.8))
    x = np.linspace(-3.5, 1.2, 400)
    ax.plot(x, 2 * x + 5, color=pt_color, lw=2)
    # y-intercept (0, 5)
    ax.plot(0, 5, 'o', color=alt_color, markersize=7, zorder=3)
    ax.text(0.2, 5.15, r'$(0,\,5)$', color=alt_color,
            fontsize=11, fontfamily='serif')
    # x-intercept (-5/2, 0)
    ax.plot(-2.5, 0, 'o', color=alt_color, markersize=7, zorder=3)
    ax.text(-2.5, -0.25, r'$(-\frac{5}{2},\,0)$', color=alt_color,
            fontsize=11, fontfamily='serif', ha='center', va='top')
    ax.text(-3.0, 3.2, r'$f(x) = 2x + 5$', color=pt_color,
            fontsize=12, fontfamily='serif')
    style_axes(ax, (-4.2, 2.0), (-2.5, 7.5))
    save(fig, 'ma0-1a-3.png')


def fig_cost():
    fig, ax = plt.subplots(figsize=(5.8, 4.8))
    x = np.linspace(0, 600, 400)
    ax.plot(x, 10000 + 25 * x, color=pt_color, lw=2)
    ax.plot(0, 10000, 'o', color=alt_color, markersize=7, zorder=3)
    ax.plot(500, 22500, 'o', color=alt_color, markersize=7, zorder=3)
    ax.plot([500, 500], [0, 22500], '--', color=bar_color, lw=1)
    ax.plot([0, 500], [22500, 22500], '--', color=bar_color, lw=1)
    ax.text(510, 22500, r'$(500,\,22{,}500)$', color=alt_color,
            fontsize=10, fontfamily='serif', va='center')
    ax.text(30, 10300, r'$(0,\,10{,}000)$', color=alt_color,
            fontsize=10, fontfamily='serif')
    ax.text(260, 14500, r'$C(x) = 10{,}000 + 25x$', color=pt_color,
            fontsize=11, fontfamily='serif', rotation=18)
    ax.set_xlim(-60, 700)
    ax.set_ylim(-2500, 28000)
    for side in ('top', 'right'):
        ax.spines[side].set_visible(False)
    for side in ('left', 'bottom'):
        ax.spines[side].set_color(bar_color)
        ax.spines[side].set_position('zero')
        ax.spines[side].set_linewidth(1.2)
    ax.set_xticks([100, 300, 500])
    ax.set_yticks([5000, 10000, 15000, 20000, 25000])
    ax.tick_params(colors=text_color, labelsize=9)
    for lab in ax.get_xticklabels() + ax.get_yticklabels():
        lab.set_fontfamily('serif')
    ax.annotate('', xy=(700, 0), xytext=(699, 0),
                arrowprops=dict(arrowstyle='->', color=bar_color, lw=1.2))
    ax.annotate('', xy=(0, 28000), xytext=(0, 27900),
                arrowprops=dict(arrowstyle='->', color=bar_color, lw=1.2))
    ax.text(710, -800, r'$x$', color=text_color,
            fontsize=11, fontfamily='serif', va='top')
    ax.text(15, 28200, r'$C$', color=text_color,
            fontsize=11, fontfamily='serif', va='bottom')
    save(fig, 'ma0-1a-4.png')


def fig_piecewise_jump():
    fig, ax = plt.subplots(figsize=(5.6, 4.8))
    x1 = np.linspace(-2.2, 2, 200)
    ax.plot(x1, np.full_like(x1, 3), color=pt_color, lw=2)
    # unfilled circle at (2, 3)
    ax.plot(2, 3, 'o', markerfacecolor='white', markeredgecolor=pt_color,
            markersize=8, markeredgewidth=1.6, zorder=3)
    # right branch 2x + 1 for x >= 2
    x2 = np.linspace(2, 3.8, 200)
    ax.plot(x2, 2 * x2 + 1, color=pt_color, lw=2)
    ax.plot(2, 5, 'o', color=pt_color, markersize=8, zorder=3)
    ax.text(-1.6, 3.25, r'$y = 3$', color=pt_color,
            fontsize=11, fontfamily='serif')
    ax.text(3.3, 7.8, r'$y = 2x + 1$', color=pt_color,
            fontsize=11, fontfamily='serif', ha='right')
    ax.text(2, -0.45, r'$2$', color=text_color,
            fontsize=11, fontfamily='serif', ha='center', va='top')
    style_axes(ax, (-2.8, 4.4), (-1.5, 9.2),
               xticks=[-2, -1, 1, 3, 4],
               yticks=[1, 2, 3, 4, 5, 6, 7, 8, 9])
    save(fig, 'ma0-1a-5.png')


def fig_parabolas():
    fig, axes = plt.subplots(1, 2, figsize=(10, 4.6))

    ax = axes[0]
    x = np.linspace(-1, 5, 400)
    y = 2 * x ** 2 - 8 * x + 3
    ax.plot(x, y, color=pt_color, lw=2)
    ax.plot(2, -5, 'o', color=alt_color, markersize=7, zorder=3)
    ax.text(2.15, -4.5, r'$(2,\,-5)$', color=alt_color,
            fontsize=11, fontfamily='serif')
    ax.text(3.2, 6, r'$y = 2x^2 - 8x + 3$', color=pt_color,
            fontsize=11, fontfamily='serif', ha='center')
    style_axes(ax, (-1.8, 5.8), (-7.5, 9),
               xticks=[-1, 1, 2, 3, 4, 5],
               yticks=[-6, -4, -2, 2, 4, 6, 8])

    ax = axes[1]
    x = np.linspace(-1, 7, 400)
    y = -x ** 2 + 6 * x - 5
    ax.plot(x, y, color=pt_color, lw=2)
    ax.plot(3, 4, 'o', color=alt_color, markersize=7, zorder=3)
    ax.text(3.15, 4.6, r'$(3,\,4)$', color=alt_color,
            fontsize=11, fontfamily='serif')
    ax.text(5.0, -6, r'$y = -x^2 + 6x - 5$', color=pt_color,
            fontsize=11, fontfamily='serif', ha='center')
    style_axes(ax, (-1.8, 7.5), (-12, 6),
               xticks=[-1, 1, 2, 3, 4, 5, 6, 7],
               yticks=[-10, -8, -6, -4, -2, 2, 4])

    fig.subplots_adjust(wspace=0.3)
    save(fig, 'ma0-1a-6.png')


def fig_cost_benefit():
    fig, ax = plt.subplots(figsize=(6, 4.8))
    x = np.linspace(0, 100, 400)
    y = 50 * x / (105 - x)
    ax.plot(x, y, color=pt_color, lw=2)
    for xi in [70, 95, 100]:
        yi = 50 * xi / (105 - xi)
        ax.plot(xi, yi, 'o', color=alt_color, markersize=6, zorder=3)
    ax.text(72, 130, r'$(70,\,100)$', color=alt_color,
            fontsize=10, fontfamily='serif')
    ax.text(78, 510, r'$(95,\,475)$', color=alt_color,
            fontsize=10, fontfamily='serif')
    ax.text(80, 1040, r'$(100,\,1000)$', color=alt_color,
            fontsize=10, fontfamily='serif')
    ax.text(30, 700, r'$f(x) = \dfrac{50x}{105 - x}$', color=pt_color,
            fontsize=12, fontfamily='serif')

    ax.set_xlim(-8, 115)
    ax.set_ylim(-120, 1200)
    for side in ('top', 'right'):
        ax.spines[side].set_visible(False)
    for side in ('left', 'bottom'):
        ax.spines[side].set_color(bar_color)
        ax.spines[side].set_position('zero')
        ax.spines[side].set_linewidth(1.2)
    ax.set_xticks([20, 40, 60, 80, 100])
    ax.set_yticks([200, 400, 600, 800, 1000])
    ax.tick_params(colors=text_color, labelsize=9)
    for lab in ax.get_xticklabels() + ax.get_yticklabels():
        lab.set_fontfamily('serif')
    ax.annotate('', xy=(115, 0), xytext=(114, 0),
                arrowprops=dict(arrowstyle='->', color=bar_color, lw=1.2))
    ax.annotate('', xy=(0, 1200), xytext=(0, 1195),
                arrowprops=dict(arrowstyle='->', color=bar_color, lw=1.2))
    ax.text(118, -60, r'$x$', color=text_color,
            fontsize=11, fontfamily='serif', va='top')
    ax.text(2, 1210, r'$f(x)$', color=text_color,
            fontsize=11, fontfamily='serif', va='bottom')
    save(fig, 'ma0-1a-7.png')


def fig_absolute_value():
    fig, ax = plt.subplots(figsize=(5.0, 4.4))
    x = np.linspace(-3.2, 3.2, 400)
    ax.plot(x, np.abs(x), color=pt_color, lw=2)
    ax.text(1.9, 2.8, r'$y = |x|$', color=pt_color,
            fontsize=12, fontfamily='serif')
    ax.text(-2.3, 1.9, r'$y = -x$', color=text_color,
            fontsize=10, fontfamily='serif')
    ax.text(2.0, 1.4, r'$y = x$', color=text_color,
            fontsize=10, fontfamily='serif')
    style_axes(ax, (-3.8, 3.8), (-1.4, 4.2))
    save(fig, 'ma0-1a-8.png')


def fig_profit():
    fig, ax = plt.subplots(figsize=(6, 4.6))
    x = np.linspace(0, 12, 400)
    R = 6 * x
    C = 2 * x + 8
    # breakeven at 4x = 8, x = 2
    x_star = 2.0
    y_star = 6 * x_star

    # shade profit region (x > x_star) between R and C
    xs = np.linspace(x_star, 12, 200)
    ax.fill_between(xs, 2 * xs + 8, 6 * xs, color=alt_color, alpha=0.15,
                    zorder=1)

    ax.plot(x, R, color=pt_color, lw=2, label=r'$R(x)$')
    ax.plot(x, C, color=alt_color, lw=2, label=r'$C(x)$')
    ax.plot(x_star, y_star, 'o', color=bar_color, markersize=6, zorder=3)

    ax.text(11, 66, r'$R(x)$', color=pt_color,
            fontsize=12, fontfamily='serif', ha='right')
    ax.text(11, 28, r'$C(x)$', color=alt_color,
            fontsize=12, fontfamily='serif', ha='right')
    ax.text(8, 35, r'$P(x) = R(x) - C(x)$', color=text_color,
            fontsize=11, fontfamily='serif', ha='center')
    ax.text(x_star + 0.15, y_star - 4, r'break-even',
            color=text_color, fontsize=10, fontfamily='serif')

    ax.set_xlim(-1, 13)
    ax.set_ylim(-6, 80)
    for side in ('top', 'right'):
        ax.spines[side].set_visible(False)
    for side in ('left', 'bottom'):
        ax.spines[side].set_color(bar_color)
        ax.spines[side].set_position('zero')
        ax.spines[side].set_linewidth(1.2)
    ax.set_xticks([2, 4, 6, 8, 10, 12])
    ax.set_yticks([20, 40, 60])
    ax.tick_params(colors=text_color, labelsize=9)
    for lab in ax.get_xticklabels() + ax.get_yticklabels():
        lab.set_fontfamily('serif')
    ax.annotate('', xy=(13, 0), xytext=(12.99, 0),
                arrowprops=dict(arrowstyle='->', color=bar_color, lw=1.2))
    ax.annotate('', xy=(0, 80), xytext=(0, 79.8),
                arrowprops=dict(arrowstyle='->', color=bar_color, lw=1.2))
    ax.text(13.2, -3, r'$x$', color=text_color,
            fontsize=11, fontfamily='serif', va='top')
    ax.text(0.2, 81, r'$y$', color=text_color,
            fontsize=11, fontfamily='serif', va='bottom')
    save(fig, 'ma0-1a-9.png')


if __name__ == '__main__':
    fig_vertical_line()
    fig_general_line()
    fig_intercepts()
    fig_cost()
    fig_piecewise_jump()
    fig_parabolas()
    fig_cost_benefit()
    fig_absolute_value()
    fig_profit()

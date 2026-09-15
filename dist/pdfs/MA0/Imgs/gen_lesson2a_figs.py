"""Generate Lesson 2PM figures: derivative as slope-of-tangent function, and the linear/constant cases."""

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


def fig_derivative_definition():
    fig, ax = plt.subplots(figsize=(6.0, 5.0))
    xs = np.linspace(-1.5, 4.5, 600)

    def f(t):
        return 0.18 * (t - 1.0) ** 3 - 0.5 * (t - 1.0) + 1.6

    def fp(t):
        return 0.54 * (t - 1.0) ** 2 - 0.5

    ax.plot(xs, f(xs), color=pt_color, lw=2)

    a = 2.4
    Pa = (a, f(a))
    slope = fp(a)
    ts = np.linspace(a - 1.2, a + 1.2, 100)
    ax.plot(ts, slope * (ts - a) + f(a), color=alt_color, lw=1.7)
    ax.plot(*Pa, 'o', color=alt_color, markersize=7, zorder=4)

    ax.text(a + 0.15, f(a) - 0.45, r'$(x,\, f(x))$', color=alt_color,
            fontsize=11, fontfamily='serif')
    ax.text(a + 1.0, f(a) + slope * 0.9 + 0.25, r'slope $= f\,\!\!^{\prime}(x)$',
            color=alt_color, fontsize=11, fontfamily='serif')
    ax.text(-1.3, f(-1.3) + 0.4, r'$y = f(x)$', color=pt_color,
            fontsize=12, fontfamily='serif')

    style_axes(ax, (-1.8, 5.0), (-1.6, 5.4))
    save(fig, 'ma0-2a-1.png')


def fig_linear_constant_derivatives():
    fig, axes = plt.subplots(1, 2, figsize=(11.0, 4.6))

    ax = axes[0]
    x = np.linspace(-2.5, 2.5, 200)
    m, b = 0.7, 0.5
    ax.plot(x, m * x + b, color=pt_color, lw=2.4)
    Px = 0.6
    Py = m * Px + b
    ax.plot(Px, Py, 'o', color=alt_color, markersize=7, zorder=4)
    ax.text(Px + 0.15, Py - 0.45, r'$P$', color=alt_color, fontsize=12, fontfamily='serif')
    ax.text(1.4, m * 1.4 + b + 0.45, r'$y = m x + b$', color=pt_color,
            fontsize=12, fontfamily='serif')
    ax.text(-2.1, 2.7, r'tangent at $P$ is the line itself; $f^{\prime}(x) = m$',
            color=text_color, fontsize=10, fontfamily='serif', style='italic')
    style_axes(ax, (-3.0, 3.0), (-2.4, 3.4))

    ax = axes[1]
    x = np.linspace(-2.5, 2.5, 200)
    bvalue = 1.5
    ax.plot(x, bvalue * np.ones_like(x), color=pt_color, lw=2.4)
    Px = 0.8
    Py = bvalue
    ax.plot(Px, Py, 'o', color=alt_color, markersize=7, zorder=4)
    ax.text(Px + 0.15, Py + 0.25, r'$P$', color=alt_color, fontsize=12, fontfamily='serif')
    ax.text(1.6, bvalue + 0.35, r'$y = b$', color=pt_color, fontsize=12, fontfamily='serif')
    ax.text(-2.1, 2.7, r'horizontal tangent everywhere; $f^{\prime}(x) = 0$',
            color=text_color, fontsize=10, fontfamily='serif', style='italic')
    style_axes(ax, (-3.0, 3.0), (-2.4, 3.4))

    fig.subplots_adjust(wspace=0.3)
    save(fig, 'ma0-2a-2.png')


def fig_single_secant():
    fig, ax = plt.subplots(figsize=(6.0, 4.8))
    xs = np.linspace(-0.4, 4.5, 600)

    def f(t):
        return 0.18 * (t - 1.0) ** 3 - 0.5 * (t - 1.0) + 1.6

    ax.plot(xs, f(xs), color=pt_color, lw=2)

    a = 1.6
    b = 3.6
    Pa = (a, f(a))
    Pb = (b, f(b))
    slope = (f(b) - f(a)) / (b - a)
    ts = np.linspace(a - 0.6, b + 0.6, 100)
    ax.plot(ts, slope * (ts - a) + f(a), color=alt_color, lw=1.6)
    ax.plot(*Pa, 'o', color=alt_color, markersize=7, zorder=4)
    ax.plot(*Pb, 'o', color=alt_color, markersize=7, zorder=4)

    ax.text(Pa[0] - 0.15, Pa[1] - 0.45, r'$P = (x,\, f(x))$',
            color=alt_color, fontsize=10.5, fontfamily='serif', ha='right')
    ax.text(Pb[0] + 0.15, Pb[1] + 0.15, r'$Q = (x + h,\, f(x + h))$',
            color=alt_color, fontsize=10.5, fontfamily='serif')

    ax.plot([Pa[0], Pb[0]], [Pa[1], Pa[1]], color=bar_color, lw=0.9, linestyle=':')
    ax.plot([Pb[0], Pb[0]], [Pa[1], Pb[1]], color=bar_color, lw=0.9, linestyle=':')
    ax.text((Pa[0] + Pb[0]) / 2, Pa[1] - 0.3, r'$h$',
            color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(Pb[0] + 0.07, (Pa[1] + Pb[1]) / 2, r'$f(x+h) - f(x)$',
            color=text_color, fontsize=10, fontfamily='serif')

    ax.text(-0.4, f(-0.4) + 0.4, r'$y = f(x)$', color=pt_color, fontsize=12, fontfamily='serif')
    style_axes(ax, (-0.7, 5.0), (-1.2, 5.4))
    save(fig, 'ma0-2a-3.png')


def fig_secants_to_tangent():
    fig, ax = plt.subplots(figsize=(6.0, 5.0))
    xs = np.linspace(-0.4, 4.5, 600)

    def f(t):
        return 0.18 * (t - 1.0) ** 3 - 0.5 * (t - 1.0) + 1.6

    def fp(t):
        return 0.54 * (t - 1.0) ** 2 - 0.5

    ax.plot(xs, f(xs), color=pt_color, lw=2)

    a = 1.5
    Pa = (a, f(a))

    for h, alpha in [(2.0, 0.35), (1.2, 0.5), (0.6, 0.7)]:
        b = a + h
        slope = (f(b) - f(a)) / h
        ts = np.linspace(a - 0.4, b + 0.3, 100)
        ax.plot(ts, slope * (ts - a) + f(a), color=alt_color, lw=1.2, alpha=alpha)
        ax.plot(b, f(b), 'o', color=alt_color, markersize=4.5,
                alpha=alpha, zorder=3)

    slope_t = fp(a)
    tt = np.linspace(a - 1.2, a + 2.4, 100)
    ax.plot(tt, slope_t * (tt - a) + f(a), color='#1f1f1f', lw=1.8)

    ax.plot(*Pa, 'o', color=alt_color, markersize=7, zorder=5)
    ax.text(Pa[0] - 0.15, Pa[1] + 0.2, r'$P$', color=alt_color, fontsize=12,
            fontfamily='serif', ha='right')

    ax.text(3.4, slope_t * (3.4 - a) + f(a) + 0.15, 'tangent at $P$',
            color='#1f1f1f', fontsize=10, fontfamily='serif')
    ax.text(3.0, 4.7, 'secants for shrinking $h$',
            color=alt_color, fontsize=10, fontfamily='serif', style='italic', ha='right')

    style_axes(ax, (-0.7, 5.0), (-1.2, 5.4))
    save(fig, 'ma0-2a-4.png')


def fig_three_limit_cases():
    fig, axes = plt.subplots(1, 3, figsize=(13.5, 4.4))

    ax = axes[0]
    x = np.linspace(0.0, 4.0, 400)
    y = 0.5 * x + 0.25 * np.sin(2 * x)
    ax.plot(x, y, color=pt_color, lw=2)
    ax.plot(2, 0.5 * 2 + 0.25 * np.sin(4), 'o', markerfacecolor='white',
            markeredgecolor=pt_color, markeredgewidth=1.6, markersize=8, zorder=4)
    ax.plot([0, 2], [1, 1], color=bar_color, lw=0.8, linestyle=':')
    ax.plot([2, 2], [0, 1], color=bar_color, lw=0.8, linestyle=':')
    ax.text(2.0, -0.45, r'$2$', color=text_color, fontsize=10, fontfamily='serif', ha='center')
    ax.text(-0.18, 1.0, r'$1$', color=text_color, fontsize=10, fontfamily='serif', ha='right')
    ax.text(0.4, 3.4, r'limit exists, equals $1$', color=alt_color,
            fontsize=11, fontfamily='serif', style='italic')
    ax.text(0.6, -0.95, r'(a)', color=text_color, fontsize=11, fontfamily='serif')
    style_axes(ax, (-0.5, 4.5), (-1.2, 4.0))

    ax = axes[1]
    xL = np.linspace(0.0, 2.0, 200)
    yL = 0.4 * xL + 0.2 + 0.1 * np.sin(xL)
    xR = np.linspace(2.0, 4.0, 200)
    yR = 0.5 * (xR - 2) + 2 + 0.1 * np.sin(xR)
    ax.plot(xL, yL, color=pt_color, lw=2)
    ax.plot(xR, yR, color=pt_color, lw=2)
    yLend = 0.4 * 2 + 0.2 + 0.1 * np.sin(2)
    yRstart = 2 + 0.1 * np.sin(2)
    ax.plot(2, yLend, 'o', markerfacecolor='white', markeredgecolor=pt_color,
            markeredgewidth=1.6, markersize=8, zorder=4)
    ax.plot(2, yRstart, 'o', markerfacecolor='white', markeredgecolor=pt_color,
            markeredgewidth=1.6, markersize=8, zorder=4)
    ax.text(2.0, -0.45, r'$2$', color=text_color, fontsize=10, fontfamily='serif', ha='center')
    ax.text(0.4, 3.4, r'limit does not exist:', color=alt_color,
            fontsize=11, fontfamily='serif', style='italic')
    ax.text(0.4, 2.95, r'left $\neq$ right', color=alt_color,
            fontsize=11, fontfamily='serif', style='italic')
    ax.text(0.6, -0.95, r'(b)', color=text_color, fontsize=11, fontfamily='serif')
    style_axes(ax, (-0.5, 4.5), (-1.2, 4.0))

    ax = axes[2]
    xL = np.linspace(0.0, 1.85, 200)
    yL = 1.0 / (2.0 - xL)
    xR = np.linspace(2.15, 4.0, 200)
    yR = 1.0 / (xR - 2.0)
    ax.plot(xL, yL, color=pt_color, lw=2)
    ax.plot(xR, yR, color=pt_color, lw=2)
    ax.plot([2, 2], [-1.2, 4.0], color=bar_color, lw=0.8, linestyle=':')
    ax.text(2.0, -0.45, r'$2$', color=text_color, fontsize=10, fontfamily='serif', ha='center')
    ax.text(0.4, 3.4, r'limit does not exist:', color=alt_color,
            fontsize=11, fontfamily='serif', style='italic')
    ax.text(0.4, 2.95, r'unbounded', color=alt_color,
            fontsize=11, fontfamily='serif', style='italic')
    ax.text(0.6, -0.95, r'(c)', color=text_color, fontsize=11, fontfamily='serif')
    style_axes(ax, (-0.5, 4.5), (-1.2, 4.0))

    fig.subplots_adjust(wspace=0.32)
    save(fig, 'ma0-2a-5.png')


def fig_limits_at_infinity():
    fig, axes = plt.subplots(1, 2, figsize=(11.0, 4.4))

    ax = axes[0]
    x = np.linspace(0.05, 9.0, 400)
    y = 2.0 - 2.0 / (x + 0.5)
    ax.plot(x, y, color=pt_color, lw=2)
    ax.plot([0, 9.5], [2, 2], color=alt_color, lw=1.0, linestyle='--', alpha=0.7)
    ax.text(7.5, 2.18, r'$y = 2$', color=alt_color, fontsize=11, fontfamily='serif')
    ax.text(4.5, 0.4, r'$\lim_{x \to \infty} f(x) = 2$',
            color=text_color, fontsize=11, fontfamily='serif', style='italic')
    style_axes(ax, (-0.5, 10.0), (-2.6, 3.6))

    ax = axes[1]
    x = np.linspace(-9.0, 1.5, 400)
    y = 1.5 / (1.0 + x ** 2)
    ax.plot(x, y, color=pt_color, lw=2)
    ax.plot([-9.5, 1.7], [0, 0], color=alt_color, lw=1.0, linestyle='--', alpha=0.7)
    ax.text(-9.0, -0.3, r'$y = 0$', color=alt_color, fontsize=11, fontfamily='serif')
    ax.text(-8.5, 1.6, r'$\lim_{x \to -\infty} f(x) = 0$',
            color=text_color, fontsize=11, fontfamily='serif', style='italic')
    style_axes(ax, (-10.0, 2.0), (-1.0, 2.4))

    fig.subplots_adjust(wspace=0.3)
    save(fig, 'ma0-2a-6.png')


def fig_exercise_curve():
    fig, ax = plt.subplots(figsize=(6.6, 4.6))
    x = np.linspace(-3.0, 7.0, 600)
    y = 2.0 + 2.0 / (1.0 + x ** 2)
    ax.plot(x, y, color=pt_color, lw=2)
    ax.plot([-3.5, 7.5], [2, 2], color=alt_color, lw=1.0, linestyle='--', alpha=0.7)
    ax.plot(0, 4, 'o', color=alt_color, markersize=7, zorder=4)
    ax.plot([0, 0], [0, 4], color=bar_color, lw=0.8, linestyle=':')
    ax.plot([-3.5, 0], [4, 4], color=bar_color, lw=0.8, linestyle=':')
    ax.text(0.2, 4.05, r'$(0,\, 4)$', color=alt_color, fontsize=11, fontfamily='serif')
    ax.text(5.5, 2.18, r'$y = 2$', color=alt_color, fontsize=11, fontfamily='serif')
    ax.text(-3.0, 4.7, r'$y = f(x)$', color=pt_color, fontsize=12, fontfamily='serif')
    style_axes(ax, (-3.5, 7.5), (-1.0, 5.4))
    save(fig, 'ma0-2a-7.png')


def fig_nondifferentiable_modes():
    fig, axes = plt.subplots(1, 3, figsize=(13.5, 4.4))

    ax = axes[0]
    x = np.linspace(-2.0, 2.0, 400)
    y = np.abs(x)
    ax.plot(x, y, color=pt_color, lw=2)
    ax.plot(0, 0, 'o', color=alt_color, markersize=7, zorder=4)
    ax.text(-0.05, -0.55, r'$a$', color=alt_color, fontsize=11, fontfamily='serif', ha='right')
    ax.text(-1.8, 2.2, r'corner: no tangent', color=text_color, fontsize=11,
            fontfamily='serif', style='italic')
    style_axes(ax, (-2.4, 2.4), (-0.9, 2.6))

    ax = axes[1]
    x = np.linspace(-2.0, 2.0, 400)
    y = np.cbrt(x)
    ax.plot(x, y, color=pt_color, lw=2)
    ax.plot(0, 0, 'o', color=alt_color, markersize=7, zorder=4)
    ax.text(-0.05, -0.55, r'$a$', color=alt_color, fontsize=11, fontfamily='serif', ha='right')
    ax.text(-1.8, 1.5, r'vertical tangent at $a$', color=text_color, fontsize=11,
            fontfamily='serif', style='italic')
    style_axes(ax, (-2.4, 2.4), (-1.6, 1.8))

    ax = axes[2]
    xL = np.linspace(-2.0, -0.05, 200)
    xR = np.linspace(0.05, 2.0, 200)
    ax.plot(xL, 0.5 * xL + 0.5, color=pt_color, lw=2)
    ax.plot(xR, 0.5 * xR + 1.5, color=pt_color, lw=2)
    ax.plot(0, 0.5, 'o', markerfacecolor='white', markeredgecolor=pt_color,
            markeredgewidth=1.6, markersize=8, zorder=4)
    ax.plot(0, 1.5, 'o', color=pt_color, markersize=7, zorder=4)
    ax.text(-0.05, -0.55, r'$a$', color=alt_color, fontsize=11, fontfamily='serif', ha='right')
    ax.text(-1.8, 2.5, r'jump: graph broken at $a$', color=text_color, fontsize=11,
            fontfamily='serif', style='italic')
    style_axes(ax, (-2.4, 2.4), (-0.9, 2.9))

    fig.subplots_adjust(wspace=0.32)
    save(fig, 'ma0-2a-8.png')


def fig_hauling_cost():
    fig, ax = plt.subplots(figsize=(6.8, 4.6))
    x1 = np.linspace(0, 200, 100)
    x2 = np.linspace(200, 350, 100)
    ax.plot(x1, 1000 + 10 * x1, color=pt_color, lw=2)
    ax.plot(x2, 1400 + 8 * x2, color=pt_color, lw=2)
    ax.plot(200, 3000, 'o', color=alt_color, markersize=7, zorder=4)
    ax.plot([200, 200], [0, 3000], color=bar_color, lw=0.8, linestyle=':')
    ax.plot([0, 200], [3000, 3000], color=bar_color, lw=0.8, linestyle=':')
    ax.text(207, 3060, r'$(200,\, 3000)$', color=alt_color, fontsize=10, fontfamily='serif')
    ax.text(60, 1300, r'slope $10$', color=pt_color, fontsize=10,
            fontfamily='serif', style='italic')
    ax.text(255, 3450, r'slope $8$', color=pt_color, fontsize=10,
            fontfamily='serif', style='italic')

    ax.set_xlim(-25, 380)
    ax.set_ylim(-450, 4700)
    for side in ('top', 'right'):
        ax.spines[side].set_visible(False)
    for side in ('left', 'bottom'):
        ax.spines[side].set_color(bar_color)
        ax.spines[side].set_position('zero')
        ax.spines[side].set_linewidth(1.2)
    ax.set_xticks([100, 200, 300])
    ax.set_yticks([1000, 2000, 3000, 4000])
    ax.tick_params(colors=text_color, labelsize=9)
    for lab in ax.get_xticklabels() + ax.get_yticklabels():
        lab.set_fontfamily('serif')
    ax.text(382, -250, r'$x$ (miles)', color=text_color, fontsize=11, fontfamily='serif')
    ax.text(2, 4720, r'$C$ (dollars)', color=text_color, fontsize=11, fontfamily='serif')
    save(fig, 'ma0-2a-9.png')


def fig_manufacturing_cost():
    fig, ax = plt.subplots(figsize=(7.2, 4.8))
    x1 = np.linspace(0, 15000, 100)
    x2 = np.linspace(15000, 30000, 100)
    x3 = np.linspace(30000, 45000, 100)
    ax.plot(x1, 2000 + 2 * x1, color=pt_color, lw=2)
    ax.plot(x2, 4000 + 2 * x2, color=pt_color, lw=2)
    ax.plot(x3, 6000 + 2 * x3, color=pt_color, lw=2)

    ax.plot(15000, 32000, 'o', color=pt_color, markersize=7, zorder=4)
    ax.plot(15000, 34000, 'o', markerfacecolor='white', markeredgecolor=pt_color,
            markeredgewidth=1.6, markersize=8, zorder=4)
    ax.plot(30000, 64000, 'o', color=pt_color, markersize=7, zorder=4)
    ax.plot(30000, 66000, 'o', markerfacecolor='white', markeredgecolor=pt_color,
            markeredgewidth=1.6, markersize=8, zorder=4)

    ax.set_xlim(-3500, 50000)
    ax.set_ylim(-12000, 105000)
    for side in ('top', 'right'):
        ax.spines[side].set_visible(False)
    for side in ('left', 'bottom'):
        ax.spines[side].set_color(bar_color)
        ax.spines[side].set_position('zero')
        ax.spines[side].set_linewidth(1.2)
    ax.set_xticks([15000, 30000, 45000])
    ax.set_yticks([20000, 40000, 60000, 80000])
    ax.tick_params(colors=text_color, labelsize=9)
    for lab in ax.get_xticklabels() + ax.get_yticklabels():
        lab.set_fontfamily('serif')
    ax.text(50500, -8000, r'$x$ (units)', color=text_color, fontsize=11, fontfamily='serif')
    ax.text(500, 105000, r'$C$ (dollars)', color=text_color, fontsize=11, fontfamily='serif')
    save(fig, 'ma0-2a-10.png')


def fig_continuity_failure_modes():
    fig, axes = plt.subplots(1, 4, figsize=(15.5, 3.8))

    ax = axes[0]
    x = np.linspace(0.0, 6.0, 400)
    y = 0.4 * x + 0.4 + 0.1 * np.sin(x - 3)
    ax.plot(x, y, color=pt_color, lw=2)
    ax.plot(3, 0.4 * 3 + 0.4 + 0.1 * np.sin(0), 'o', markerfacecolor='white',
            markeredgecolor=pt_color, markeredgewidth=1.6, markersize=8, zorder=4)
    ax.plot(3, 4.0, 'o', color=pt_color, markersize=7, zorder=4)
    ax.text(3.0, -0.45, r'$3$', color=text_color, fontsize=10, fontfamily='serif', ha='center')
    ax.text(0.3, 4.5, r'(a) limit $\neq$ value', color=alt_color, fontsize=10.5,
            fontfamily='serif', style='italic')
    style_axes(ax, (-0.5, 6.5), (-1.0, 5.0))

    ax = axes[1]
    xL = np.linspace(0.0, 3.0, 200)
    xR = np.linspace(3.0, 6.0, 200)
    yL = 0.3 * xL + 0.6
    yR = 0.3 * xR + 2.0
    ax.plot(xL, yL, color=pt_color, lw=2)
    ax.plot(xR, yR, color=pt_color, lw=2)
    ax.plot(3, 0.3 * 3 + 0.6, 'o', color=pt_color, markersize=7, zorder=4)
    ax.plot(3, 0.3 * 3 + 2.0, 'o', markerfacecolor='white', markeredgecolor=pt_color,
            markeredgewidth=1.6, markersize=8, zorder=4)
    ax.text(3.0, -0.45, r'$3$', color=text_color, fontsize=10, fontfamily='serif', ha='center')
    ax.text(0.3, 4.5, r'(b) jump: limit fails', color=alt_color, fontsize=10.5,
            fontfamily='serif', style='italic')
    style_axes(ax, (-0.5, 6.5), (-1.0, 5.0))

    ax = axes[2]
    xL = np.linspace(0.0, 2.85, 200)
    xR = np.linspace(3.15, 6.0, 200)
    yL = 1.0 + 0.6 / (3.0 - xL)
    yR = 1.0 + 0.6 / (xR - 3.0)
    ax.plot(xL, yL, color=pt_color, lw=2)
    ax.plot(xR, yR, color=pt_color, lw=2)
    ax.plot([3, 3], [-1.0, 5.0], color=bar_color, lw=0.8, linestyle=':')
    ax.text(3.0, -0.45, r'$3$', color=text_color, fontsize=10, fontfamily='serif', ha='center')
    ax.text(0.3, 4.5, r'(c) unbounded near $3$', color=alt_color, fontsize=10.5,
            fontfamily='serif', style='italic')
    style_axes(ax, (-0.5, 6.5), (-1.0, 5.0))

    ax = axes[3]
    x = np.linspace(0.0, 6.0, 400)
    y = 0.4 * x + 0.4 + 0.1 * np.sin(x - 3)
    ax.plot(x, y, color=pt_color, lw=2)
    ax.plot(3, 0.4 * 3 + 0.4, 'o', markerfacecolor='white', markeredgecolor=pt_color,
            markeredgewidth=1.6, markersize=8, zorder=4)
    ax.text(3.0, -0.45, r'$3$', color=text_color, fontsize=10, fontfamily='serif', ha='center')
    ax.text(0.3, 4.5, r'(d) $f$ undefined at $3$', color=alt_color, fontsize=10.5,
            fontfamily='serif', style='italic')
    style_axes(ax, (-0.5, 6.5), (-1.0, 5.0))

    fig.subplots_adjust(wspace=0.32)
    save(fig, 'ma0-2a-11.png')


if __name__ == '__main__':
    fig_derivative_definition()
    fig_linear_constant_derivatives()
    fig_single_secant()
    fig_secants_to_tangent()
    fig_three_limit_cases()
    fig_limits_at_infinity()
    fig_exercise_curve()
    fig_nondifferentiable_modes()
    fig_hauling_cost()
    fig_manufacturing_cost()
    fig_continuity_failure_modes()

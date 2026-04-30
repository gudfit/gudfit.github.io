"""Generate Lesson 3 figures: curve sketching, increasing/decreasing, and extreme points."""

from pathlib import Path

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np

OUT_DIR = Path(__file__).resolve().parent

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
    fig.savefig(OUT_DIR / name, dpi=180, bbox_inches='tight',
                transparent=True, pad_inches=0.2)
    plt.close(fig)
    print(f'Saved {name}')


def tangent_values(f, df, a, xs):
    """Return the tangent-line values y = f(a) + f'(a)(x - a)."""
    xs = np.asarray(xs)
    return f(a) + df(a) * (xs - a)


def plot_tangent(ax, f, df, a, half_width, **kwargs):
    xs = np.array([a - half_width, a + half_width])
    ax.plot(xs, tangent_values(f, df, a, xs), **kwargs)


def fig_increasing_decreasing():
    fig, ax = plt.subplots(figsize=(6.4, 5.0))
    x = np.linspace(-0.5, 6.0, 400)
    y = np.sin(x - 1) + 1.5 - (x-3)**2 / 5.0
    ax.plot(x, y, color=pt_color, lw=2)
    ax.text(1.5, 2.5, 'increasing', color=alt_color, fontsize=12, fontfamily='serif', ha='center', style='italic')
    ax.text(4.8, 1.6, 'decreasing', color=alt_color, fontsize=12, fontfamily='serif', ha='center', style='italic')
    style_axes(ax, (-1.0, 6.5), (-1.5, 3.5))
    save(fig, 'ma0-3-1.png')


def fig_five_variations():
    fig, axes = plt.subplots(1, 5, figsize=(15.0, 3.5))
    
    # (a) Increasing at c
    ax = axes[0]
    x = np.linspace(-1, 3, 100)
    ax.plot(x, x**3/4, color=pt_color, lw=2)
    ax.plot(1, 0.25, 'o', color=alt_color, markersize=6, zorder=4)
    ax.text(1.2, 0.1, r'$(c, f(c))$', color=alt_color, fontsize=10, fontfamily='serif')
    ax.text(1.0, -1.8, r'(a) Increasing', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    style_axes(ax, (-1.5, 3.5), (-2.0, 3.0))

    # (b) Decreasing at c
    ax = axes[1]
    x = np.linspace(-1, 3, 100)
    ax.plot(x, 2 - x**3/4, color=pt_color, lw=2)
    ax.plot(1, 1.75, 'o', color=alt_color, markersize=6, zorder=4)
    ax.text(1.2, 1.9, r'$(c, f(c))$', color=alt_color, fontsize=10, fontfamily='serif')
    ax.text(1.0, -1.8, r'(b) Decreasing', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    style_axes(ax, (-1.5, 3.5), (-2.0, 3.0))

    # (c) Neither
    ax = axes[2]
    x = np.linspace(-1, 3, 100)
    ax.plot(x, (x-1)**2 + 1, color=pt_color, lw=2)
    ax.plot(1, 1, 'o', color=alt_color, markersize=6, zorder=4)
    ax.text(1.2, 0.7, r'$(c, f(c))$', color=alt_color, fontsize=10, fontfamily='serif')
    ax.text(1.0, -1.8, r'(c) Neither', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    style_axes(ax, (-1.5, 3.5), (-2.0, 3.0))

    # (d) Decreasing, f(c) negative
    ax = axes[3]
    x = np.linspace(0.2, 2.8, 100)
    ax.plot(x, -x - 0.5, color=pt_color, lw=2)
    ax.plot(1.5, -2.0, 'o', color=alt_color, markersize=6, zorder=4)
    ax.text(1.7, -2.0, r'$(c, f(c))$', color=alt_color, fontsize=10, fontfamily='serif')
    ax.text(1.5, -4.5, r'(d) Decreasing ($f < 0$)', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    style_axes(ax, (-0.5, 3.5), (-5.0, 1.0))

    # (e) Increasing, f(c) negative
    ax = axes[4]
    x = np.linspace(0.2, 2.8, 100)
    ax.plot(x, x - 3.5, color=pt_color, lw=2)
    ax.plot(1.5, -2.0, 'o', color=alt_color, markersize=6, zorder=4)
    ax.text(0.3, -1.9, r'$(c, f(c))$', color=alt_color, fontsize=10, fontfamily='serif')
    ax.text(1.5, -4.5, r'(e) Increasing ($f < 0$)', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    style_axes(ax, (-0.5, 3.5), (-5.0, 1.0))

    fig.subplots_adjust(wspace=0.35)
    save(fig, 'ma0-3-2.png')


def fig_relative_extrema():
    fig, axes = plt.subplots(1, 2, figsize=(10.0, 4.0))

    ax = axes[0]
    x = np.linspace(-1, 4, 200)
    ax.plot(x, -(x-1.5)**2 + 3, color=pt_color, lw=2)
    ax.plot(1.5, 3, 'o', color=alt_color, markersize=7, zorder=4)
    ax.plot([1.5, 1.5], [0, 3], color=bar_color, lw=1.0, linestyle=':')
    ax.text(1.5, -0.4, r'$a$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(1.5, 3.4, 'Relative max', color=alt_color, fontsize=12, fontfamily='serif', ha='center')
    style_axes(ax, (-1.5, 4.5), (-1.0, 4.5))

    ax = axes[1]
    x = np.linspace(-1, 4, 200)
    ax.plot(x, (x-1.5)**2 + 1, color=pt_color, lw=2)
    ax.plot(1.5, 1, 'o', color=alt_color, markersize=7, zorder=4)
    ax.plot([1.5, 1.5], [0, 1], color=bar_color, lw=1.0, linestyle=':')
    ax.text(1.5, -0.4, r'$a$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(1.5, 0.4, 'Relative min', color=alt_color, fontsize=12, fontfamily='serif', ha='center')
    style_axes(ax, (-1.5, 4.5), (-1.0, 4.5))

    fig.subplots_adjust(wspace=0.3)
    save(fig, 'ma0-3-3.png')


def fig_abs_extrema():
    fig, axes = plt.subplots(1, 2, figsize=(11.0, 4.2))

    ax = axes[0]
    f = lambda x: x**3 - 9*x**2 + 24*x - 15
    x = np.linspace(1.3, 4.7, 300)
    ax.plot(x, f(x), color=pt_color, lw=2)
    ax.plot(1.3, f(1.3), 'o', color=pt_color, markersize=7, zorder=4)
    ax.plot(4.7, f(4.7), 'o', color=pt_color, markersize=7, zorder=4)
    ax.plot(2, 5, 'o', color=alt_color, markersize=7, zorder=4)
    ax.plot(4, 1, 'o', color=alt_color, markersize=7, zorder=4)
    
    ax.plot([0, 2], [5, 5], color=bar_color, lw=1.0, linestyle=':')
    ax.plot([0, 4], [1, 1], color=bar_color, lw=1.0, linestyle=':')
    ax.text(-0.3, 5, r'$5$', color=text_color, fontsize=11, fontfamily='serif', va='center')
    ax.text(-0.3, 1, r'$1$', color=text_color, fontsize=11, fontfamily='serif', va='center')
    ax.text(3, -0.6, r'(a)', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    style_axes(ax, (-1.0, 6.0), (-1.0, 6.0))
    ax.set_xticks([])
    ax.set_yticks([])

    ax = axes[1]
    x = np.linspace(0.5, 4.5, 200)
    ax.plot(x, (x-2.5)**2 + 2, color=pt_color, lw=2)
    ax.plot(0.5, 6, 'o', markerfacecolor='white', markeredgecolor=pt_color, markeredgewidth=1.6, markersize=7, zorder=4)
    ax.plot(4.5, 6, 'o', markerfacecolor='white', markeredgecolor=pt_color, markeredgewidth=1.6, markersize=7, zorder=4)
    ax.plot(2.5, 2, 'o', color=alt_color, markersize=7, zorder=4)
    
    ax.plot([0, 2.5], [2, 2], color=bar_color, lw=1.0, linestyle=':')
    ax.text(-0.3, 2, r'$2$', color=text_color, fontsize=11, fontfamily='serif', va='center')
    ax.text(2.5, -0.6, r'(b)', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    style_axes(ax, (-1.0, 5.0), (-1.0, 7.0))
    ax.set_xticks([])
    ax.set_yticks([])

    fig.subplots_adjust(wspace=0.3)
    save(fig, 'ma0-3-4.png')


def fig_drug_concentration():
    fig, ax = plt.subplots(figsize=(6.4, 4.6))
    t = np.linspace(0, 10, 400)
    y = 10 * t * np.exp(-t/2)
    ax.plot(t, y, color=pt_color, lw=2)
    
    peak_t = 2.0
    peak_y = 10 * peak_t * np.exp(-peak_t/2)
    ax.plot(peak_t, peak_y, 'o', color=alt_color, markersize=7, zorder=4)
    ax.plot([peak_t, peak_t], [0, peak_y], color=bar_color, lw=1.0, linestyle=':')
    
    ax.text(peak_t, -0.5, r'$2$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    
    style_axes(ax, (-0.5, 11.0), (-1.0, 8.5))
    ax.text(11.2, -0.5, r'Time (hours)', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(-0.3, 8.8, r'Concentration', color=text_color, fontsize=11, fontfamily='serif', va='bottom')
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-5.png')


def fig_profit():
    fig, ax = plt.subplots(figsize=(6.4, 4.6))
    x = np.linspace(0, 6, 200)
    y = -0.5 * (x-4)**2 + 4
    ax.plot(x, y, color=pt_color, lw=2)
    
    ax.plot(4, 4, 'o', color=alt_color, markersize=7, zorder=4)
    ax.plot([4, 4], [0, 4], color=bar_color, lw=1.0, linestyle=':')
    
    ax.text(4, -0.4, r'$4$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(4, 4.4, 'Maximum Profit', color=alt_color, fontsize=12, fontfamily='serif', ha='center')
    
    style_axes(ax, (-0.5, 7.0), (-2.0, 5.5))
    ax.text(7.2, -0.5, r'Production (thousands)', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(-0.3, 5.8, r'Profit $P(x)$', color=text_color, fontsize=11, fontfamily='serif', va='bottom')
    ax.set_xticks([0])
    ax.set_yticks([0])
    save(fig, 'ma0-3-6.png')


def fig_changing_slopes():
    fig, axes = plt.subplots(1, 2, figsize=(11.0, 4.2))
    
    # Graph I: Increasing at increasing rate
    ax = axes[0]
    x = np.linspace(0, 3, 200)
    ax.plot(x, x**2 + 1, color=pt_color, lw=2)
    ax.text(1.5, 8, 'Graph I: Slope increases', color=alt_color, fontsize=12, fontfamily='serif', ha='center')
    style_axes(ax, (-0.5, 3.5), (-1.0, 11.0))
    ax.set_xticks([])
    ax.set_yticks([])

    # Graph II: Increasing at decreasing rate
    ax = axes[1]
    x = np.linspace(0, 3, 200)
    ax.plot(x, np.sqrt(x) * 2, color=pt_color, lw=2)
    ax.text(1.5, 3.5, 'Graph II: Slope decreases', color=alt_color, fontsize=12, fontfamily='serif', ha='center')
    style_axes(ax, (-0.5, 3.5), (-1.0, 4.5))
    ax.set_xticks([])
    ax.set_yticks([])

    fig.subplots_adjust(wspace=0.3)
    save(fig, 'ma0-3-7.png')

def fig_daylight_hours():
    fig, ax = plt.subplots(figsize=(6.4, 4.6))
    # Piecewise quadratic through the stated values:
    # (0, 7.8), (3, 12.2), (6, 16.6), with slope increasing
    # before 21 March and decreasing after 21 March.
    t = np.linspace(0, 6, 400)
    y0, y3, y6 = 7.8, 12.2, 16.6
    m0, m3 = 0.8, 2.1333333333333333
    m6 = 2 * ((y6 - y3) / 3) - m3
    k_left = (m3 - m0) / 3
    k_right = (m6 - m3) / 3
    y = np.where(
        t <= 3,
        y0 + m0 * t + 0.5 * k_left * t**2,
        y3 + m3 * (t - 3) + 0.5 * k_right * (t - 3)**2,
    )
    ax.plot(t, y, color=pt_color, lw=2)
    
    ax.plot(0, y0, 'o', color=alt_color, markersize=6, zorder=4)
    ax.plot(3, y3, 'o', color=alt_color, markersize=6, zorder=4)
    ax.plot(6, y6, 'o', color=alt_color, markersize=6, zorder=4)
    
    ax.plot([0, 0], [0, y0], color=bar_color, lw=1.0, linestyle=':')
    ax.plot([3, 3], [0, y3], color=bar_color, lw=1.0, linestyle=':')
    ax.plot([6, 6], [0, y6], color=bar_color, lw=1.0, linestyle=':')
    
    ax.plot([-1.5, 0], [y0, y0], color=bar_color, lw=1.0, linestyle=':')
    ax.plot([-1.5, 3], [y3, y3], color=bar_color, lw=1.0, linestyle=':')
    ax.plot([-1.5, 6], [y6, y6], color=bar_color, lw=1.0, linestyle=':')
    
    ax.text(0, -0.8, '21 Dec', color=text_color, fontsize=10, fontfamily='serif', ha='center', va='top')
    ax.text(3, -0.8, '21 Mar', color=text_color, fontsize=10, fontfamily='serif', ha='center', va='top')
    ax.text(6, -0.8, '21 Jun', color=text_color, fontsize=10, fontfamily='serif', ha='center', va='top')
    
    ax.text(-0.2, y0 + 0.6, '7.8', color=text_color, fontsize=10, fontfamily='serif', ha='right', va='center')
    ax.text(-0.2, y3 + 0.6, '12.2', color=text_color, fontsize=10, fontfamily='serif', ha='right', va='center')
    ax.text(-0.2, y6 + 0.6, '16.6', color=text_color, fontsize=10, fontfamily='serif', ha='right', va='center')
    
    style_axes(ax, (-1.5, 7.5), (-1.5, 18.5))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-8.png')

def fig_slope_decreasing():
    fig, ax = plt.subplots(figsize=(5.0, 4.0))
    f = lambda x: -x**2
    df = lambda x: -2*x
    x = np.linspace(0.2, 3, 200)
    ax.plot(x, f(x), color=pt_color, lw=2)
    
    t1 = 1
    t2 = 2
    plot_tangent(ax, f, df, t1, 0.5, color=alt_color, lw=1.5)
    plot_tangent(ax, f, df, t2, 0.5, color=alt_color, lw=1.5)
    
    style_axes(ax, (-0.5, 3.5), (-10.0, 1.0))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-9.png')

def fig_slope_increasing():
    fig, ax = plt.subplots(figsize=(5.0, 4.0))
    f = lambda x: 1/x
    df = lambda x: -1/x**2
    x = np.linspace(0.5, 3.5, 200)
    ax.plot(x, f(x), color=pt_color, lw=2)
    
    t1 = 1
    t2 = 2.5
    plot_tangent(ax, f, df, t1, 0.5, color=alt_color, lw=1.5)
    plot_tangent(ax, f, df, t2, 1.0, color=alt_color, lw=1.5)
    
    style_axes(ax, (-0.5, 4.5), (-0.5, 2.5))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-10.png')

def fig_concavity():
    fig, axes = plt.subplots(1, 2, figsize=(11.0, 4.2))
    
    # Concave Up
    ax = axes[0]
    f = lambda x: x**2
    df = lambda x: 2*x
    x = np.linspace(0, 3, 200)
    ax.plot(x, f(x), color=pt_color, lw=2)
    a = 1.5
    plot_tangent(ax, f, df, a, 1.0, color=alt_color, lw=1.5)
    ax.plot(a, f(a), 'o', color=alt_color, markersize=6, zorder=4)
    ax.text(1.5, -1.0, 'Concave up', color=text_color, fontsize=12, fontfamily='serif', ha='center')
    style_axes(ax, (-0.5, 3.5), (-1.5, 10.0))
    ax.set_xticks([])
    ax.set_yticks([])

    # Concave Down
    ax = axes[1]
    f = lambda x: -x**2 + 9
    df = lambda x: -2*x
    x = np.linspace(0, 3, 200)
    ax.plot(x, f(x), color=pt_color, lw=2)
    a = 1.5
    plot_tangent(ax, f, df, a, 1.0, color=alt_color, lw=1.5)
    ax.plot(a, f(a), 'o', color=alt_color, markersize=6, zorder=4)
    ax.text(1.5, 10.0, 'Concave down', color=text_color, fontsize=12, fontfamily='serif', ha='center')
    style_axes(ax, (-0.5, 3.5), (-1.5, 11.0))
    ax.set_xticks([])
    ax.set_yticks([])

    fig.subplots_adjust(wspace=0.3)
    save(fig, 'ma0-3-11.png')

def fig_inflection_point():
    fig, ax = plt.subplots(figsize=(6.4, 4.6))
    x = np.linspace(-2, 2, 200)
    ax.plot(x, x**3, color=pt_color, lw=2)
    
    # Tangent at origin
    ax.plot([-1.5, 1.5], [0, 0], color=alt_color, lw=1.5, linestyle='--')
    ax.plot(0, 0, 'o', color=alt_color, markersize=6, zorder=4)
    
    ax.text(0.5, -2, 'Inflection point', color=text_color, fontsize=12, fontfamily='serif')
    style_axes(ax, (-2.5, 2.5), (-9.0, 9.0))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-12.png')

def fig_example3():
    fig, ax = plt.subplots(figsize=(6.4, 4.6))
    x = np.linspace(1.5, 6.5, 400)
    y = (x**3)/3 - 4*x**2 + 15*x - 16
    ax.plot(x, y, color=pt_color, lw=2)
    
    # Correct y values: f(3)=2, f(4)=4/3, f(5)=2/3
    ax.plot(3, 2, 'o', color=alt_color, markersize=6, zorder=4)
    ax.plot(4, 4/3, 'o', color=alt_color, markersize=6, zorder=4)
    ax.plot(5, 2/3, 'o', color=alt_color, markersize=6, zorder=4)
    
    ax.plot([3, 3], [0, 2], color=bar_color, lw=1.0, linestyle=':')
    ax.plot([4, 4], [0, 4/3], color=bar_color, lw=1.0, linestyle=':')
    ax.plot([5, 5], [0, 2/3], color=bar_color, lw=1.0, linestyle=':')
    
    ax.text(3, -0.3, '3', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(4, -0.3, '4', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(5, -0.3, '5', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    
    style_axes(ax, (-0.5, 7.0), (-1.0, 3.5))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-13.png')

def fig_intercepts():
    fig, ax = plt.subplots(figsize=(6.4, 4.6))
    x = np.linspace(-1.5, 3.5, 200)
    y = -x**2 + 2*x + 3
    ax.plot(x, y, color=pt_color, lw=2)
    
    ax.plot(0, 3, 'o', color=alt_color, markersize=7, zorder=4)
    ax.plot(3, 0, 'o', color=alt_color, markersize=7, zorder=4)
    ax.plot(-1, 0, 'o', color=alt_color, markersize=7, zorder=4)
    
    ax.text(0.3, 3, 'y-intercept', color=text_color, fontsize=11, fontfamily='serif')
    ax.text(3.2, 0.3, 'x-intercept', color=text_color, fontsize=11, fontfamily='serif')
    ax.text(-1.2, 0.3, 'x-intercept', color=text_color, fontsize=11, fontfamily='serif')
    
    style_axes(ax, (-2.0, 4.0), (-2.0, 5.0))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-14.png')

def fig_undefined_points():
    fig, axes = plt.subplots(1, 2, figsize=(11.0, 4.2))
    
    # y = 1/x
    ax = axes[0]
    x1 = np.linspace(-3, -0.1, 200)
    x2 = np.linspace(0.1, 3, 200)
    ax.plot(x1, 1/x1, color=pt_color, lw=2)
    ax.plot(x2, 1/x2, color=pt_color, lw=2)
    ax.plot([0, 0], [-10, 10], color=bar_color, lw=1.0, linestyle=':')
    ax.text(1.5, 5, 'Undefined at x=0', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    style_axes(ax, (-3.5, 3.5), (-10.0, 10.0))
    ax.set_xticks([])
    ax.set_yticks([])

    # y = sqrt(x)
    ax = axes[1]
    x = np.linspace(0, 4, 200)
    ax.plot(x, np.sqrt(x), color=pt_color, lw=2)
    ax.text(2, 1.5, 'Undefined for x < 0', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    style_axes(ax, (-2.0, 5.0), (-0.5, 2.5))
    ax.set_xticks([])
    ax.set_yticks([])

    fig.subplots_adjust(wspace=0.3)
    save(fig, 'ma0-3-15.png')

def fig_asymptotes():
    fig, axes = plt.subplots(1, 2, figsize=(11.0, 4.2))
    
    # Horizontal asymptote y=2
    ax = axes[0]
    x = np.linspace(0, 10, 200)
    y = 2 - 3/(x+1)
    ax.plot(x, y, color=pt_color, lw=2)
    ax.plot([-1, 11], [2, 2], color=alt_color, lw=1.5, linestyle='--')
    ax.text(5.4, 2.28, 'Horizontal asymptote', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    style_axes(ax, (-0.5, 11.0), (-1.5, 4.0))
    ax.set_xticks([])
    ax.set_yticks([])

    # Horizontal asymptote y=2 on both tails
    ax = axes[1]
    x = np.linspace(-5, 5, 200)
    y = 2 + 3 * np.exp(-0.45*x**2)
    ax.plot(x, y, color=pt_color, lw=2)
    ax.plot([-6, 6], [2, 2], color=alt_color, lw=1.5, linestyle='--')
    ax.text(0, 1.55, 'Horizontal asymptote', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    style_axes(ax, (-6.0, 6.0), (-0.5, 5.5))
    ax.set_xticks([])
    ax.set_yticks([])

    fig.subplots_adjust(wspace=0.3)
    save(fig, 'ma0-3-16.png')

def fig_vertical_asymptote():
    fig, ax = plt.subplots(figsize=(6.4, 4.6))
    x1 = np.linspace(0, 2.8, 200)
    x2 = np.linspace(3.2, 6, 200)
    ax.plot(x1, 1/(x1-3), color=pt_color, lw=2)
    ax.plot(x2, 1/(x2-3), color=pt_color, lw=2)
    ax.plot([3, 3], [-10, 10], color=alt_color, lw=1.5, linestyle='--')
    ax.text(3.3, 5, 'Vertical asymptote', color=text_color, fontsize=11, fontfamily='serif')
    style_axes(ax, (-0.5, 6.5), (-10.0, 10.0))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-17.png')

def fig_slope_reading_problem():
    fig, ax = plt.subplots(figsize=(5.6, 4.2))
    x = np.linspace(0.2, 4.0, 300)
    y = 1.4 / (x + 0.35) + 0.35
    ax.plot(x, y, color=pt_color, lw=2)
    style_axes(ax, (-0.4, 4.6), (-0.3, 3.4))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-18.png')

def fig_describe_graph_problem():
    fig, ax = plt.subplots(figsize=(5.6, 4.4))
    f = lambda x: -0.75*x**3 + 1.5*x**2 + 0.65
    x = np.linspace(-1.1, 2.65, 400)
    ax.plot(x, f(x), color=pt_color, lw=2)
    y1 = f(1)
    ax.plot([1, 1], [0, y1], color=bar_color, lw=0.9)
    ax.plot([0, 1], [y1, y1], color=bar_color, lw=0.9)
    ax.text(1, -0.18, r'$1$', color=text_color, fontsize=10, fontfamily='serif', ha='center', va='top')
    ax.text(-0.12, y1, r'$f(1)$', color=text_color, fontsize=10, fontfamily='serif', ha='right', va='center')
    style_axes(ax, (-1.25, 2.8), (-1.4, 3.2))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-19.png')

def fig_first_derivative_rule():
    """First-Derivative Rule: tangent slopes at increasing, zero, and decreasing points."""
    fig, ax = plt.subplots(figsize=(6.8, 4.8))

    f  = lambda x: -(x - 3.0)**2 / 3.0 + 4.0
    df = lambda x: -2.0*(x - 3.0) / 3.0

    x = np.linspace(-0.1, 6.1, 400)
    ax.plot(x, f(x), color=pt_color, lw=2)

    # a = 1: increasing (f'(1) = 4/3 > 0)
    a = 1.0
    ax.plot(a, f(a), 'o', color=alt_color, markersize=7, zorder=5)
    plot_tangent(ax, f, df, a, 0.85, color=alt_color, lw=1.6)
    ax.text(a - 0.1, f(a) + 0.42, r"$f'(a) > 0$",
            color=alt_color, fontsize=11, fontfamily='serif', ha='right')
    ax.text(a, -0.30, r'$a$', color=text_color, fontsize=11, fontfamily='serif', ha='center')

    # c = 3: peak (f'(3) = 0)
    ax.plot(3, 4, 'o', color=bar_color, markersize=6, zorder=5)
    ax.plot([2.25, 3.75], [4, 4], color=bar_color, lw=1.4, linestyle='--')
    ax.text(3, 4.38, r"$f'(c) = 0$",
            color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(3, -0.30, r'$c$', color=text_color, fontsize=11, fontfamily='serif', ha='center')

    # b = 5: decreasing (f'(5) = -4/3 < 0)
    b = 5.0
    ax.plot(b, f(b), 'o', color=bar_color, markersize=7, zorder=5)
    plot_tangent(ax, f, df, b, 0.85, color=bar_color, lw=1.6)
    ax.text(b + 0.1, f(b) + 0.42, r"$f'(b) < 0$",
            color=text_color, fontsize=11, fontfamily='serif', ha='left')
    ax.text(b, -0.30, r'$b$', color=text_color, fontsize=11, fontfamily='serif', ha='center')

    style_axes(ax, (-0.8, 7.0), (-0.8, 5.2))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-20.png')


def fig_example1_sketch():
    """Example 1: arch curve with f(3)=4, f'(3)=0, increasing left, decreasing right."""
    fig, ax = plt.subplots(figsize=(6.4, 4.8))

    f = lambda x: -(x - 3.0)**2 / 3.0 + 4.0

    x = np.linspace(0.0, 6.0, 400)
    ax.plot(x, f(x), color=pt_color, lw=2)

    ax.plot(3, 4, 'o', color=alt_color, markersize=7, zorder=5)
    ax.plot([2.2, 3.8], [4, 4], color=alt_color, lw=1.5, linestyle='--')

    ax.plot([3, 3], [0, 4], color=bar_color, lw=1.0, linestyle=':')
    ax.plot([0, 3], [4, 4], color=bar_color, lw=1.0, linestyle=':')

    ax.text(3, -0.32, r'$3$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(-0.12, 4, r'$4$', color=text_color, fontsize=11, fontfamily='serif', ha='right', va='center')

    ax.text(1.3, f(1.3) + 0.45, 'increasing', color=alt_color,
            fontsize=10, fontfamily='serif', ha='center', style='italic')
    ax.text(4.7, f(4.7) + 0.45, 'decreasing', color=bar_color,
            fontsize=10, fontfamily='serif', ha='center', style='italic')

    style_axes(ax, (-0.5, 6.8), (-0.5, 5.2))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-21.png')


def fig_second_derivative_rule():
    """Second-Derivative Rule: tangent slopes increasing (concave up) vs decreasing (concave down)."""
    fig, axes = plt.subplots(1, 2, figsize=(11.0, 4.2))

    # Left: concave up — f(x) = x^2/2, f''(x) = 1 > 0
    ax = axes[0]
    f1  = lambda x: x**2 / 2.0
    df1 = lambda x: x
    xv = np.linspace(-0.2, 3.5, 200)
    ax.plot(xv, f1(xv), color=pt_color, lw=2)
    for t in [0.6, 1.75, 2.9]:
        plot_tangent(ax, f1, df1, t, 0.55, color=alt_color, lw=1.4)
        ax.plot(t, f1(t), 'o', color=alt_color, markersize=5, zorder=5)
    ax.text(1.75, 5.8, r"$f'' > 0$",
            color=alt_color, fontsize=12, fontfamily='serif', ha='center')
    ax.text(1.75, 5.1, 'concave up: slopes increasing',
            color=text_color, fontsize=10, fontfamily='serif', ha='center', style='italic')
    style_axes(ax, (-0.6, 4.0), (-0.5, 6.8))
    ax.set_xticks([])
    ax.set_yticks([])

    # Right: concave down — f(x) = -x^2/2 + 4.5, f''(x) = -1 < 0
    ax = axes[1]
    f2  = lambda x: -x**2 / 2.0 + 4.5
    df2 = lambda x: -x
    ax.plot(xv, f2(xv), color=pt_color, lw=2)
    for t in [0.6, 1.75, 2.9]:
        plot_tangent(ax, f2, df2, t, 0.55, color=bar_color, lw=1.4)
        ax.plot(t, f2(t), 'o', color=bar_color, markersize=5, zorder=5)
    ax.text(1.75, -0.25, r"$f'' < 0$",
            color=bar_color, fontsize=12, fontfamily='serif', ha='center')
    ax.text(1.75, -0.9, 'concave down: slopes decreasing',
            color=text_color, fontsize=10, fontfamily='serif', ha='center', style='italic')
    style_axes(ax, (-0.6, 4.0), (-1.5, 5.5))
    ax.set_xticks([])
    ax.set_yticks([])

    fig.subplots_adjust(wspace=0.3)
    save(fig, 'ma0-3-22.png')


def fig_example2_sketch():
    """Example 2: curve with relative min at (2,3), inflection at (4,5), relative max at (6,7)."""
    fig, ax = plt.subplots(figsize=(7.2, 5.0))

    # f(x) = -x^3/8 + 3x^2/2 - 9x/2 + 7  satisfies all required conditions
    f  = lambda x: -x**3/8.0 + 3.0*x**2/2.0 - 9.0*x/2.0 + 7.0
    df = lambda x: -3.0*x**2/8.0 + 3.0*x - 9.0/2.0

    x = np.linspace(0.5, 7.5, 400)
    ax.plot(x, f(x), color=pt_color, lw=2)

    # Horizontal tangents at the two extrema
    ax.plot([1.3, 2.7], [3, 3], color=alt_color, lw=1.4, linestyle='--')
    ax.plot([5.3, 6.7], [7, 7], color=alt_color, lw=1.4, linestyle='--')

    # Tangent line at inflection point (4, 5), slope = df(4) = 1.5
    plot_tangent(ax, f, df, 4, 0.8, color=bar_color, lw=1.4, linestyle='--')

    # Mark all three key points
    for xp, yp in [(2, 3), (4, 5), (6, 7)]:
        ax.plot(xp, yp, 'o', color=alt_color, markersize=7, zorder=5)
        ax.plot([xp, xp], [0, yp], color=bar_color, lw=0.9, linestyle=':')

    # x-axis labels
    for xp, lab in [(2, r'$2$'), (4, r'$4$'), (6, r'$6$')]:
        ax.text(xp, -0.35, lab, color=text_color, fontsize=11, fontfamily='serif', ha='center')

    # Annotations
    ax.text(2, 2.42, 'relative min', color=text_color, fontsize=10,
            fontfamily='serif', ha='center', style='italic')
    ax.text(4, 5.5, 'inflection', color=text_color, fontsize=10,
            fontfamily='serif', ha='center', style='italic')
    ax.text(6, 7.5, 'relative max', color=text_color, fontsize=10,
            fontfamily='serif', ha='center', style='italic')

    style_axes(ax, (-0.5, 8.5), (-0.5, 8.8))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-23.png')


def fig_revenue_curve():
    """Fig 24: Revenue curve f(x)=8x-x^2 with tangent lines at x=1,4,7."""
    fig, ax = plt.subplots(figsize=(6.4, 5.0))
    f  = lambda x: 8*x - x**2
    df = lambda x: 8 - 2*x
    x = np.linspace(-0.2, 8.2, 400)
    ax.plot(x, f(x), color=pt_color, lw=2)

    for a in [1.0, 4.0, 7.0]:
        ax.plot(a, f(a), 'o', color=alt_color, markersize=6, zorder=5)
        plot_tangent(ax, f, df, a, 1.0, color=alt_color, lw=1.4, linestyle='--')

    ax.plot([4, 4], [0, 16], color=bar_color, lw=0.9, linestyle=':')
    ax.plot([0, 4], [16, 16], color=bar_color, lw=0.9, linestyle=':')
    ax.text(4, -1.1, r'$4$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(-0.15, 16, r'$16$', color=text_color, fontsize=10,
            fontfamily='serif', ha='right', va='center')

    style_axes(ax, (-0.5, 9.0), (-2.0, 18.0))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-24.png')


def fig_revenue_derivative():
    """Fig 25: Marginal revenue curve f'(x)=8-2x."""
    fig, ax = plt.subplots(figsize=(6.4, 4.6))
    x = np.linspace(-0.2, 8.2, 200)
    ax.plot(x, 8 - 2*x, color=pt_color, lw=2)

    ax.plot(4, 0, 'o', color=alt_color, markersize=7, zorder=5)
    ax.text(4, -1.1, r'$4$', color=text_color, fontsize=11, fontfamily='serif', ha='center')

    ax.plot(1, 6, 'o', color=alt_color, markersize=5, zorder=5)
    ax.plot(7, -6, 'o', color=alt_color, markersize=5, zorder=5)

    style_axes(ax, (-0.5, 9.0), (-10.0, 10.0))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-25.png')


def fig_cost_curve():
    """Fig 26: Cost curve f(x) = x^3/3 - 4x^2 + 18x + 10 with tangent lines."""
    fig, ax = plt.subplots(figsize=(6.4, 5.0))
    f  = lambda x: x**3/3 - 4*x**2 + 18*x + 10
    df = lambda x: x**2 - 8*x + 18
    x = np.linspace(0, 8, 400)
    ax.plot(x, f(x), color=pt_color, lw=2)

    for a in [1.0, 4.0, 7.0]:
        ax.plot(a, f(a), 'o', color=alt_color, markersize=6, zorder=5)
        plot_tangent(ax, f, df, a, 0.8, color=alt_color, lw=1.4, linestyle='--')

    ax.plot([4, 4], [0, f(4)], color=bar_color, lw=0.9, linestyle=':')
    ax.text(4, -2.5, r'$4$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(4.3, f(4) + 1.5, 'inflection\npoint', color=text_color,
            fontsize=10, fontfamily='serif', ha='left', style='italic')

    style_axes(ax, (-0.5, 9.0), (-4.0, 62.0))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-26.png')


def fig_marginal_cost():
    """Fig 27: Marginal cost f'(x)=x^2-8x+18, minimum at x=4."""
    fig, ax = plt.subplots(figsize=(6.4, 4.6))
    x = np.linspace(0, 8, 200)
    ax.plot(x, x**2 - 8*x + 18, color=pt_color, lw=2)

    ax.plot(4, 2, 'o', color=alt_color, markersize=7, zorder=5)
    ax.plot([4, 4], [0, 2], color=bar_color, lw=0.9, linestyle=':')
    ax.plot([0, 4], [2, 2], color=bar_color, lw=0.9, linestyle=':')
    ax.text(4, -0.8, r'$4$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(-0.15, 2, r'$2$', color=text_color, fontsize=10,
            fontfamily='serif', ha='right', va='center')
    ax.text(4, 2.8, 'minimum slope', color=text_color,
            fontsize=10, fontfamily='serif', ha='center', style='italic')

    style_axes(ax, (-0.5, 9.0), (-1.0, 22.0))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-27.png')


def fig_abstract_fprime():
    """Fig 28: y = f'(x) = -(x-3)(x+1)/2, downward parabola, vertex at (1,2)."""
    fig, ax = plt.subplots(figsize=(6.4, 4.8))
    f_prime = lambda x: -(x - 3)*(x + 1)/2
    x = np.linspace(-1.8, 5.0, 400)
    ax.plot(x, f_prime(x), color=pt_color, lw=2)

    ax.plot(1, 2, 'o', color=alt_color, markersize=7, zorder=5)
    ax.plot(3, 0, 'o', color=alt_color, markersize=7, zorder=5)
    ax.plot(2, f_prime(2), 'o', color=alt_color, markersize=5, zorder=5)

    ax.plot([0, 1], [2, 2], color=bar_color, lw=0.9, linestyle=':')
    ax.plot([1, 1], [0, 2], color=bar_color, lw=0.9, linestyle=':')

    ax.text(1, -0.5, r'$1$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(2, -0.5, r'$2$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(3, -0.5, r'$3$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(-0.12, 2, r'$2$', color=text_color, fontsize=10,
            fontfamily='serif', ha='right', va='center')

    style_axes(ax, (-2.0, 5.5), (-5.5, 3.5))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-28.png')


def fig_abstract_f():
    """Fig 29: y = f(x) = -x^3/6 + x^2/2 + 3x/2 + 2, matching f' in fig 28."""
    fig, ax = plt.subplots(figsize=(6.4, 4.8))
    f  = lambda x: -x**3/6 + x**2/2 + 3*x/2 + 2
    df = lambda x: -(x - 3)*(x + 1)/2
    x = np.linspace(-1.8, 5.0, 400)
    ax.plot(x, f(x), color=pt_color, lw=2)

    ax.plot(-1, f(-1), 'o', color=alt_color, markersize=7, zorder=5)
    ax.plot([-1, -1], [0, f(-1)], color=bar_color, lw=0.9, linestyle=':')
    ax.text(-1, -0.6, r'$-1$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(-1, f(-1) - 0.55, 'relative min', color=text_color,
            fontsize=10, fontfamily='serif', ha='center', style='italic')

    ax.plot(3, f(3), 'o', color=alt_color, markersize=7, zorder=5)
    ax.plot([3, 3], [0, f(3)], color=bar_color, lw=0.9, linestyle=':')
    ax.text(3, -0.6, r'$3$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(3, f(3) + 0.4, 'relative max', color=text_color,
            fontsize=10, fontfamily='serif', ha='center', style='italic')

    ax.plot(1, f(1), 'o', color=alt_color, markersize=6, zorder=5)
    plot_tangent(ax, f, df, 1, 0.6, color=alt_color, lw=1.4, linestyle='--')
    ax.text(1, -0.6, r'$1$', color=text_color, fontsize=11, fontfamily='serif', ha='center')

    ax.text(-1.45, f(-1.45) + 0.55, 'decreasing', color=bar_color,
            fontsize=10, fontfamily='serif', ha='center', style='italic')
    ax.text(0.5, f(0.5) + 0.65, 'increasing', color=alt_color,
            fontsize=10, fontfamily='serif', ha='center', style='italic')
    ax.text(4.4, f(4.4) - 0.7, 'decreasing', color=bar_color,
            fontsize=10, fontfamily='serif', ha='center', style='italic')

    style_axes(ax, (-2.0, 5.5), (-4.5, 8.5))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-29.png')


def fig_fdt_cases():
    """Four cases of the First-Derivative Test: local max, local min, no extremum (up), no extremum (down)."""
    fig, axes = plt.subplots(1, 4, figsize=(16.0, 3.8))
    a = 1.0
    xlim = (-0.3, 2.3)
    ylim = (-1.1, 3.2)
    curves = [
        (lambda x: -(x - 1.0)**2 + 2.2,  r"$f' > 0$", r"$f' < 0$", alt_color, alt_color, '(a) Local max'),
        (lambda x:  (x - 1.0)**2 + 0.5,   r"$f' < 0$", r"$f' > 0$", alt_color, alt_color, '(b) Local min'),
        (lambda x:  (x - 1.0)**3 + 1.5,   r"$f' > 0$", r"$f' > 0$", bar_color, bar_color, '(c) No extremum'),
        (lambda x: -(x - 1.0)**3 + 1.5,   r"$f' < 0$", r"$f' < 0$", bar_color, bar_color, '(d) No extremum'),
    ]
    for ax, (f, left_label, right_label, lc, rc, panel_label) in zip(axes, curves):
        x = np.linspace(0.0, 2.0, 200)
        ax.plot(x, f(x), color=pt_color, lw=2)
        ax.plot(a, f(a), 'o', color=alt_color, markersize=7, zorder=4)
        ax.plot([a, a], [0, f(a)], color=bar_color, lw=1.0, linestyle=':')
        ax.text(a, ylim[0] + 0.35, r'$a$', color=text_color, fontsize=11,
                fontfamily='serif', ha='center')
        ax.text(0.38, f(0.38) + 0.28, left_label, color=lc,
                fontsize=10, fontfamily='serif', ha='center')
        ax.text(1.62, f(1.62) + 0.28, right_label, color=rc,
                fontsize=10, fontfamily='serif', ha='center')
        ax.text(1.0, ylim[0] + 0.08, panel_label, color=text_color,
                fontsize=10.5, fontfamily='serif', ha='center')
        style_axes(ax, xlim, ylim)
        ax.set_xticks([])
        ax.set_yticks([])
    fig.subplots_adjust(wspace=0.35)
    save(fig, 'ma0-3-30.png')


def fig_cubic_extrema():
    """f(x) = x^3/3 - 2x^2 + 3x + 1: local max at (1, 7/3), local min at (3, 1)."""
    fig, ax = plt.subplots(figsize=(7.0, 5.0))
    f = lambda x: x**3 / 3 - 2*x**2 + 3*x + 1
    x = np.linspace(-0.6, 4.6, 400)
    ax.plot(x, f(x), color=pt_color, lw=2)
    x1, y1 = 1.0, 7/3
    ax.plot(x1, y1, 'o', color=alt_color, markersize=7, zorder=5)
    ax.plot([x1, x1], [0, y1], color=bar_color, lw=0.9, linestyle=':')
    ax.plot([0, x1], [y1, y1], color=bar_color, lw=0.9, linestyle=':')
    ax.text(x1, -0.2, r'$1$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(-0.15, y1, r'$7/3$', color=text_color, fontsize=10,
            fontfamily='serif', ha='right', va='center')
    ax.text(x1 + 0.15, y1 + 0.22, 'local max', color=text_color,
            fontsize=10, fontfamily='serif', ha='left', style='italic')
    x2, y2 = 3.0, 1.0
    ax.plot(x2, y2, 'o', color=alt_color, markersize=7, zorder=5)
    ax.plot([x2, x2], [0, y2], color=bar_color, lw=0.9, linestyle=':')
    ax.plot([0, x2], [y2, y2], color=bar_color, lw=0.9, linestyle=':')
    ax.text(x2, -0.2, r'$3$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(-0.15, y2, r'$1$', color=text_color, fontsize=10,
            fontfamily='serif', ha='right', va='center')
    ax.text(x2 + 0.15, y2 - 0.28, 'local min', color=text_color,
            fontsize=10, fontfamily='serif', ha='left', style='italic')
    style_axes(ax, (-0.9, 5.1), (-0.6, 3.6))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-31.png')


def fig_no_extremum_cube():
    """f(x) = (3x-1)^3: horizontal tangent at (1/3, 0) with no extremum."""
    fig, ax = plt.subplots(figsize=(6.4, 4.8))
    f = lambda x: (3*x - 1)**3
    x = np.linspace(-0.32, 1.02, 400)
    ax.plot(x, f(x), color=pt_color, lw=2)
    x0 = 1/3
    ax.plot([x0 - 0.22, x0 + 0.22], [0, 0], color=alt_color, lw=1.5, linestyle='--')
    ax.plot(x0, 0, 'o', color=alt_color, markersize=7, zorder=5)
    ax.plot([x0, x0], [f(-0.32), 0], color=bar_color, lw=0.9, linestyle=':')
    ax.text(x0, -1.7, r'$1/3$', color=text_color, fontsize=11,
            fontfamily='serif', ha='center')
    ax.text(x0 + 0.12, 0.85, 'no extremum', color=text_color,
            fontsize=10, fontfamily='serif', ha='left', style='italic')
    style_axes(ax, (-0.5, 1.3), (-8.0, 8.0))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-32.png')


def fig_drug_polynomial():
    """A(t) = -2t^3 + 12t^2 on [0, 6]: local max at (4, 64)."""
    fig, ax = plt.subplots(figsize=(6.4, 4.8))
    A = lambda t: -2*t**3 + 12*t**2
    t = np.linspace(0, 6, 400)
    ax.plot(t, A(t), color=pt_color, lw=2)
    ax.plot(4, 64, 'o', color=alt_color, markersize=7, zorder=5)
    ax.plot([4, 4], [0, 64], color=bar_color, lw=0.9, linestyle=':')
    ax.plot([0, 4], [64, 64], color=bar_color, lw=0.9, linestyle=':')
    ax.plot(0, 0, 'o', color=bar_color, markersize=5, zorder=5)
    ax.plot(6, 0, 'o', color=bar_color, markersize=5, zorder=5)
    ax.text(4, -4.5, r'$4$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(6, -4.5, r'$6$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(-0.2, 64, r'$64$', color=text_color, fontsize=10,
            fontfamily='serif', ha='right', va='center')
    ax.text(4.3, 66, 'peak', color=text_color, fontsize=10,
            fontfamily='serif', ha='left', style='italic')
    style_axes(ax, (-0.5, 7.0), (-8, 75))
    ax.text(7.2, -3, r'$t$ (hours)', color=text_color, fontsize=11,
            fontfamily='serif', ha='center')
    ax.text(-0.2, 77, r'$A(t)$ (mg)', color=text_color, fontsize=10,
            fontfamily='serif', va='bottom')
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-33.png')


def fig_sdt_illustration():
    """SDT two panels: (a) concave-down arch = local max; (b) concave-up bowl = local min."""
    fig, axes = plt.subplots(1, 2, figsize=(11.0, 4.2))
    xlim = (-0.4, 2.4)
    ylim = (-1.2, 3.8)

    ax = axes[0]
    f = lambda x: -(x - 1.0)**2 + 2.5
    x = np.linspace(0.08, 1.92, 200)
    ax.plot(x, f(x), color=pt_color, lw=2)
    ax.plot(1.0, 2.5, 'o', color=alt_color, markersize=7, zorder=5)
    ax.plot([0.45, 1.55], [2.5, 2.5], color=alt_color, lw=1.5, linestyle='--')
    ax.plot([1.0, 1.0], [0, 2.5], color=bar_color, lw=0.9, linestyle=':')
    ax.text(1.0, -0.32, r'$a$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(1.0, 3.15, r"$f'(a)=0,\quad f''(a)<0$", color=alt_color, fontsize=10.5,
            fontfamily='serif', ha='center')
    ax.text(1.0, ylim[0] + 0.14, '(a) local maximum', color=text_color, fontsize=11,
            fontfamily='serif', ha='center', style='italic')
    style_axes(ax, xlim, ylim)
    ax.set_xticks([])
    ax.set_yticks([])

    ax = axes[1]
    f = lambda x: (x - 1.0)**2 + 0.5
    x = np.linspace(0.08, 1.92, 200)
    ax.plot(x, f(x), color=pt_color, lw=2)
    ax.plot(1.0, 0.5, 'o', color=alt_color, markersize=7, zorder=5)
    ax.plot([0.45, 1.55], [0.5, 0.5], color=alt_color, lw=1.5, linestyle='--')
    ax.plot([1.0, 1.0], [0, 0.5], color=bar_color, lw=0.9, linestyle=':')
    ax.text(1.0, -0.32, r'$a$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(1.0, 3.15, r"$f'(a)=0,\quad f''(a)>0$", color=alt_color, fontsize=10.5,
            fontfamily='serif', ha='center')
    ax.text(1.0, ylim[0] + 0.14, '(b) local minimum', color=text_color, fontsize=11,
            fontfamily='serif', ha='center', style='italic')
    style_axes(ax, xlim, ylim)
    ax.set_xticks([])
    ax.set_yticks([])

    fig.subplots_adjust(wspace=0.3)
    save(fig, 'ma0-3-34.png')


def fig_quadratic_sdt():
    """f(x) = x^2/4 - x + 2: parabola with local min at (2, 1)."""
    fig, ax = plt.subplots(figsize=(6.0, 4.6))
    f = lambda x: x**2 / 4 - x + 2
    x = np.linspace(-0.5, 4.5, 200)
    ax.plot(x, f(x), color=pt_color, lw=2)
    ax.plot(2, 1, 'o', color=alt_color, markersize=7, zorder=5)
    ax.plot([1.3, 2.7], [1, 1], color=alt_color, lw=1.5, linestyle='--')
    ax.plot([2, 2], [0, 1], color=bar_color, lw=0.9, linestyle=':')
    ax.plot([0, 2], [1, 1], color=bar_color, lw=0.9, linestyle=':')
    ax.text(2, -0.18, r'$2$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(-0.12, 1, r'$1$', color=text_color, fontsize=10,
            fontfamily='serif', ha='right', va='center')
    ax.text(2.15, 1.28, r'local min $(2,\,1)$', color=text_color, fontsize=10,
            fontfamily='serif', ha='left', style='italic')
    style_axes(ax, (-1.0, 5.2), (-0.4, 4.8))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-35.png')


def fig_cubic_sdt():
    """f(x) = x^3 - 3x^2 + 5: local max (0,5) and local min (2,1) with horizontal tangents."""
    fig, ax = plt.subplots(figsize=(6.4, 5.0))
    f = lambda x: x**3 - 3*x**2 + 5
    x = np.linspace(-0.75, 3.2, 400)
    ax.plot(x, f(x), color=pt_color, lw=2)
    ax.plot(0, 5, 'o', color=alt_color, markersize=7, zorder=5)
    ax.plot([-0.6, 0.6], [5, 5], color=alt_color, lw=1.5, linestyle='--')
    ax.plot([0, 0], [0, 5], color=bar_color, lw=0.9, linestyle=':')
    ax.text(-0.12, 5, r'$(0,\,5)$', color=text_color, fontsize=10,
            fontfamily='serif', ha='right', va='center')
    ax.text(0, 5.45, 'local max', color=text_color, fontsize=10,
            fontfamily='serif', ha='center', style='italic')
    ax.plot(2, 1, 'o', color=alt_color, markersize=7, zorder=5)
    ax.plot([1.4, 2.6], [1, 1], color=alt_color, lw=1.5, linestyle='--')
    ax.plot([2, 2], [0, 1], color=bar_color, lw=0.9, linestyle=':')
    ax.text(2.15, 1, r'$(2,\,1)$', color=text_color, fontsize=10,
            fontfamily='serif', ha='left', va='center')
    ax.text(2, 0.45, 'local min', color=text_color, fontsize=10,
            fontfamily='serif', ha='center', style='italic')
    style_axes(ax, (-1.2, 3.8), (-0.5, 6.5))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-36.png')


def fig_cubic_full_sketch():
    """f(x) = x^3 - 3x^2 + 5: full sketch with local max (0,5), inflection (1,3), min (2,1)."""
    fig, ax = plt.subplots(figsize=(6.4, 5.0))
    f  = lambda x: x**3 - 3*x**2 + 5
    df = lambda x: 3*x**2 - 6*x
    x = np.linspace(-0.75, 3.2, 400)
    ax.plot(x, f(x), color=pt_color, lw=2)
    ax.plot(0, 5, 'o', color=alt_color, markersize=7, zorder=5)
    ax.plot([-0.6, 0.6], [5, 5], color=alt_color, lw=1.5, linestyle='--')
    ax.plot([0, 0], [0, 5], color=bar_color, lw=0.9, linestyle=':')
    ax.text(-0.12, 5, r'$(0,\,5)$', color=text_color, fontsize=10,
            fontfamily='serif', ha='right', va='center')
    ax.plot(1, 3, 'o', color=bar_color, markersize=7, zorder=5)
    plot_tangent(ax, f, df, 1, 0.55, color=bar_color, lw=1.4, linestyle='--')
    ax.plot([1, 1], [0, 3], color=bar_color, lw=0.9, linestyle=':')
    ax.text(1.12, 3, r'$(1,\,3)$', color=text_color, fontsize=10,
            fontfamily='serif', ha='left', va='center')
    ax.text(1.55, 3.6, 'inflection', color=text_color, fontsize=10,
            fontfamily='serif', ha='left', style='italic')
    ax.plot(2, 1, 'o', color=alt_color, markersize=7, zorder=5)
    ax.plot([1.4, 2.6], [1, 1], color=alt_color, lw=1.5, linestyle='--')
    ax.plot([2, 2], [0, 1], color=bar_color, lw=0.9, linestyle=':')
    ax.text(2.15, 1, r'$(2,\,1)$', color=text_color, fontsize=10,
            fontfamily='serif', ha='left', va='center')
    style_axes(ax, (-1.2, 3.8), (-0.5, 6.5))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-37.png')


def fig_neg_cubic_sketch():
    """f(x) = -x^3/3 + 3x^2 - 5x: local min (1,-7/3), inflection (3,3), local max (5,25/3)."""
    fig, ax = plt.subplots(figsize=(7.0, 5.2))
    f  = lambda x: -x**3/3 + 3*x**2 - 5*x
    df = lambda x: -x**2 + 6*x - 5
    x = np.linspace(-0.3, 6.3, 400)
    ax.plot(x, f(x), color=pt_color, lw=2)
    x1, y1 = 1.0, -7/3
    ax.plot(x1, y1, 'o', color=alt_color, markersize=7, zorder=5)
    ax.plot([0.42, 1.58], [y1, y1], color=alt_color, lw=1.5, linestyle='--')
    ax.plot([x1, x1], [0, y1], color=bar_color, lw=0.9, linestyle=':')
    ax.text(x1, -0.38, r'$1$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(-0.12, y1, r'$-\frac{7}{3}$', color=text_color, fontsize=10,
            fontfamily='serif', ha='right', va='center')
    ax.text(x1 + 0.2, y1 - 0.6, 'local min', color=text_color, fontsize=10,
            fontfamily='serif', ha='left', style='italic')
    x2, y2 = 3.0, 3.0
    ax.plot(x2, y2, 'o', color=bar_color, markersize=7, zorder=5)
    plot_tangent(ax, f, df, x2, 0.75, color=bar_color, lw=1.4, linestyle='--')
    ax.plot([x2, x2], [0, y2], color=bar_color, lw=0.9, linestyle=':')
    ax.text(x2, -0.38, r'$3$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(x2 + 0.18, y2 + 0.45, 'inflection', color=text_color, fontsize=10,
            fontfamily='serif', ha='left', style='italic')
    x3, y3 = 5.0, 25/3
    ax.plot(x3, y3, 'o', color=alt_color, markersize=7, zorder=5)
    ax.plot([4.42, 5.58], [y3, y3], color=alt_color, lw=1.5, linestyle='--')
    ax.plot([x3, x3], [0, y3], color=bar_color, lw=0.9, linestyle=':')
    ax.plot([0, x3], [y3, y3], color=bar_color, lw=0.9, linestyle=':')
    ax.text(x3, -0.38, r'$5$', color=text_color, fontsize=11, fontfamily='serif', ha='center')
    ax.text(-0.12, y3, r'$\frac{25}{3}$', color=text_color, fontsize=10,
            fontfamily='serif', ha='right', va='center')
    ax.text(x3 - 0.2, y3 + 0.55, 'local max', color=text_color, fontsize=10,
            fontfamily='serif', ha='right', style='italic')
    style_axes(ax, (-0.8, 7.2), (-4.0, 11.0))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-38.png')


def fig_x4_min():
    """f(x) = x^4: local min at (0,0) where f''(0)=0 — SDT is inconclusive."""
    fig, ax = plt.subplots(figsize=(6.0, 4.6))
    x = np.linspace(-1.3, 1.3, 300)
    ax.plot(x, x**4, color=pt_color, lw=2)
    ax.plot(0, 0, 'o', color=alt_color, markersize=7, zorder=5)
    ax.text(0.1, 0.35, 'relative minimum', color=text_color, fontsize=10,
            fontfamily='serif', ha='left', style='italic')
    style_axes(ax, (-1.8, 1.8), (-0.3, 3.5))
    ax.set_xticks([])
    ax.set_yticks([])
    save(fig, 'ma0-3-39.png')


if __name__ == '__main__':
    fig_increasing_decreasing()
    fig_five_variations()
    fig_relative_extrema()
    fig_abs_extrema()
    fig_drug_concentration()
    fig_profit()
    fig_changing_slopes()
    fig_daylight_hours()
    fig_slope_decreasing()
    fig_slope_increasing()
    fig_concavity()
    fig_inflection_point()
    fig_example3()
    fig_intercepts()
    fig_undefined_points()
    fig_asymptotes()
    fig_vertical_asymptote()
    fig_slope_reading_problem()
    fig_describe_graph_problem()
    fig_first_derivative_rule()
    fig_example1_sketch()
    fig_second_derivative_rule()
    fig_example2_sketch()
    fig_revenue_curve()
    fig_revenue_derivative()
    fig_cost_curve()
    fig_marginal_cost()
    fig_abstract_fprime()
    fig_abstract_f()
    fig_fdt_cases()
    fig_cubic_extrema()
    fig_no_extremum_cube()
    fig_drug_polynomial()
    fig_sdt_illustration()
    fig_quadratic_sdt()
    fig_cubic_sdt()
    fig_cubic_full_sketch()
    fig_neg_cubic_sketch()
    fig_x4_min()

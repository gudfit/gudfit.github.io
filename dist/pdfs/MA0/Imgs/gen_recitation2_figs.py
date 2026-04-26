"""Generate Recitation 2 figures: visualisations for the differentiation rules
and rate-of-change examples."""

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np

OUT_DIR = '/home/crow/Documents/gudfit/public/pdfs/MA0/Imgs'

bar_color = '#8a8a8a'
text_color = '#b0b0b0'
pt_color = '#cc3333'
alt_color = '#3a6fa8'
acc_color = '#2c8a55'


def style_axes(ax, xlim, ylim, xlabel='$x$', ylabel='$y$',
               xticks=None, yticks=None):
    ax.set_xlim(*xlim)
    ax.set_ylim(*ylim)
    for side in ('top', 'right'):
        ax.spines[side].set_visible(False)
    for side in ('left', 'bottom'):
        ax.spines[side].set_color(bar_color)
        ax.spines[side].set_position('zero')
        ax.spines[side].set_linewidth(1.2)
    if xticks is None:
        xticks = [t for t in range(int(np.ceil(xlim[0])),
                                   int(np.floor(xlim[1])) + 1) if t != 0]
    if yticks is None:
        yticks = [t for t in range(int(np.ceil(ylim[0])),
                                   int(np.floor(ylim[1])) + 1) if t != 0]
    ax.set_xticks(xticks)
    ax.set_yticks(yticks)
    ax.tick_params(colors=text_color, labelsize=9)
    for lab in ax.get_xticklabels() + ax.get_yticklabels():
        lab.set_fontfamily('serif')
    ax.annotate('', xy=(xlim[1], 0), xytext=(xlim[1] - 0.01, 0),
                arrowprops=dict(arrowstyle='->', color=bar_color, lw=1.2))
    ax.annotate('', xy=(0, ylim[1]), xytext=(0, ylim[1] - 0.01),
                arrowprops=dict(arrowstyle='->', color=bar_color, lw=1.2))
    pad_x = 0.02 * (xlim[1] - xlim[0])
    pad_y = 0.02 * (ylim[1] - ylim[0])
    ax.text(xlim[1] + pad_x, -pad_y, xlabel, color=text_color,
            fontsize=11, fontfamily='serif', va='top')
    ax.text(pad_x, ylim[1] + pad_y, ylabel, color=text_color,
            fontsize=11, fontfamily='serif', va='bottom')


def save(fig, name):
    fig.savefig(f'{OUT_DIR}/{name}', dpi=180, bbox_inches='tight',
                transparent=True, pad_inches=0.2)
    plt.close(fig)
    print(f'Saved {name}')


def fig_constant_multiple():
    fig, ax = plt.subplots(figsize=(6.0, 5.6))
    x = np.linspace(-1.55, 1.55, 400)
    ax.plot(x, x ** 3, color=pt_color, lw=2)
    ax.plot(x, 2 * x ** 3, color=alt_color, lw=2)

    a = 1
    f_a, fp_a = 1, 3
    g_a, gp_a = 2, 6
    xt = np.linspace(0.2, 1.8, 50)
    ax.plot(xt, f_a + fp_a * (xt - a), color=pt_color, lw=1.0, ls='--', alpha=0.85)
    ax.plot(xt, g_a + gp_a * (xt - a), color=alt_color, lw=1.0, ls='--', alpha=0.85)
    ax.plot(a, f_a, 'o', color=pt_color, markersize=6, zorder=4)
    ax.plot(a, g_a, 'o', color=alt_color, markersize=6, zorder=4)

    ax.text(1.55, 0.6, r'$f(x) = x^{3}$', color=pt_color,
            fontsize=11, fontfamily='serif')
    ax.text(1.05, 5.6, r'$2 f(x) = 2 x^{3}$', color=alt_color,
            fontsize=11, fontfamily='serif')
    ax.text(1.65, 2.6, r'slope $3$', color=pt_color,
            fontsize=10, fontfamily='serif')
    ax.text(1.65, 5.0, r'slope $6$', color=alt_color,
            fontsize=10, fontfamily='serif')

    style_axes(ax, (-1.9, 2.6), (-7.5, 8.5))
    save(fig, 'ma0-r2-1.png')


def fig_sum_rule():
    fig, ax = plt.subplots(figsize=(6.0, 5.6))
    x = np.linspace(-2.0, 2.0, 400)
    ax.plot(x, x ** 3, color=pt_color, lw=2)
    ax.plot(x, 3 * x, color=alt_color, lw=2)
    ax.plot(x, x ** 3 + 3 * x, color=acc_color, lw=2)

    ax.text(1.4, 1.5, r'$f(x) = x^{3}$', color=pt_color,
            fontsize=11, fontfamily='serif')
    ax.text(0.6, 5.0, r'$g(x) = 3 x$', color=alt_color,
            fontsize=11, fontfamily='serif')
    ax.text(-1.95, -10.5, r'$f(x) + g(x) = x^{3} + 3 x$', color=acc_color,
            fontsize=11, fontfamily='serif')

    style_axes(ax, (-2.4, 2.6), (-15, 15),
               yticks=[-12, -8, -4, 4, 8, 12])
    save(fig, 'ma0-r2-2.png')


def fig_horizontal_tangents():
    fig, ax = plt.subplots(figsize=(6.6, 5.0))
    x = np.linspace(-1.0, 4.3, 400)
    ax.plot(x, x ** 4 - 4 * x ** 3, color=pt_color, lw=2)

    ax.plot([-0.7, 1.0], [0, 0], color=alt_color, lw=1.4, ls='--')
    ax.plot([2.1, 4.0], [-27, -27], color=alt_color, lw=1.4, ls='--')

    ax.plot(0, 0, 'o', color=alt_color, markersize=7, zorder=4)
    ax.plot(3, -27, 'o', color=alt_color, markersize=7, zorder=4)

    ax.annotate(r'$(0, 0)$', xy=(0, 0), xytext=(-1.0, 6),
                color=text_color, fontsize=10, fontfamily='serif',
                arrowprops=dict(arrowstyle='-', color=bar_color, lw=0.8))
    ax.annotate(r'$(3, -27)$', xy=(3, -27), xytext=(3.3, -19),
                color=text_color, fontsize=10, fontfamily='serif',
                arrowprops=dict(arrowstyle='-', color=bar_color, lw=0.8))
    ax.text(-0.9, -22, r'$y = x^{4} - 4 x^{3}$', color=pt_color,
            fontsize=11, fontfamily='serif')

    style_axes(ax, (-1.4, 4.7), (-34, 13),
               yticks=[-30, -20, -10, 10])
    save(fig, 'ma0-r2-3.png')


def fig_linear_approx_sqrt():
    fig, ax = plt.subplots(figsize=(6.6, 5.0))
    x = np.linspace(0.4, 16, 400)
    ax.plot(x, np.sqrt(x), color=pt_color, lw=2)

    xt = np.linspace(5, 14, 50)
    ax.plot(xt, 3 + (1 / 6) * (xt - 9), color=alt_color, lw=1.5)

    ax.plot(9, 3, 'o', color=pt_color, markersize=7, zorder=4)
    ax.plot([10, 10], [0, 3 + 1 / 6], color=bar_color, lw=0.8, ls=':')
    ax.plot(10, np.sqrt(10), 'o', color=acc_color, markersize=6, zorder=4)
    ax.plot(10, 3 + 1 / 6, 's', color=alt_color, markersize=6, zorder=4)

    ax.annotate(r'$(9, 3)$', xy=(9, 3), xytext=(7.0, 3.6),
                color=text_color, fontsize=10, fontfamily='serif',
                arrowprops=dict(arrowstyle='-', color=bar_color, lw=0.8))
    ax.text(10.5, 3.5, r'tangent: $3 + \frac{1}{6}$',
            color=alt_color, fontsize=10, fontfamily='serif')
    ax.text(10.5, 3.0, r'curve: $\sqrt{10}$',
            color=acc_color, fontsize=10, fontfamily='serif')
    ax.text(13.5, 1.6, r'$y = \sqrt{x}$',
            color=pt_color, fontsize=11, fontfamily='serif')

    style_axes(ax, (-0.5, 17), (-0.6, 5),
               yticks=[1, 2, 3, 4])
    save(fig, 'ma0-r2-4.png')


def fig_signups_decay():
    fig, ax = plt.subplots(figsize=(6.6, 5.0))
    t = np.linspace(0, 14, 400)
    N = 4 + 16 / (t + 1) ** 2
    ax.plot(t, N, color=pt_color, lw=2)

    a, Na, Np_a = 3, 5, -0.5
    tt = np.linspace(1, 6, 50)
    ax.plot(tt, Na + Np_a * (tt - a), color=alt_color, lw=1.4, ls='--')

    ax.plot(a, Na, 'o', color=pt_color, markersize=7, zorder=4)
    ax.annotate(r'$(3, 5)$, slope $-\frac{1}{2}$',
                xy=(3, 5), xytext=(4.5, 8),
                color=alt_color, fontsize=10, fontfamily='serif',
                arrowprops=dict(arrowstyle='-', color=bar_color, lw=0.8))
    ax.text(8, 12, r'$N(t) = 4 + \dfrac{16}{(t + 1)^{2}}$',
            color=pt_color, fontsize=11, fontfamily='serif')

    style_axes(ax, (-0.6, 15), (-1, 22),
               xticks=[2, 4, 6, 8, 10, 12, 14],
               yticks=[4, 8, 12, 16, 20])
    pad_x = 0.02 * (15 - (-0.6))
    pad_y = 0.02 * (22 - (-1))
    ax.text(15 + pad_x, -pad_y, r'$t$ (days)', color=text_color,
            fontsize=11, fontfamily='serif', va='top')
    ax.text(pad_x, 22 + pad_y, r'$N$ (thousands)', color=text_color,
            fontsize=11, fontfamily='serif', va='bottom')
    save(fig, 'ma0-r2-5.png')


def fig_secant_to_tangent():
    fig, ax = plt.subplots(figsize=(6.4, 5.4))
    x = np.linspace(0.3, 2.3, 400)
    ax.plot(x, x ** 2, color=pt_color, lw=2)

    P = (1, 1)
    secants = [(2, 4, '#a23636'),
               (1.4, 1.96, '#5577aa'),
               (1.1, 1.21, '#2c8a55')]
    for (qx, qy, c) in secants:
        slope = (qy - P[1]) / (qx - P[0])
        xs = np.linspace(0.4, max(2.4, qx + 0.1), 50)
        ax.plot(xs, P[1] + slope * (xs - P[0]), color=c, lw=1.0, ls='--', alpha=0.9)
        ax.plot(qx, qy, 'o', color=c, markersize=5, zorder=3)

    xt = np.linspace(0.3, 2.4, 50)
    ax.plot(xt, 1 + 2 * (xt - 1), color='black', lw=1.6)
    ax.plot(1, 1, 'o', color=pt_color, markersize=7, zorder=5)

    ax.text(2.05, 4.2, 'secant slope $3$', color='#a23636',
            fontsize=9, fontfamily='serif')
    ax.text(1.5, 2.2, 'slope $2.4$', color='#5577aa',
            fontsize=9, fontfamily='serif')
    ax.text(1.15, 1.45, 'slope $2.1$', color='#2c8a55',
            fontsize=9, fontfamily='serif')
    ax.text(2.1, 5.2, 'tangent slope $2$', color='black',
            fontsize=9, fontfamily='serif')
    ax.text(0.4, 4.4, r'$y = x^{2}$', color=pt_color,
            fontsize=11, fontfamily='serif')

    style_axes(ax, (-0.3, 2.7), (-0.6, 5.6),
               yticks=[1, 2, 3, 4, 5])
    save(fig, 'ma0-r2-6.png')


def fig_population():
    fig, ax = plt.subplots(figsize=(6.6, 5.0))
    t = np.linspace(15, 80, 400)
    p = 22 - 0.2 * t + 0.0175 * t ** 2
    ax.plot(t, p, color=pt_color, lw=2)

    xs = np.linspace(15, 65, 50)
    ax.plot(xs, 25 + 1.2 * (xs - 20), color=alt_color, lw=1.3, ls='--')

    xt = np.linspace(15, 75, 50)
    ax.plot(xt, 25 + 0.5 * (xt - 20), color=acc_color, lw=1.6)

    ax.plot(20, 25, 'o', color=pt_color, markersize=7, zorder=4)
    ax.plot(60, 73, 'o', color=pt_color, markersize=7, zorder=4)

    ax.annotate(r'$(20, 25)$', xy=(20, 25), xytext=(22, 12),
                color=text_color, fontsize=10, fontfamily='serif',
                arrowprops=dict(arrowstyle='-', color=bar_color, lw=0.8))
    ax.annotate(r'$(60, 73)$', xy=(60, 73), xytext=(40, 88),
                color=text_color, fontsize=10, fontfamily='serif',
                arrowprops=dict(arrowstyle='-', color=bar_color, lw=0.8))
    ax.text(36, 30, 'secant slope $1.2$', color=alt_color,
            fontsize=10, fontfamily='serif')
    ax.text(60, 42, 'tangent slope $0.5$', color=acc_color,
            fontsize=10, fontfamily='serif')

    style_axes(ax, (-3, 90), (-5, 110),
               xticks=[20, 40, 60, 80],
               yticks=[20, 40, 60, 80, 100])
    pad_x = 0.02 * (90 - (-3))
    pad_y = 0.02 * (110 - (-5))
    ax.text(90 + pad_x, -pad_y, r'years after $1900$', color=text_color,
            fontsize=11, fontfamily='serif', va='top')
    ax.text(pad_x, 110 + pad_y, r'$f$ (thousands)', color=text_color,
            fontsize=11, fontfamily='serif', va='bottom')
    save(fig, 'ma0-r2-7.png')


def fig_stone_trajectory():
    fig, ax = plt.subplots(figsize=(6.6, 5.4))
    t = np.linspace(0, 8.2, 400)
    s = -5 * t ** 2 + 40 * t + 1
    ax.plot(t, s, color=pt_color, lw=2)

    a = 2
    sa = -5 * a ** 2 + 40 * a + 1
    sa_p = 20
    tt = np.linspace(0.4, 4.0, 50)
    ax.plot(tt, sa + sa_p * (tt - a), color=alt_color, lw=1.4, ls='--')

    ax.plot([0, 8.2], [76, 76], color=acc_color, lw=1.0, ls=':')
    ax.plot(3, 76, 'o', color=acc_color, markersize=6, zorder=4)
    ax.plot(5, 76, 'o', color=acc_color, markersize=6, zorder=4)
    ax.plot(a, sa, 'o', color=pt_color, markersize=7, zorder=4)

    ax.annotate(r'$(2, 61)$, slope $20$', xy=(2, 61), xytext=(2.5, 35),
                color=alt_color, fontsize=10, fontfamily='serif',
                arrowprops=dict(arrowstyle='-', color=bar_color, lw=0.8))
    ax.text(0.3, 80, r'$h = 76$', color=acc_color,
            fontsize=10, fontfamily='serif')
    ax.text(5.5, 18, r'$s(t) = -5 t^{2} + 40 t + 1$', color=pt_color,
            fontsize=10, fontfamily='serif')

    style_axes(ax, (-0.4, 8.8), (-12, 100),
               xticks=[2, 4, 6, 8],
               yticks=[20, 40, 60, 80])
    pad_x = 0.02 * (8.8 - (-0.4))
    pad_y = 0.02 * (100 - (-12))
    ax.text(8.8 + pad_x, -pad_y, r'$t$ (seconds)', color=text_color,
            fontsize=11, fontfamily='serif', va='top')
    ax.text(pad_x, 100 + pad_y, r'$s$ (metres)', color=text_color,
            fontsize=11, fontfamily='serif', va='bottom')
    save(fig, 'ma0-r2-8.png')


def fig_step_h_approximation():
    fig, ax = plt.subplots(figsize=(6.6, 5.4))
    x = np.linspace(0.3, 4.0, 400)
    f = 0.5 * x ** 2 + 0.5
    ax.plot(x, f, color=pt_color, lw=2)

    a = 1.6
    h = 1.4
    fa = 0.5 * a ** 2 + 0.5
    fpa = a
    fah = 0.5 * (a + h) ** 2 + 0.5

    xt = np.linspace(0.6, 3.4, 50)
    ax.plot(xt, fa + fpa * (xt - a), color=alt_color, lw=1.4, ls='--')

    # vertical guides at a and a+h
    ax.plot([a, a], [0, fa], color=bar_color, lw=0.8, ls=':')
    ax.plot([a + h, a + h], [0, fah], color=bar_color, lw=0.8, ls=':')

    # horizontal at fa from a to a+h
    ax.plot([a, a + h], [fa, fa], color=bar_color, lw=0.8, ls=':')

    # change along curve
    ax.annotate('', xy=(a + h + 0.05, fah), xytext=(a + h + 0.05, fa),
                arrowprops=dict(arrowstyle='<->', color=acc_color, lw=1.2))
    ax.text(a + h + 0.12, (fa + fah) / 2, r'$f(a + h) - f(a)$',
            color=acc_color, fontsize=10, fontfamily='serif', va='center')

    # change along tangent
    tangent_at_h = fa + fpa * h
    ax.annotate('', xy=(a + h - 0.05, tangent_at_h), xytext=(a + h - 0.05, fa),
                arrowprops=dict(arrowstyle='<->', color=alt_color, lw=1.2))
    ax.text(a + h - 0.65, (fa + tangent_at_h) / 2, r"$f'(a) \cdot h$",
            color=alt_color, fontsize=10, fontfamily='serif', va='center')

    # h step at the bottom
    ax.annotate('', xy=(a + h, 0.05), xytext=(a, 0.05),
                arrowprops=dict(arrowstyle='<->', color=bar_color, lw=1.0))
    ax.text((a + a + h) / 2, 0.20, r'$h$',
            color=text_color, fontsize=11, fontfamily='serif', ha='center')

    ax.plot(a, fa, 'o', color=pt_color, markersize=6, zorder=4)
    ax.plot(a + h, fah, 'o', color=acc_color, markersize=6, zorder=4)
    ax.plot(a + h, tangent_at_h, 's', color=alt_color, markersize=6, zorder=4)

    ax.text(a - 0.05, -0.45, r'$a$', color=text_color,
            fontsize=11, fontfamily='serif', ha='center')
    ax.text(a + h - 0.05, -0.45, r'$a + h$', color=text_color,
            fontsize=11, fontfamily='serif', ha='center')
    ax.text(0.4, 7.3, r'$y = f(x)$', color=pt_color,
            fontsize=11, fontfamily='serif')
    ax.text(0.4, 2.4, r'tangent at $a$', color=alt_color,
            fontsize=10, fontfamily='serif')

    style_axes(ax, (-0.2, 4.5), (-1.0, 9),
               xticks=[1, 2, 3, 4],
               yticks=[2, 4, 6, 8])
    save(fig, 'ma0-r2-9.png')


if __name__ == '__main__':
    fig_constant_multiple()
    fig_sum_rule()
    fig_horizontal_tangents()
    fig_linear_approx_sqrt()
    fig_signups_decay()
    fig_secant_to_tangent()
    fig_population()
    fig_stone_trajectory()
    fig_step_h_approximation()

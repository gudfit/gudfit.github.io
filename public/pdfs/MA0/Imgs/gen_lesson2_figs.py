"""Generate Lesson 2 figures: a smooth curve with three labelled points showing varying rates of change."""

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


def fig_three_points():
    fig, ax = plt.subplots(figsize=(6.4, 5.0))
    x = np.linspace(-0.3, 6.5, 600)
    y = -0.18 * (x - 1.2) * (x - 4.0) * (x - 6.2) + 1.4

    def f(t):
        return -0.18 * (t - 1.2) * (t - 4.0) * (t - 6.2) + 1.4

    def fp(t):
        return -0.18 * ((t - 4.0) * (t - 6.2) + (t - 1.2) * (t - 6.2) + (t - 1.2) * (t - 4.0))

    ax.plot(x, y, color=pt_color, lw=2)

    pts = [
        (2.7, 'A', 'left'),
        (3.8, 'B', 'left'),
        (6.0, 'C', 'right'),
    ]

    for (xi, label, side) in pts:
        yi = f(xi)
        slope = fp(xi)
        ax.plot(xi, yi, 'o', color=alt_color, markersize=7, zorder=4)
        dx = 0.7
        ax.plot([xi - dx, xi + dx], [yi - slope * dx, yi + slope * dx],
                color=alt_color, lw=1.6, alpha=0.85)
        if side == 'left':
            ax.text(xi - 0.25, yi + 0.4, f'${label}$', color=alt_color,
                    fontsize=13, fontfamily='serif', ha='right')
        else:
            ax.text(xi + 0.25, yi + 0.4, f'${label}$', color=alt_color,
                    fontsize=13, fontfamily='serif', ha='left')

    ax.text(5.6, 5.4, r'$y = f(x)$', color=pt_color, fontsize=12, fontfamily='serif')
    style_axes(ax, (-0.6, 7.2), (-0.6, 6.2))
    save(fig, 'ma0-2-1.png')


def fig_property1_unit_step():
    fig, ax = plt.subplots(figsize=(5.6, 4.6))
    x = np.linspace(-0.5, 5.0, 400)
    m = 0.7
    b = 0.6
    y = m * x + b
    ax.plot(x, y, color=pt_color, lw=2)

    px, py = 1.4, m * 1.4 + b
    qx, qy = px + 1.0, py
    rx, ry = qx, m * qx + b

    ax.plot([px, qx], [py, qy], color=bar_color, lw=1.2, linestyle=':')
    ax.plot([qx, rx], [qy, ry], color=bar_color, lw=1.2, linestyle=':')

    ax.plot(px, py, 'o', color=alt_color, markersize=7, zorder=4)
    ax.plot(qx, qy, 'o', color=bar_color, markersize=6, zorder=4)
    ax.plot(rx, ry, 'o', color=alt_color, markersize=7, zorder=4)

    ax.text(px - 0.18, py + 0.08, '$P$', color=alt_color, fontsize=12,
            fontfamily='serif', ha='right')
    ax.text(qx + 0.05, qy - 0.32, '$Q$', color=text_color, fontsize=12,
            fontfamily='serif')
    ax.text(rx + 0.12, ry + 0.05, '$R$', color=alt_color, fontsize=12,
            fontfamily='serif')

    ax.text((px + qx) / 2, py - 0.34, r'$1$', color=text_color, fontsize=11,
            fontfamily='serif', ha='center')
    ax.text(qx + 0.10, (qy + ry) / 2, r'$m$', color=text_color, fontsize=11,
            fontfamily='serif')

    ax.text(3.6, m * 3.6 + b + 0.3, r'$y = mx + b$', color=pt_color,
            fontsize=12, fontfamily='serif')
    style_axes(ax, (-0.8, 5.6), (-0.6, 4.8))
    save(fig, 'ma0-2-2.png')


def fig_property2_two_points():
    fig, ax = plt.subplots(figsize=(5.8, 4.8))
    x = np.linspace(-0.6, 5.6, 400)
    m = 0.55
    b = 0.4
    y = m * x + b
    ax.plot(x, y, color=pt_color, lw=2)

    x1, x2 = 0.8, 4.2
    y1, y2 = m * x1 + b, m * x2 + b

    ax.plot([x1, x2], [y1, y1], color=bar_color, lw=1.2, linestyle=':')
    ax.plot([x2, x2], [y1, y2], color=bar_color, lw=1.2, linestyle=':')

    ax.plot(x1, y1, 'o', color=alt_color, markersize=7, zorder=4)
    ax.plot(x2, y2, 'o', color=alt_color, markersize=7, zorder=4)

    ax.text(x1 - 0.12, y1 + 0.18, r'$(x_1,\, y_1)$', color=alt_color,
            fontsize=11, fontfamily='serif', ha='right')
    ax.text(x2 + 0.12, y2 + 0.05, r'$(x_2,\, y_2)$', color=alt_color,
            fontsize=11, fontfamily='serif')

    ax.text((x1 + x2) / 2, y1 - 0.36, r'$x_2 - x_1$', color=text_color,
            fontsize=11, fontfamily='serif', ha='center')
    ax.text(x2 + 0.10, (y1 + y2) / 2, r'$y_2 - y_1$', color=text_color,
            fontsize=11, fontfamily='serif')

    style_axes(ax, (-0.9, 6.0), (-0.6, 4.4))
    save(fig, 'ma0-2-3.png')


def fig_sketch_two_lines():
    fig, ax = plt.subplots(figsize=(6.0, 5.4))
    x = np.linspace(-3.5, 5.0, 400)

    y1 = 2 * x - 8
    ax.plot(x, y1, color=pt_color, lw=2)
    ax.plot(3, -2, 'o', color=alt_color, markersize=7, zorder=4)
    ax.plot(4, 0, 'o', color=bar_color, markersize=5, zorder=4)
    ax.plot([3, 4], [-2, -2], color=bar_color, lw=1.0, linestyle=':')
    ax.plot([4, 4], [-2, 0], color=bar_color, lw=1.0, linestyle=':')
    ax.text(3.0, -2.8, r'$(3, -2)$', color=alt_color, fontsize=11,
            fontfamily='serif', ha='center')
    ax.text(4.6, 1.0, r'$y = 2x - 8$', color=pt_color, fontsize=11,
            fontfamily='serif', ha='right')

    y2 = -0.75 * x + 3.25
    ax.plot(x, y2, color=alt_color, lw=2)
    ax.plot(-1, 4, 'o', color=alt_color, markersize=7, zorder=4)
    ax.plot(0, 3.25, 'o', color=bar_color, markersize=5, zorder=4)
    ax.plot([-1, 0], [4, 4], color=bar_color, lw=1.0, linestyle=':')
    ax.plot([0, 0], [4, 3.25], color=bar_color, lw=1.0, linestyle=':')
    ax.text(-1.3, 4.4, r'$(-1, 4)$', color=alt_color, fontsize=11,
            fontfamily='serif', ha='right')
    ax.text(-3.0, 5.2, r'$y = -\frac{3}{4} x + \frac{13}{4}$', color=alt_color,
            fontsize=11, fontfamily='serif')

    style_axes(ax, (-3.8, 5.4), (-4.6, 6.4))
    save(fig, 'ma0-2-4.png')


def fig_parallel_perp():
    fig, axes = plt.subplots(1, 2, figsize=(11.0, 4.8))

    ax = axes[0]
    x = np.linspace(-3.0, 3.0, 400)
    ax.plot(x, 0.6 * x + 1.0, color=pt_color, lw=2)
    ax.plot(x, 0.6 * x - 1.5, color=alt_color, lw=2)
    ax.text(2.0, 2.7, r'slope $m$', color=pt_color, fontsize=11, fontfamily='serif')
    ax.text(2.0, 0.2, r'slope $m$', color=alt_color, fontsize=11, fontfamily='serif')
    ax.text(-2.6, 3.5, 'parallel', color=text_color, fontsize=12,
            fontfamily='serif', style='italic')
    style_axes(ax, (-3.4, 3.6), (-3.6, 4.0))

    ax = axes[1]
    x = np.linspace(-3.0, 3.0, 400)
    ax.plot(x, 0.6 * x, color=pt_color, lw=2)
    ax.plot(x, -1.0 / 0.6 * x, color=alt_color, lw=2)
    ax.text(2.4, 1.85, r'slope $m$', color=pt_color, fontsize=11, fontfamily='serif')
    ax.text(-2.0, 3.4, r'slope $-\frac{1}{m}$', color=alt_color, fontsize=11,
            fontfamily='serif')
    ax.text(-2.6, -3.0, 'perpendicular', color=text_color, fontsize=12,
            fontfamily='serif', style='italic')
    style_axes(ax, (-3.4, 3.6), (-3.6, 4.0))

    fig.subplots_adjust(wspace=0.3)
    save(fig, 'ma0-2-5.png')


def fig_aircraft_descent():
    fig, ax = plt.subplots(figsize=(6.4, 4.6))
    t = np.linspace(0, 155, 400)
    h = 31000 - 200 * t
    ax.plot(t, h, color=pt_color, lw=2)
    ax.plot(0, 31000, 'o', color=alt_color, markersize=7, zorder=4)
    ax.plot(15, 28000, 'o', color=alt_color, markersize=7, zorder=4)
    ax.plot(155, 0, 'o', color=alt_color, markersize=7, zorder=4)
    ax.plot([15, 15], [0, 28000], color=bar_color, lw=0.9, linestyle=':')
    ax.plot([0, 15], [28000, 28000], color=bar_color, lw=0.9, linestyle=':')
    ax.text(2, 31800, r'$(0,\, 31000)$', color=alt_color, fontsize=10, fontfamily='serif')
    ax.text(20, 28400, r'$(15,\, 28000)$', color=alt_color, fontsize=10, fontfamily='serif')
    ax.text(120, 1800, r'$(155,\, 0)$', color=alt_color, fontsize=10, fontfamily='serif')
    ax.text(80, 22000, r'$h(t) = 31000 - 200 t$', color=pt_color, fontsize=11,
            fontfamily='serif')

    ax.set_xlim(-12, 175)
    ax.set_ylim(-2400, 35000)
    for side in ('top', 'right'):
        ax.spines[side].set_visible(False)
    for side in ('left', 'bottom'):
        ax.spines[side].set_color(bar_color)
        ax.spines[side].set_position('zero')
        ax.spines[side].set_linewidth(1.2)
    ax.set_xticks([15, 50, 100, 155])
    ax.set_yticks([5000, 15000, 25000, 31000])
    ax.tick_params(colors=text_color, labelsize=9)
    for lab in ax.get_xticklabels() + ax.get_yticklabels():
        lab.set_fontfamily('serif')
    ax.annotate('', xy=(175, 0), xytext=(174.99, 0),
                arrowprops=dict(arrowstyle='->', color=bar_color, lw=1.2))
    ax.annotate('', xy=(0, 35000), xytext=(0, 34999),
                arrowprops=dict(arrowstyle='->', color=bar_color, lw=1.2))
    ax.text(178, -1400, r'$t$ (min)', color=text_color, fontsize=11, fontfamily='serif', va='top')
    ax.text(2, 35400, r'$h$ (ft)', color=text_color, fontsize=11, fontfamily='serif')
    save(fig, 'ma0-2-6.png')


def fig_circle_tangent():
    fig, axes = plt.subplots(1, 2, figsize=(11.0, 4.8))

    ax = axes[0]
    theta = np.linspace(0, 2 * np.pi, 400)
    cx, cy, r = 0.0, 0.0, 2.2
    ax.plot(cx + r * np.cos(theta), cy + r * np.sin(theta), color=pt_color, lw=2)
    ang = np.deg2rad(60.0)
    Px, Py = cx + r * np.cos(ang), cy + r * np.sin(ang)
    tx = -np.sin(ang)
    ty = np.cos(ang)
    s = 2.4
    ax.plot([Px - s * tx, Px + s * tx], [Py - s * ty, Py + s * ty],
            color=alt_color, lw=1.8)
    ax.plot(Px, Py, 'o', color=alt_color, markersize=6.5, zorder=4)
    ax.text(Px + 0.18, Py + 0.18, '$P$', color=alt_color, fontsize=12, fontfamily='serif')
    box_w, box_h = 1.0, 0.9
    ax.plot([Px - box_w / 2, Px + box_w / 2, Px + box_w / 2, Px - box_w / 2, Px - box_w / 2],
            [Py - box_h / 2, Py - box_h / 2, Py + box_h / 2, Py + box_h / 2, Py - box_h / 2],
            color=bar_color, lw=0.9, linestyle='--')
    ax.set_xlim(-3.0, 3.0)
    ax.set_ylim(-2.8, 3.2)
    ax.set_aspect('equal')
    ax.axis('off')
    ax.text(-2.6, 2.8, 'circle and tangent at $P$',
            color=text_color, fontsize=11, fontfamily='serif', style='italic')

    ax = axes[1]
    ts = np.linspace(ang - 0.55, ang + 0.55, 200)
    ax.plot(cx + r * np.cos(ts), cy + r * np.sin(ts), color=pt_color, lw=2)
    s2 = 1.4
    ax.plot([Px - s2 * tx, Px + s2 * tx], [Py - s2 * ty, Py + s2 * ty],
            color=alt_color, lw=1.8)
    ax.plot(Px, Py, 'o', color=alt_color, markersize=7, zorder=4)
    ax.text(Px + 0.06, Py + 0.07, '$P$', color=alt_color, fontsize=12, fontfamily='serif')
    cx2, cy2 = Px, Py
    pad = 0.55
    ax.set_xlim(cx2 - pad, cx2 + pad)
    ax.set_ylim(cy2 - pad, cy2 + pad)
    ax.set_aspect('equal')
    ax.axis('off')
    ax.text(cx2 - pad + 0.04, cy2 + pad - 0.06, 'enlarged near $P$: curve hugs the line',
            color=text_color, fontsize=11, fontfamily='serif', style='italic')

    fig.subplots_adjust(wspace=0.22)
    save(fig, 'ma0-2-7.png')


def fig_xsquare_tangent_at_one():
    fig, ax = plt.subplots(figsize=(5.6, 5.0))
    x = np.linspace(-2.4, 2.4, 400)
    ax.plot(x, x ** 2, color=pt_color, lw=2)
    Px, Py = 1.0, 1.0
    xs = np.linspace(-0.3, 2.4, 200)
    ax.plot(xs, 2 * (xs - 1) + 1, color=alt_color, lw=1.8)
    ax.plot(Px, Py, 'o', color=alt_color, markersize=7, zorder=4)
    ax.plot([Px, Px + 1], [Py, Py], color=bar_color, lw=1.0, linestyle=':')
    ax.plot([Px + 1, Px + 1], [Py, Py + 2], color=bar_color, lw=1.0, linestyle=':')
    ax.text(Px + 0.5, Py - 0.36, r'$1$', color=text_color, fontsize=11,
            fontfamily='serif', ha='center')
    ax.text(Px + 1.1, Py + 1, r'$2$', color=text_color, fontsize=11,
            fontfamily='serif')
    ax.text(Px - 0.3, Py + 0.1, r'$P = (1, 1)$', color=alt_color, fontsize=11,
            fontfamily='serif', ha='right')
    ax.text(-2.0, 4.6, r'$y = x^2$', color=pt_color, fontsize=12, fontfamily='serif')
    style_axes(ax, (-2.7, 3.0), (-1.3, 5.4))
    save(fig, 'ma0-2-8.png')


def fig_xsquare_three_tangents():
    fig, ax = plt.subplots(figsize=(6.4, 5.4))
    x = np.linspace(-2.6, 2.6, 400)
    ax.plot(x, x ** 2, color=pt_color, lw=2)

    pts = [(-2.0, 4.0, -4.0), (0.5, 0.25, 1.0), (2.0, 4.0, 4.0)]
    for (a, b, m) in pts:
        xs = np.linspace(a - 1.0, a + 1.0, 100)
        ax.plot(xs, m * (xs - a) + b, color=alt_color, lw=1.6, alpha=0.9)
        ax.plot(a, b, 'o', color=alt_color, markersize=6.5, zorder=4)

    ax.text(-2.5, 4.6, r'slope $-4$', color=alt_color, fontsize=10, fontfamily='serif')
    ax.text(0.6, -0.7, r'slope $1$', color=alt_color, fontsize=10, fontfamily='serif')
    ax.text(2.0, 4.6, r'slope $4$', color=alt_color, fontsize=10, fontfamily='serif', ha='right')
    ax.text(1.7, 6.2, r'$y = x^2$', color=pt_color, fontsize=12, fontfamily='serif')
    style_axes(ax, (-3.0, 3.2), (-1.6, 7.0))
    save(fig, 'ma0-2-9.png')


def fig_nonlinear_consumption():
    fig, ax = plt.subplots(figsize=(6.8, 4.8))
    t = np.linspace(0, 24, 600)
    V = 4500 - 60 * t - 30 * (1 - np.cos(2 * np.pi * (t - 6) / 24)) * 6 - 0.5 * t ** 2
    ax.plot(t, V, color=pt_color, lw=2)

    tp = 7.5
    Vp = 4500 - 60 * tp - 30 * (1 - np.cos(2 * np.pi * (tp - 6) / 24)) * 6 - 0.5 * tp ** 2
    dV_dt = -60 - 30 * (2 * np.pi / 24) * np.sin(2 * np.pi * (tp - 6) / 24) * 6 - tp
    xs = np.linspace(tp - 3, tp + 3, 100)
    ax.plot(xs, dV_dt * (xs - tp) + Vp, color=alt_color, lw=1.8)
    ax.plot(tp, Vp, 'o', color=alt_color, markersize=7, zorder=4)
    ax.text(tp + 0.4, Vp + 60, r'$P$', color=alt_color, fontsize=12, fontfamily='serif')

    ax.set_xlim(-1.5, 26)
    ax.set_ylim(2700, 4700)
    for side in ('top', 'right'):
        ax.spines[side].set_visible(False)
    for side in ('left', 'bottom'):
        ax.spines[side].set_color(bar_color)
        ax.spines[side].set_linewidth(1.2)
    ax.spines['bottom'].set_position(('data', 2700))
    ax.spines['left'].set_position(('data', 0))
    ax.set_xticks([0, 6, 12, 18, 24])
    ax.set_yticks([3000, 3500, 4000, 4500])
    ax.tick_params(colors=text_color, labelsize=9)
    for lab in ax.get_xticklabels() + ax.get_yticklabels():
        lab.set_fontfamily('serif')
    ax.text(26.4, 2680, r'$t$ (hours)', color=text_color, fontsize=11, fontfamily='serif')
    ax.text(0.6, 4720, r'$V$ (litres)', color=text_color, fontsize=11, fontfamily='serif')
    save(fig, 'ma0-2-10.png')


if __name__ == '__main__':
    fig_three_points()
    fig_property1_unit_step()
    fig_property2_two_points()
    fig_sketch_two_lines()
    fig_parallel_perp()
    fig_aircraft_descent()
    fig_circle_tangent()
    fig_xsquare_tangent_at_one()
    fig_xsquare_three_tangents()
    fig_nonlinear_consumption()

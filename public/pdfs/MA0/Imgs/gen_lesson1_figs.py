"""Generate Lesson 1 (MA0) figures: number line with sample points, interval line segments."""

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np

OUT_DIR = '/home/crow/Documents/gudfit/public/pdfs/MA0/Imgs'

bar_color = '#8a8a8a'
text_color = '#b0b0b0'
pt_color = '#cc3333'


def draw_axis(ax, xmin, xmax, y=0, ticks=None, labels=None):
    ax.annotate('', xy=(xmax, y), xytext=(xmin, y),
                arrowprops=dict(arrowstyle='<->', lw=1.6, color=bar_color))
    if ticks is not None:
        for t in ticks:
            ax.plot([t, t], [y - 0.07, y + 0.07], color=bar_color, lw=1.4)
        if labels is None:
            labels = [str(t) for t in ticks]
        for t, lab in zip(ticks, labels):
            ax.text(t, y - 0.28, lab, ha='center', va='top',
                    fontsize=11, fontfamily='serif', color=text_color)


def fig_numberline():
    fig, ax = plt.subplots(figsize=(10, 1.8))
    ax.set_xlim(-4.6, 4.6)
    ax.set_ylim(-0.9, 0.9)
    ax.axis('off')

    draw_axis(ax, -4.4, 4.4, y=0,
              ticks=list(range(-4, 5)),
              labels=[str(t) for t in range(-4, 5)])

    pts = [(-2.5, r'$-\frac{5}{2}$'), (13/3, r'$\frac{13}{3}$')]
    for x, lab in pts:
        ax.plot(x, 0, 'o', color=pt_color, markersize=7, zorder=3)
        ax.text(x, 0.32, lab, ha='center', va='bottom',
                fontsize=12, fontfamily='serif', color=pt_color)

    fig.savefig(f'{OUT_DIR}/ma0-1-1.png',
                dpi=180, bbox_inches='tight', transparent=True, pad_inches=0.2)
    plt.close(fig)
    print('Saved ma0-1-1.png')


def draw_interval(ax, a, b, left_closed, right_closed, label, y=0,
                  xmin=None, xmax=None, left_arrow=False, right_arrow=False,
                  a_label=None, b_label=None):
    if xmin is None:
        xmin = a - 2
    if xmax is None:
        xmax = b + 2
    ax.annotate('', xy=(xmax, y), xytext=(xmin, y),
                arrowprops=dict(arrowstyle='<->', lw=1.3, color=bar_color))

    if left_arrow:
        seg_left = xmin + 0.15
    else:
        seg_left = a
    if right_arrow:
        seg_right = xmax - 0.15
    else:
        seg_right = b
    ax.plot([seg_left, seg_right], [y, y], color=pt_color, lw=3.2,
            solid_capstyle='butt', zorder=2)

    if not left_arrow:
        face = pt_color if left_closed else 'white'
        ax.plot(a, y, 'o', markerfacecolor=face, markeredgecolor=pt_color,
                markersize=9, markeredgewidth=1.6, zorder=3)
    if not right_arrow:
        face = pt_color if right_closed else 'white'
        ax.plot(b, y, 'o', markerfacecolor=face, markeredgecolor=pt_color,
                markersize=9, markeredgewidth=1.6, zorder=3)

    if not left_arrow:
        lab = a_label if a_label is not None else (f'${int(a)}$' if float(a).is_integer() else f'${a}$')
        ax.text(a, y - 0.28, lab, ha='center', va='top',
                fontsize=11, fontfamily='serif', color=text_color)
    if not right_arrow:
        lab = b_label if b_label is not None else (f'${int(b)}$' if float(b).is_integer() else f'${b}$')
        ax.text(b, y - 0.28, lab, ha='center', va='top',
                fontsize=11, fontfamily='serif', color=text_color)

    ax.text((xmin + xmax) / 2, y + 0.42, label, ha='center', va='bottom',
            fontsize=12, fontfamily='serif', color=text_color)


def fig_intervals():
    fig, axes = plt.subplots(2, 2, figsize=(11, 4.2))
    for ax in axes.flat:
        ax.set_ylim(-0.8, 0.9)
        ax.axis('off')

    ax = axes[0, 0]
    ax.set_xlim(-4, 4)
    draw_interval(ax, -1, 2, left_closed=False, right_closed=False,
                  label=r'(a) $(-1,\,2)$', xmin=-3.5, xmax=3.5)

    ax = axes[0, 1]
    ax.set_xlim(-4.5, 9)
    draw_interval(ax, -2, 7, left_closed=True, right_closed=True,
                  label=r'(b) $[-2,\,7]$', xmin=-4, xmax=8.5)

    ax = axes[1, 0]
    ax.set_xlim(-2, 6)
    draw_interval(ax, 2, 5.5, left_closed=False, right_closed=False,
                  label=r'(c) $(2,\,\infty)$', xmin=-1.5, xmax=5.5,
                  right_arrow=True)

    ax = axes[1, 1]
    ax.set_xlim(-4, 4)
    draw_interval(ax, -3.5, np.sqrt(2), left_closed=False, right_closed=True,
                  label=r'(d) $(-\infty,\,\sqrt{2}\,]$', xmin=-3.5, xmax=3.5,
                  left_arrow=True, b_label=r'$\sqrt{2}$')

    fig.subplots_adjust(hspace=0.5, wspace=0.15)
    fig.savefig(f'{OUT_DIR}/ma0-1-2.png',
                dpi=180, bbox_inches='tight', transparent=True, pad_inches=0.25)
    plt.close(fig)
    print('Saved ma0-1-2.png')


if __name__ == '__main__':
    fig_numberline()
    fig_intervals()

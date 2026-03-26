"""Generate iteration flowchart for Lesson 3AM."""

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch
import numpy as np

fig, ax = plt.subplots(figsize=(10, 7))
ax.set_xlim(-1, 11)
ax.set_ylim(-0.5, 7.5)
ax.set_aspect('equal')
ax.axis('off')

# Colours matching existing style
box_edge = '#444444'
diamond_edge = '#2eaa50'
arrow_col = '#444444'
yes_col = '#2eaa50'
no_col = '#cc3333'

lw = 1.8
font_kw = dict(fontsize=13, fontfamily='serif', color='#333333')
label_kw = dict(fontsize=12, fontfamily='serif', fontweight='normal')

# ── Positions ──
enter_y = 6.8
test_cx, test_cy = 5, 5.0
body_cx, body_cy = 5, 2.2
exit_x = 9.5

# ── Diamond (Test) ──
dw, dh = 2.2, 1.3
diamond_xs = [test_cx, test_cx + dw, test_cx, test_cx - dw]
diamond_ys = [test_cy + dh, test_cy, test_cy - dh, test_cy]
diamond = plt.Polygon(list(zip(diamond_xs, diamond_ys)),
                       closed=True, fill=False,
                       edgecolor=diamond_edge, linewidth=lw + 0.3,
                       zorder=3)
ax.add_patch(diamond)
ax.text(test_cx, test_cy, 'Test', ha='center', va='center',
        fontsize=14, fontfamily='serif', fontstyle='italic',
        color='#333333')

# ── Body box ──
bw, bh = 3.6, 1.2
body_rect = FancyBboxPatch(
    (body_cx - bw/2, body_cy - bh/2), bw, bh,
    boxstyle="round,pad=0.15", fill=False,
    edgecolor=box_edge, linewidth=lw, zorder=3)
ax.add_patch(body_rect)
ax.text(body_cx, body_cy, 'Loop body', ha='center', va='center', **font_kw)

# ── "Code after loop" box ──
ew, eh = 3.4, 1.0
exit_rect = FancyBboxPatch(
    (exit_x - ew/2, test_cy - eh/2), ew, eh,
    boxstyle="round,pad=0.12", fill=False,
    edgecolor=box_edge, linewidth=lw, zorder=3)
ax.add_patch(exit_rect)
ax.text(exit_x, test_cy, 'Code after loop', ha='center', va='center', **font_kw)

# ── Arrows ──
arrow_kw = dict(arrowstyle='->', color=arrow_col, lw=lw,
                mutation_scale=18, zorder=2)

# Entry arrow → diamond top
ax.annotate('', xy=(test_cx, test_cy + dh), xytext=(test_cx, enter_y),
            arrowprops=arrow_kw)

# Diamond bottom → body top  (True)
ax.annotate('', xy=(body_cx, body_cy + bh/2), xytext=(test_cx, test_cy - dh),
            arrowprops=arrow_kw)
ax.text(test_cx + 0.25, (test_cy - dh + body_cy + bh/2)/2 + 0.1, 'True',
        color=yes_col, **label_kw)

# Diamond right → exit left  (False)
ax.annotate('', xy=(exit_x - ew/2, test_cy), xytext=(test_cx + dw, test_cy),
            arrowprops=arrow_kw)
ax.text((test_cx + dw + exit_x - ew/2)/2, test_cy + 0.25, 'False',
        color=no_col, ha='center', **label_kw)

# Body left → up → diamond left  (loop-back)
loop_x = test_cx - dw - 0.8
# body left edge to loop_x
ax.annotate('', xy=(loop_x, body_cy), xytext=(body_cx - bw/2, body_cy),
            arrowprops=dict(arrowstyle='-', color=arrow_col, lw=lw, zorder=2))
# loop_x up from body to diamond
ax.annotate('', xy=(loop_x, test_cy), xytext=(loop_x, body_cy),
            arrowprops=dict(arrowstyle='-', color=arrow_col, lw=lw, zorder=2))
# loop_x to diamond left
ax.annotate('', xy=(test_cx - dw, test_cy), xytext=(loop_x, test_cy),
            arrowprops=arrow_kw)

fig.savefig('/home/crow/Documents/gudfit/public/pdfs/MCE0/Imgs/img3-1.png',
            dpi=180, bbox_inches='tight', transparent=True,
            pad_inches=0.3)
plt.close(fig)
print("Saved img3-1.png")

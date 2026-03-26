"""Generate bisection search visualization for Recitation 3."""

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(10, 4.5))

# Style matching existing figures
lw = 1.8
bar_color = '#444444'
mid_color = '#2eaa50'
true_color = '#cc3333'

# Compute bisection steps for sqrt(25)
target = 25
true_root = 5.0
low, high = 0.0, 25.0
steps = []

for _ in range(7):
    mid = (low + high) / 2.0
    too_high = mid * mid > target
    steps.append((low, high, mid, too_high))
    if too_high:
        high = mid
    else:
        low = mid

n = len(steps)

ax.set_xlim(-4.5, 27)
ax.set_ylim(n - 0.5, -1)
ax.axis('off')

# True root dashed line
ax.plot([true_root, true_root], [-0.6, n - 0.3],
        color=true_color, linewidth=1.0, linestyle='--', alpha=0.45, zorder=1)
ax.text(true_root, -0.8, '\u221a25 = 5', ha='center', fontsize=11,
        fontfamily='serif', fontstyle='italic', color=true_color)

for i, (lo, hi, mid, too_high) in enumerate(steps):
    # Interval line
    ax.plot([lo, hi], [i, i], color=bar_color, linewidth=lw + 1,
            solid_capstyle='butt', zorder=2)

    # Endpoint ticks
    ax.plot(lo, i, '|', color=bar_color, markersize=10,
            markeredgewidth=lw, zorder=3)
    ax.plot(hi, i, '|', color=bar_color, markersize=10,
            markeredgewidth=lw, zorder=3)

    # Midpoint diamond
    ax.plot(mid, i, 'D', color=mid_color, markersize=7, zorder=4,
            markeredgecolor='white', markeredgewidth=0.5)

    # Step label
    ax.text(-3.5, i, f'Step {i}', ha='left', va='center',
            fontsize=10, fontfamily='serif', color='#333333')

fig.savefig('/home/crow/Documents/gudfit/public/pdfs/MCE0/Imgs/img-rec3-1.png',
            dpi=180, bbox_inches='tight', transparent=True, pad_inches=0.3)
plt.close(fig)
print("Saved img-rec3-1.png")

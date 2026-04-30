import os
import subprocess

tex_files = {
    "ma0-3-1": r'''\documentclass[tikz, border=2pt]{standalone}
\usepackage{pgfplots}
\pgfplotsset{compat=1.18}
\begin{document}
\begin{tikzpicture}
    \begin{axis}[
        axis lines=center,
        xlabel=$x$, ylabel=$y$,
        xmin=-1, xmax=6,
        ymin=-2, ymax=4,
        xtick=\empty, ytick=\empty,
        every axis x label/.style={at={(ticklabel* cs:1.05)}, anchor=west},
        every axis y label/.style={at={(ticklabel* cs:1.05)}, anchor=south},
        domain=-0.5:5.5, samples=100, smooth, thick,
        width=8cm, height=5cm
    ]
        \addplot[blue] {sin(deg(x - 1)) + 1.5 - (x-3)^2/5};
        \node[above] at (axis cs: 2.5, 2.6) {increasing};
        \node[above] at (axis cs: 4.5, 1.4) {decreasing};
    \end{axis}
\end{tikzpicture}
\end{document}''',

    "ma0-3-2": r'''\documentclass[tikz, border=2pt]{standalone}
\usepackage{pgfplots}
\pgfplotsset{compat=1.18}
\begin{document}
\begin{tikzpicture}
    % Panel (a)
    \begin{scope}[xshift=0cm]
        \begin{axis}[axis lines=none, width=4cm, height=4cm, xmin=-1, xmax=3, ymin=-1, ymax=3]
            \addplot[blue, domain=0:2, samples=50, thick] {x^3/4};
            \addplot[mark=*, mark options={fill=blue}] coordinates {(1, 0.25)};
            \node[below right] at (axis cs: 1, 0.25) {$(c, f(c))$};
            \node[below] at (axis cs: 1, -0.5) {(a)};
        \end{axis}
    \end{scope}
    % Panel (b)
    \begin{scope}[xshift=4cm]
        \begin{axis}[axis lines=none, width=4cm, height=4cm, xmin=-1, xmax=3, ymin=-1, ymax=3]
            \addplot[blue, domain=0:2, samples=50, thick] {2 - x^3/4};
            \addplot[mark=*, mark options={fill=blue}] coordinates {(1, 1.75)};
            \node[above right] at (axis cs: 1, 1.75) {$(c, f(c))$};
            \node[below] at (axis cs: 1, -0.5) {(b)};
        \end{axis}
    \end{scope}
    % Panel (c)
    \begin{scope}[xshift=8cm]
        \begin{axis}[axis lines=none, width=4cm, height=4cm, xmin=-1, xmax=3, ymin=-1, ymax=3]
            \addplot[blue, domain=0:2, samples=50, thick] {(x-1)^2 + 1};
            \addplot[mark=*, mark options={fill=blue}] coordinates {(1, 1)};
            \node[below] at (axis cs: 1, 0.8) {$(c, f(c))$};
            \node[below] at (axis cs: 1, -0.5) {(c)};
        \end{axis}
    \end{scope}
    % Panel (d)
    \begin{scope}[xshift=2cm, yshift=-4cm]
        \begin{axis}[axis lines=middle, xtick=\empty, ytick=\empty, width=4cm, height=4cm, xmin=-1, xmax=3, ymin=-3, ymax=1]
            \addplot[blue, domain=0:2, samples=50, thick] {-x - 0.5};
            \addplot[mark=*, mark options={fill=blue}] coordinates {(1, -1.5)};
            \node[below left] at (axis cs: 1, -1.5) {$f(c)$};
            \node[below] at (axis cs: 1, -3.5) {(d)};
        \end{axis}
    \end{scope}
    % Panel (e)
    \begin{scope}[xshift=6cm, yshift=-4cm]
        \begin{axis}[axis lines=middle, xtick=\empty, ytick=\empty, width=4cm, height=4cm, xmin=-1, xmax=3, ymin=-3, ymax=1]
            \addplot[blue, domain=0:2, samples=50, thick] {x - 2.5};
            \addplot[mark=*, mark options={fill=blue}] coordinates {(1, -1.5)};
            \node[above left] at (axis cs: 1, -1.5) {$f(c)$};
            \node[below] at (axis cs: 1, -3.5) {(e)};
        \end{axis}
    \end{scope}
\end{tikzpicture}
\end{document}''',

    "ma0-3-3": r'''\documentclass[tikz, border=2pt]{standalone}
\usepackage{pgfplots}
\pgfplotsset{compat=1.18}
\begin{document}
\begin{tikzpicture}
    % Left panel
    \begin{scope}[xshift=0cm]
        \begin{axis}[axis lines=center, xtick=\empty, ytick=\empty, width=6cm, height=5cm, xmin=-1, xmax=4, ymin=-1, ymax=4]
            \addplot[blue, domain=0:3, samples=50, thick] {-(x-1.5)^2 + 3};
            \addplot[mark=*, mark options={fill=blue}] coordinates {(1.5, 3)};
            \node[above] at (axis cs: 1.5, 3) {Relative max};
            \draw[dashed] (axis cs: 1.5, 3) -- (axis cs: 1.5, 0) node[below] {$a$};
        \end{axis}
    \end{scope}
    % Right panel
    \begin{scope}[xshift=6cm]
        \begin{axis}[axis lines=center, xtick=\empty, ytick=\empty, width=6cm, height=5cm, xmin=-1, xmax=4, ymin=-1, ymax=4]
            \addplot[blue, domain=0:3, samples=50, thick] {(x-1.5)^2 + 1};
            \addplot[mark=*, mark options={fill=blue}] coordinates {(1.5, 1)};
            \node[below] at (axis cs: 1.5, 0.8) {Relative min};
            \draw[dashed] (axis cs: 1.5, 1) -- (axis cs: 1.5, 0) node[below] {$a$};
        \end{axis}
    \end{scope}
\end{tikzpicture}
\end{document}''',

    "ma0-3-4": r'''\documentclass[tikz, border=2pt]{standalone}
\usepackage{pgfplots}
\pgfplotsset{compat=1.18}
\begin{document}
\begin{tikzpicture}
    % Panel (a)
    \begin{scope}[xshift=0cm]
        \begin{axis}[axis lines=center, xtick={1, 4}, ytick={1, 5}, width=6cm, height=5cm, xmin=-1, xmax=5, ymin=-1, ymax=6]
            \addplot[blue, domain=1:4, samples=50, thick] {-(x-2.5)^2 + 5};
            \addplot[mark=*, mark options={fill=blue}] coordinates {(2.5, 5)};
            \addplot[mark=*, mark options={fill=blue}] coordinates {(1, 2.75)};
            \addplot[mark=*, mark options={fill=blue}] coordinates {(4, 2.75)};
            \draw[dashed] (axis cs: 2.5, 5) -- (axis cs: 0, 5);
            \node[below] at (axis cs: 2.5, -1) {(a)};
        \end{axis}
    \end{scope}
    % Panel (b)
    \begin{scope}[xshift=6cm]
        \begin{axis}[axis lines=center, xtick=\empty, ytick={2}, width=6cm, height=5cm, xmin=-1, xmax=5, ymin=-1, ymax=6]
            \addplot[blue, domain=0.5:4.5, samples=50, thick] {(x-2.5)^2 + 2};
            \addplot[mark=*, mark options={fill=blue}] coordinates {(2.5, 2)};
            \draw[dashed] (axis cs: 2.5, 2) -- (axis cs: 0, 2);
            \node[below] at (axis cs: 2.5, -1) {(b)};
        \end{axis}
    \end{scope}
\end{tikzpicture}
\end{document}''',

    "ma0-3-5": r'''\documentclass[tikz, border=2pt]{standalone}
\usepackage{pgfplots}
\pgfplotsset{compat=1.18}
\begin{document}
\begin{tikzpicture}
    \begin{axis}[
        axis lines=center,
        xlabel={Time (hours)}, ylabel={Concentration},
        xmin=0, xmax=10,
        ymin=0, ymax=6,
        xtick={2}, xticklabels={2},
        ytick=\empty,
        every axis x label/.style={at={(ticklabel* cs:1.05)}, anchor=west},
        every axis y label/.style={at={(ticklabel* cs:1.05)}, anchor=south},
        domain=0:9, samples=100, smooth, thick,
        width=8cm, height=5cm
    ]
        \addplot[blue] {10*x * exp(-x/2)};
        \addplot[mark=*, mark options={fill=blue}] coordinates {(2, 7.357)};
        \draw[dashed] (axis cs: 2, 7.357) -- (axis cs: 2, 0);
    \end{axis}
\end{tikzpicture}
\end{document}''',

    "ma0-3-6": r'''\documentclass[tikz, border=2pt]{standalone}
\usepackage{pgfplots}
\pgfplotsset{compat=1.18}
\begin{document}
\begin{tikzpicture}
    \begin{axis}[
        axis lines=center,
        xlabel={Production $x$}, ylabel={Profit $P(x)$},
        xmin=0, xmax=6,
        ymin=-2, ymax=5,
        xtick={0, 4}, xticklabels={0, $x_0$},
        ytick=\empty,
        domain=0:5.5, samples=100, smooth, thick,
        width=8cm, height=5cm
    ]
        \addplot[blue] {-0.5*(x-4)^2 + 4};
        \addplot[mark=*, mark options={fill=blue}] coordinates {(4, 4)};
        \draw[dashed] (axis cs: 4, 4) -- (axis cs: 4, 0);
        \node[above] at (axis cs: 4, 4) {Maximum Profit};
    \end{axis}
\end{tikzpicture}
\end{document}'''
}

out_dir = "/home/crow/Documents/gudfitgt/public/pdfs/MA0/Imgs"
os.makedirs(out_dir, exist_ok=True)

for name, content in tex_files.items():
    with open(f"{out_dir}/{name}.tex", "w") as f:
        f.write(content)
    
    # Compile
    subprocess.run(["pdflatex", "-interaction=nonstopmode", f"{name}.tex"], cwd=out_dir)
    
    # Convert
    subprocess.run(["pdftocairo", "-png", "-transp", "-singlefile", "-r", "300", f"{name}.pdf", name], cwd=out_dir)
    
    print(f"Created {out_dir}/{name}.png")

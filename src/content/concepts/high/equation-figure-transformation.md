---
title: f(x, y) = 0이 나타내는 도형의 이동
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 방정식 f(−x + p, y − q) = 0, f(x − p, −y + q) = 0, f(y − q, x − p) = 0이 나타내는 도형은 f(x, y) = 0을 대칭이동한 뒤 x축의 방향으로 p만큼, y축의 방향으로 q만큼 평행이동한 것입니다.
formula: '\begin{aligned}&f(-x + p,\ y - q) = 0 \\ &f(x - p,\ -y + q) = 0 \\ &f(y - q,\ x - p) = 0\end{aligned}'
formulas:
  - name: $y$축 대칭 후 평행이동
    tex: 'f(-x + p,\ y - q) = 0'
    note: '$f(x, y) = 0$을 $y$축에 대하여 대칭이동한 후 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동'
  - name: $x$축 대칭 후 평행이동
    tex: 'f(x - p,\ -y + q) = 0'
    note: '$f(x, y) = 0$을 $x$축에 대하여 대칭이동한 후 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동'
  - name: 직선 $y = x$ 대칭 후 평행이동
    tex: 'f(y - q,\ x - p) = 0'
    note: '$f(x, y) = 0$을 직선 $y = x$에 대하여 대칭이동한 후 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동'
figure: |
  size 280 200
  axes -3 5.2 -0.6 4
  point A 0.5 0.5 -
  point B 2 0.5 -
  point C 0.5 2.5 -
  point A1 -0.5 0.5 -
  point B1 -2 0.5 -
  point C1 -0.5 2.5 -
  point A2 4.5 1.5 -
  point B2 3 1.5 -
  point C2 4.5 3.5 -
  fill A-B-C 1
  poly A-B-C
  polydash A1-B1-C1
  fill A2-B2-C2 2
  poly A2-B2-C2
  text 1.6 2.95 "f(x, y)=0"
  text -1.5 3.05 "f(−x, y)=0"
  text 3.75 3.85 "f(−x+p, y−q)=0"
  caption y축 대칭 후 (p, q)만큼 평행이동
order: 2054
prerequisites: [high/figure-reflection, high/figure-translation]
---

## 왜 그럴까?

**①** $f(x, y) = 0$을 $y$축에 대하여 대칭이동하면 $f(-x, y) = 0$이고, 이것을 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $x$ 대신 $x - p$, $y$ 대신 $y - q$를 대입하여

$$
\begin{aligned}
&f(-(x - p),\ y - q) = 0 \\
&f(-x + p,\ y - q) = 0
\end{aligned}
$$

**②** $x$축에 대하여 대칭이동하면 $f(x, -y) = 0$이고, 평행이동하면

$$
\begin{aligned}
&f(x - p,\ -(y - q)) = 0 \\
&f(x - p,\ -y + q) = 0
\end{aligned}
$$

**③** 직선 $y = x$에 대하여 대칭이동하면 $f(y, x) = 0$이고, 평행이동할 때는 $x$, $y$의 자리와 관계없이 $x$ 대신 $x - p$, $y$ 대신 $y - q$를 대입하므로

$$
f(y - q,\ x - p) = 0
$$

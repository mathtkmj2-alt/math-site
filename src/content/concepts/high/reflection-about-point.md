---
title: 점에 대한 대칭이동
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 점 (x, y)를 점 (a, b)에 대하여 대칭이동하면 (2a − x, 2b − y)가 됩니다. 점 (a, b)가 두 점을 이은 선분의 중점이라는 조건에서 나옵니다.
formula: '(x, y) \longrightarrow (2a - x,\ 2b - y)'
formulas:
  - name: 점에 대한 점의 대칭이동
    tex: '(x, y) \longrightarrow (2a - x,\ 2b - y)'
    note: '점 $(a, b)$에 대하여'
  - name: 점에 대한 도형의 대칭이동
    tex: 'f(x, y) = 0 \longrightarrow f(2a - x,\ 2b - y) = 0'
    note: '점 $(a, b)$에 대하여'
  - name: 중점 조건
    tex: 'a = \frac{x + x''}{2},\ b = \frac{y + y''}{2}'
    note: '$\text{P}(x, y)$를 대칭이동한 점 $\text{P}''(x'', y'')$'
figure: |
  size 250 200
  axes -0.6 5 -0.6 4
  point P 1 1 sw dot "P(x, y)"
  point M 2.5 2 se dot "(a, b)"
  point Q 4 3 ne dot "P′(x′, y′)"
  seg P-Q
  ticks 1 P-M M-Q
  caption 점 (a, b)는 선분 PP′의 중점
points:
  - '점 $\text{P}$를 점 $(a, b)$에 대하여 대칭이동한 점이 $\text{P}''$이면 점 $(a, b)$는 선분 $\text{PP}''$의 중점'
order: 2050
prerequisites: [high/reflection, high/section-formula, high/figure-translation]
---

## 유도 과정

**점.** 점 $\text{P}(x, y)$를 점 $(a, b)$에 대하여 대칭이동한 점을 $\text{P}'(x', y')$이라 하면, 점 $(a, b)$는 선분 PP′의 중점이므로

$$
\begin{aligned}
&a = \frac{x + x'}{2},\quad b = \frac{y + y'}{2} \\
&x' = 2a - x,\quad y' = 2b - y
\end{aligned}
$$

**도형.** 도형 $f(x, y) = 0$ 위의 점 $\text{P}(x, y)$를 옮긴 점을 $\text{P}'(x', y')$이라 하면 $x = 2a - x'$, $y = 2b - y'$이므로, $f(x, y) = 0$에 대입하면

$$
f(2a - x',\ 2b - y') = 0
$$

입니다. 따라서 대칭이동한 도형의 방정식은 $f(2a - x, 2b - y) = 0$입니다.

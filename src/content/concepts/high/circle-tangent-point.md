---
title: 원 위의 점에서의 접선의 방정식
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 원 x² + y² = r² 위의 점 (x₁, y₁)에서의 접선의 방정식은 x₁x + y₁y = r²입니다. 접선이 접점을 지나는 반지름과 수직이라는 성질로 유도합니다.
formula: 'x_1x + y_1y = r^2'
formulas:
  - name: 원 위의 점에서의 접선의 방정식
    tex: 'x_1x + y_1y = r^2'
    note: '원 $x^2 + y^2 = r^2$ ($r > 0$) 위의 점 $(x_1, y_1)$'
figure: |
  size 250 230
  axes -3 4.2 -3 4
  point O0 0 0 -
  circle O0 2.5
  point P 1.5 2 - dot
  point A1 -0.1 3.2 -
  point A2 3.1 0.8 -
  seg A1-A2
  dash O0-P
  right O0 P A2
  text 0.5 1.15 "r"
  text 2.9 2.35 "P(x₁, y₁)"
  text 3 -2.6 "x² + y² = r²"
  caption 접선은 반지름 OP와 수직
order: 2036
prerequisites: [high/circle-line, high/parallel-perpendicular-lines]
---

## 유도 과정

**① $x_1 \neq 0$, $y_1 \neq 0$일 때.** 직선 OP의 기울기는 $\dfrac{y_1}{x_1}$이고 접선은 OP와 수직이므로 접선의 기울기는 $-\dfrac{x_1}{y_1}$입니다. 점 $\text{P}(x_1, y_1)$을 지나므로

$$
\begin{aligned}
y - y_1 &= -\frac{x_1}{y_1}(x - x_1) \\
y_1y - y_1^2 &= -x_1x + x_1^2 \\
x_1x + y_1y &= x_1^2 + y_1^2
\end{aligned}
$$

점 P는 원 위의 점이므로 $x_1^2 + y_1^2 = r^2$이고, 따라서 $x_1x + y_1y = r^2$입니다.

**② $x_1 = 0$ 또는 $y_1 = 0$일 때.** 점 P는 $(0, \pm r)$ 또는 $(\pm r, 0)$이고 접선은 각각 $y = \pm r$, $x = \pm r$입니다. 이것도 $x_1x + y_1y = r^2$에 넣은 결과($\pm ry = r^2$, $\pm rx = r^2$)와 같으므로 공식이 그대로 성립합니다.

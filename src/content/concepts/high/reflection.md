---
title: 점의 대칭이동
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 점 (x, y)를 x축, y축, 원점, 직선 y = x에 대하여 대칭이동하면 각각 (x, −y), (−x, y), (−x, −y), (y, x)가 됩니다.
formula: '\begin{aligned}&x\text{축: } (x, -y) \quad y\text{축: } (-x, y) \\ &\text{원점: } (-x, -y) \quad y = x\text{: } (y, x)\end{aligned}'
formulas:
  - name: $x$축에 대한 대칭이동
    tex: '(x, y) \longrightarrow (x, -y)'
    note: '$y$좌표의 부호가 바뀜'
  - name: $y$축에 대한 대칭이동
    tex: '(x, y) \longrightarrow (-x, y)'
    note: '$x$좌표의 부호가 바뀜'
  - name: 원점에 대한 대칭이동
    tex: '(x, y) \longrightarrow (-x, -y)'
    note: '$x$좌표, $y$좌표의 부호가 모두 바뀜'
  - name: 직선 $y = x$에 대한 대칭이동
    tex: '(x, y) \longrightarrow (y, x)'
    note: '$x$좌표와 $y$좌표가 서로 바뀜'
  - name: 직선 $y = -x$에 대한 대칭이동
    tex: '(x, y) \longrightarrow (-y, -x)'
figure: |
  size 260 250
  axes -4 4 -4 4
  point P 3 1.5 - dot
  point P1 3 -1.5 - dot
  point P2 -3 1.5 - dot
  point P3 -3 -1.5 - dot
  point P4 1.5 3 - dot
  point L1 -3.6 -3.6 -
  point L2 3.6 3.6 -
  dash L1-L2 P-P4
  text 3.55 2.75 "y=x"
  text 3.4 1.0 "(x, y)"
  text 3.2 -2.0 "(x, −y)"
  text -3 2.0 "(−x, y)"
  text -3 -2.0 "(−x, −y)"
  text 1.5 3.45 "(y, x)"
  caption 점 (x, y)의 대칭이동
points:
  - '**대칭이동**: 도형을 한 점 또는 한 직선에 대하여 대칭인 도형으로 이동하는 것'
  - '원점에 대한 대칭이동은 $x$축에 대하여 대칭이동한 후 $y$축에 대하여 대칭이동한 것과 같음'
order: 2046
prerequisites: [high/translation, high/section-formula, high/parallel-perpendicular-lines]
---

## 유도 과정 (직선 $y = x$)

점 $\text{P}(x, y)$를 직선 $y = x$에 대하여 대칭이동한 점을 $\text{P}'(x', y')$이라 합니다.

**1단계. 중점 조건.** 선분 PP′의 중점 $\left(\dfrac{x + x'}{2}, \dfrac{y + y'}{2}\right)$은 직선 $y = x$ 위에 있으므로

$$
\frac{x + x'}{2} = \frac{y + y'}{2}, \quad x' - y' = -x + y
$$

**2단계. 수직 조건.** 직선 PP′은 직선 $y = x$에 수직이므로

$$
\frac{y' - y}{x' - x} = -1, \quad x' + y' = x + y
$$

**3단계.** 두 식을 더하면 $2x' = 2y$, 빼면 $-2y' = -2x$이므로 $x' = y$, $y' = x$입니다.

직선 $y = -x$에 대해서도 중점 조건 $\dfrac{y + y'}{2} = -\dfrac{x + x'}{2}$과 수직 조건 $\dfrac{y' - y}{x' - x} = 1$을 연립하면 $x' = -y$, $y' = -x$입니다.

$x$축, $y$축, 원점에 대한 대칭이동은 각각 축이나 원점이 선분 PP′의 수직이등분선 또는 중점이 되도록 옮기는 것이므로 해당 좌표의 부호만 바뀝니다.

---
title: 도형의 대칭이동
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 방정식 f(x, y) = 0이 나타내는 도형을 x축, y축, 원점, 직선 y = x에 대하여 대칭이동한 도형의 방정식은 각각 f(x, −y) = 0, f(−x, y) = 0, f(−x, −y) = 0, f(y, x) = 0입니다.
formula: '\begin{aligned}&x\text{축: } f(x, -y) = 0 \quad y\text{축: } f(-x, y) = 0 \\ &\text{원점: } f(-x, -y) = 0 \quad y = x\text{: } f(y, x) = 0\end{aligned}'
formulas:
  - name: $x$축에 대한 대칭이동
    tex: 'f(x, y) = 0 \longrightarrow f(x, -y) = 0'
    note: '$y$ 대신 $-y$를 대입'
  - name: $y$축에 대한 대칭이동
    tex: 'f(x, y) = 0 \longrightarrow f(-x, y) = 0'
    note: '$x$ 대신 $-x$를 대입'
  - name: 원점에 대한 대칭이동
    tex: 'f(x, y) = 0 \longrightarrow f(-x, -y) = 0'
    note: '$x$ 대신 $-x$, $y$ 대신 $-y$를 대입'
  - name: 직선 $y = x$에 대한 대칭이동
    tex: 'f(x, y) = 0 \longrightarrow f(y, x) = 0'
    note: '$x$ 대신 $y$, $y$ 대신 $x$를 대입'
  - name: 직선 $y = -x$에 대한 대칭이동
    tex: 'f(x, y) = 0 \longrightarrow f(-y, -x) = 0'
    note: '$x$ 대신 $-y$, $y$ 대신 $-x$를 대입'
figure: |
  size 270 250
  axes -4.2 4.2 -3.2 3.2
  parabola 0.5 2 0.8 0.3 3.7
  parabola -0.5 2 -0.8 0.3 3.7
  parabola 0.5 -2 0.8 -3.7 -0.3
  parabola -0.5 -2 -0.8 -3.7 -0.3
  text 2 2.75 "f(x, y)=0"
  text 2 -2.75 "f(x, −y)=0"
  text -2 2.75 "f(−x, y)=0"
  text -2 -2.75 "f(−x, −y)=0"
  caption 축과 원점에 대한 도형의 대칭이동
order: 2048
prerequisites: [high/reflection, high/figure-translation]
---

## 유도 과정 (직선 $y = x$)

**1단계.** 도형 $f(x, y) = 0$ 위의 점 $\text{P}(x, y)$를 직선 $y = x$에 대하여 대칭이동한 점을 $\text{P}'(x', y')$이라 하면

$$
x' = y,\ y' = x \quad\Longrightarrow\quad x = y',\ y = x'
$$

**2단계.** 점 P는 도형 위의 점이므로 $f(x, y) = 0$에 대입하면 $f(y', x') = 0$입니다.

**3단계.** 즉 점 $\text{P}'(x', y')$은 방정식 $f(y, x) = 0$이 나타내는 도형 위에 있으므로, 대칭이동한 도형의 방정식은 $f(y, x) = 0$입니다.

$x$축, $y$축, 원점, 직선 $y = -x$에 대한 대칭이동도 같은 방법으로, 옮긴 점의 좌표로 원래 점의 좌표를 나타내어 $f(x, y) = 0$에 대입하면 됩니다. (이 대칭이동들은 두 번 하면 제자리로 돌아오므로, 되돌리는 식과 옮기는 식이 같습니다.)

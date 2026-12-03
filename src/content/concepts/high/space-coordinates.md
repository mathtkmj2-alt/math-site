---
title: 공간좌표, 두 점 사이 거리와 내분점
level: high
grade: 기하
category: 공간도형과 공간좌표
summary: 평면좌표에 z축을 하나 더해 공간의 점을 (x, y, z)로 나타냅니다. 두 점 사이의 거리와 내분점은 평면의 공식에 z좌표 항을 더한 꼴입니다.
formula: '\begin{aligned}&\overline{AB}^2 = (x_2-x_1)^2 + (y_2-y_1)^2 \\ &\qquad + (z_2-z_1)^2 \\ &\overline{OP} = \sqrt{a^2 + b^2 + c^2} \\ &\text{내분점: } x = \frac{mx_2 + nx_1}{m+n}\ (y, z\text{도 같음})\end{aligned}'
formulas:
  - name: 두 점 사이의 거리
    tex: '\begin{aligned}&\overline{AB}^2 = (x_2-x_1)^2 + (y_2-y_1)^2 \\ &\qquad + (z_2-z_1)^2\end{aligned}'
  - name: 원점과 점 사이의 거리
    tex: '\overline{OP} = \sqrt{a^2 + b^2 + c^2}'
    note: '$P(a, b, c)$'
  - name: 내분점의 좌표
    tex: 'x = \frac{mx_2 + nx_1}{m+n}'
    note: '$y$, $z$좌표도 같은 꼴'
points:
  - '$P(a, b, c)$에서 $xy$평면에 내린 수선의 발은 $(a, b, 0)$. $xy$평면의 방정식은 $z = 0$'
  - '내분점은 $m : n$ ($m > 0,\ n > 0$)으로 내분하는 점'
order: 7014
prerequisites: [high/distance-formula, high/section-formula, middle/pythagorean-theorem]
---

## 개념

공간의 한 점 $O$에서 서로 수직인 세 수직선을 그어 $x$축, $y$축, $z$축이라 하면 **좌표공간**이 됩니다. 두 축이 정하는 평면을 **좌표평면**이라 하며, $xy$평면, $yz$평면, $zx$평면이 있습니다.

공간의 점 $P$를 지나고 각 좌표축에 수직인 평면이 $x$축, $y$축, $z$축과 만나는 점의 좌표가 각각 $a$, $b$, $c$일 때, 세 실수의 순서쌍 $(a, b, c)$를 점 $P$의 **공간좌표**라 하고 $P(a, b, c)$로 나타냅니다.

- $xy$평면 위의 점은 $z$좌표가 0입니다. ($xy$평면의 방정식: $z = 0$)
- 점 $P(a, b, c)$에서 $xy$평면에 내린 수선의 발은 $(a, b, 0)$입니다.

## 공식

두 점 $A(x_1, y_1, z_1)$, $B(x_2, y_2, z_2)$에 대하여

$$
\begin{aligned}
\overline{AB}^2 &= (x_2-x_1)^2 + (y_2-y_1)^2 \\
&\quad + (z_2-z_1)^2
\end{aligned}
$$

이고, $\overline{AB}$는 이 값의 양의 제곱근입니다.

특히 원점과 점 $P(a, b, c)$ 사이의 거리는 $\sqrt{a^2 + b^2 + c^2}$입니다.

선분 $AB$를 $m : n$ ($m > 0$, $n > 0$)으로 내분하는 점 $P(x, y, z)$는

$$
\begin{aligned}
x &= \frac{mx_2 + nx_1}{m+n} \\
y &= \frac{my_2 + ny_1}{m+n} \\
z &= \frac{mz_2 + nz_1}{m+n}
\end{aligned}
$$

## 유도 과정 1: 두 점 사이의 거리 (피타고라스 정리 두 번)

**1단계.** 보조점 $C(x_2, y_2, z_1)$을 잡습니다. $C$는 $A$와 높이($z$좌표)가 같고, $B$와 $x$, $y$좌표가 같은 점입니다.

**2단계.** $A$와 $C$는 모두 평면 $z = z_1$ 위에 있으므로, 이 평면 안에서 평면의 거리 공식을 쓸 수 있습니다.

$$
\overline{AC}^2 = (x_2-x_1)^2 + (y_2-y_1)^2
$$

**3단계.** $B$와 $C$는 $x$, $y$좌표가 같으므로 선분 $BC$는 $z$축에 평행하고 $\overline{BC} = |z_2 - z_1|$입니다. $z$축에 평행한 직선은 평면 $z = z_1$에 수직이므로 $\overline{BC} \perp \overline{AC}$입니다.

**4단계.** 직각삼각형 $ACB$에서 피타고라스 정리를 한 번 더 씁니다.

$$
\begin{aligned}
\overline{AB}^2 &= \overline{AC}^2 + \overline{BC}^2 \\
&= (x_2-x_1)^2 + (y_2-y_1)^2 \\
&\quad + (z_2-z_1)^2
\end{aligned}
$$

($A = C$ 또는 $B = C$인 경우에도 이 식은 그대로 성립합니다.)

## 유도 과정 2: 내분점

**1단계.** 점 $A$, $B$, $P$에서 $xy$평면에 내린 수선의 발을 $A'(x_1, y_1, 0)$, $B'(x_2, y_2, 0)$, $P'$이라 합니다.

**2단계.** 세 수선 $AA'$, $PP'$, $BB'$은 모두 $xy$평면에 수직이므로 서로 평행하고 한 평면 위에 있습니다. 평행선 사이의 선분의 길이의 비에 의해 $P'$은 선분 $A'B'$을 $m : n$으로 내분합니다.

**3단계.** $xy$평면 위에서 내분점 공식을 쓰면 $P'$의 $x$, $y$좌표, 즉 $P$의 $x$, $y$좌표가

$$
\frac{mx_2 + nx_1}{m+n},\quad \frac{my_2 + ny_1}{m+n}
$$

임을 압니다. ($A' = B'$이면 $x_1 = x_2$, $y_1 = y_2$이고 $P$의 $x$, $y$좌표도 같아 식이 그대로 성립합니다.)

**4단계.** 같은 방법으로 $yz$평면에 정사영하면 $z$좌표 $\dfrac{mz_2 + nz_1}{m+n}$을 얻습니다. 특히 중점은 $m = n$인 경우로 $\left(\dfrac{x_1+x_2}{2}, \dfrac{y_1+y_2}{2}, \dfrac{z_1+z_2}{2}\right)$입니다.

## 예시

두 점 $A(1, -2, 3)$, $B(3, 2, -1)$에 대하여

**예 1.** 거리:

$$
\begin{aligned}
\overline{AB} &= \sqrt{2^2 + 4^2 + (-4)^2} \\
&= \sqrt{36} = 6
\end{aligned}
$$

**예 2.** 선분 $AB$를 $1 : 2$로 내분하는 점:

$$
\begin{aligned}
x &= \frac{1 \cdot 3 + 2 \cdot 1}{3} = \frac{5}{3} \\
y &= \frac{1 \cdot 2 + 2 \cdot (-2)}{3} = -\frac{2}{3} \\
z &= \frac{1 \cdot (-1) + 2 \cdot 3}{3} = \frac{5}{3}
\end{aligned}
$$

검산: $A$에서 $B$ 쪽으로 전체의 $\dfrac{1}{3}$만큼 간 점이므로 $\left(1 + \dfrac{2}{3},\ -2 + \dfrac{4}{3},\ 3 - \dfrac{4}{3}\right)$와 같습니다. 중점은 $(2, 0, 1)$입니다.

## 자주 하는 실수

- 내분점 공식에서 $m$, $n$을 곱하는 짝을 바꿉니다. $m : n$으로 내분하면 $m$은 **$B$의 좌표**에, $n$은 **$A$의 좌표**에 곱합니다.
- 점 $(a, b, c)$에서 $xy$평면에 내린 수선의 발을 $(a, b, c)$ 그대로 둡니다. $z$좌표가 0이 되어 $(a, b, 0)$입니다.

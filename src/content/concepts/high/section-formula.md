---
title: 선분의 내분점
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 선분 AB를 m:n으로 내분하는 점의 좌표는 양 끝점의 좌표에 비를 엇갈려 곱해 더한 뒤 m+n으로 나누어 구합니다. 중점은 1:1로 내분하는 점입니다.
formula: '\text{P}\left(\frac{mx_2 + nx_1}{m+n},\ \frac{my_2 + ny_1}{m+n}\right)'
formulas:
  - name: 수직선 위의 내분점
    tex: '\text{P}\left(\frac{mx_2 + nx_1}{m+n}\right)'
    note: '$\text{A}(x_1)$, $\text{B}(x_2)$, $m > 0$, $n > 0$'
  - name: 수직선 위의 중점
    tex: '\text{M}\left(\frac{x_1 + x_2}{2}\right)'
  - name: 좌표평면 위의 내분점
    tex: '\text{P}\left(\frac{mx_2 + nx_1}{m+n},\ \frac{my_2 + ny_1}{m+n}\right)'
    note: '$\text{A}(x_1, y_1)$, $\text{B}(x_2, y_2)$, $m > 0$, $n > 0$'
  - name: 좌표평면 위의 중점
    tex: '\text{M}\left(\frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2}\right)'
figure: |
  size 260 200
  axes -0.6 8 -0.6 5
  point A 1 1 - dot
  point B 7 4 - dot
  point P 5 3 - dot
  seg A-B
  dash A-A1 P-P1 B-B1
  point A1 1 0 -
  point P1 5 0 -
  point B1 7 0 -
  text 1 1.55 "A"
  text 7 4.55 "B"
  text 4.85 3.55 "P"
  text 2.75 2.45 "m"
  text 5.85 3.95 "n"
  text 1 -0.45 "x₁"
  text 5 -0.45 "x"
  text 7 -0.45 "x₂"
  caption AP : PB = m : n이면 x좌표도 m : n으로 내분된다
points:
  - '**내분**: 선분 AB 위의 점 P가 $\overline{\text{AP}} : \overline{\text{PB}} = m : n$ $(m > 0,\ n > 0)$을 만족할 때, P는 선분 AB를 $m : n$으로 내분한다고 하고 P를 **내분점**이라 함'
  - '선분 AB의 **중점**은 선분 AB를 $1 : 1$로 내분하는 점'
order: 2002
prerequisites: [high/distance-formula, middle/parallel-lines-ratio]
---

## 유도 과정 (수직선)

내분점을 $\text{P}(x)$라 합니다.

**1단계.** $x_1 < x_2$이면 $\overline{\text{AP}} = x - x_1$, $\overline{\text{PB}} = x_2 - x$이므로

$$
\begin{aligned}
(x - x_1) : (x_2 - x) &= m : n \\
n(x - x_1) &= m(x_2 - x) \\
(m + n)x &= mx_2 + nx_1
\end{aligned}
$$

**2단계.** $x_1 > x_2$일 때도 $\overline{\text{AP}} = x_1 - x$, $\overline{\text{PB}} = x - x_2$로 놓고 같은 방법으로 정리하면 같은 식이 나옵니다. 따라서 $x = \dfrac{mx_2 + nx_1}{m+n}$입니다.

**3단계.** 중점은 $m = n = 1$인 경우이므로 $x = \dfrac{x_1 + x_2}{2}$입니다.

## 유도 과정 (좌표평면)

**1단계.** 세 점 A, P, B에서 $x$축에 내린 수선의 발을 각각 $\text{A}'$, $\text{P}'$, $\text{B}'$이라 하면, 평행선 사이의 선분의 길이의 비에 의하여

$$
\overline{\text{A}'\text{P}'} : \overline{\text{P}'\text{B}'} = \overline{\text{AP}} : \overline{\text{PB}} = m : n
$$

**2단계.** 즉 $\text{P}'$은 수직선($x$축) 위에서 $\text{A}'(x_1)$, $\text{B}'(x_2)$를 잇는 선분을 $m : n$으로 내분하는 점이므로 P의 $x$좌표는 $\dfrac{mx_2 + nx_1}{m+n}$입니다.

**3단계.** $y$축에 내린 수선의 발로 같은 방법을 쓰면 P의 $y$좌표는 $\dfrac{my_2 + ny_1}{m+n}$입니다.

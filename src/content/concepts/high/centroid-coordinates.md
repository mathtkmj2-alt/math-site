---
title: 삼각형의 무게중심의 좌표
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 삼각형의 무게중심은 세 중선의 교점이고, 좌표는 세 꼭짓점의 x좌표, y좌표를 각각 더해 3으로 나눈 값입니다.
formula: '\text{G}\left(\frac{x_1 + x_2 + x_3}{3},\ \frac{y_1 + y_2 + y_3}{3}\right)'
formulas:
  - name: 삼각형의 무게중심의 좌표
    tex: '\text{G}\left(\frac{x_1 + x_2 + x_3}{3},\ \frac{y_1 + y_2 + y_3}{3}\right)'
    note: '$\text{A}(x_1, y_1)$, $\text{B}(x_2, y_2)$, $\text{C}(x_3, y_3)$'
figure: |
  size 270 230
  axes -0.6 8.5 -0.6 7
  point A 2.5 6 n "A(x₁, y₁)"
  point B 0.5 2 -
  point C 7.5 1 -
  point M 4 1.5 s
  point N 5 3.5 -
  point L 1.5 4 -
  point G 3.5 3 - dot
  poly A-B-C
  seg A-M
  dash B-N C-L
  ticks 1 B-M M-C
  ticks 2 C-N N-A
  text 3.85 3.45 "G"
  text 2.7 4.6 "2"
  text 4.05 2.3 "1"
  text 1.4 1.4 "B(x₂, y₂)"
  text 7.5 0.5 "C(x₃, y₃)"
  caption 무게중심 G는 중선 AM을 2 : 1로 내분한다
points:
  - '**중선**: 삼각형의 한 꼭짓점과 그 대변의 중점을 이은 선분'
  - '**무게중심**: 삼각형의 세 중선의 교점'
  - '무게중심은 세 중선을 꼭짓점으로부터 각각 $2 : 1$로 내분함'
  - '삼각형 ABC의 세 변 AB, BC, CA를 각각 $m : n$ $(m > 0,\ n > 0)$으로 내분하는 점을 꼭짓점으로 하는 삼각형의 무게중심은 삼각형 ABC의 무게중심과 일치'
order: 2006
prerequisites: [high/section-formula, middle/centroid]
---

## 유도 과정

**1단계.** 변 BC의 중점을 M이라 하면

$$
\text{M}\left(\frac{x_2 + x_3}{2},\ \frac{y_2 + y_3}{2}\right)
$$

**2단계.** 무게중심 G는 중선 AM을 $2 : 1$로 내분하는 점이므로 G의 $x$좌표는

$$
\frac{2 \times \frac{x_2 + x_3}{2} + 1 \times x_1}{2 + 1} = \frac{x_1 + x_2 + x_3}{3}
$$

$y$좌표도 같은 방법으로 $\dfrac{y_1 + y_2 + y_3}{3}$입니다.

## 세 변의 내분점으로 만든 삼각형

세 변 AB, BC, CA를 각각 $m : n$으로 내분하는 점을 D, E, F라 하면 세 점의 $x$좌표는

$$
\frac{mx_2 + nx_1}{m+n},\quad \frac{mx_3 + nx_2}{m+n},\quad \frac{mx_1 + nx_3}{m+n}
$$

입니다. 세 수를 더하면 $\dfrac{(m+n)(x_1 + x_2 + x_3)}{m+n} = x_1 + x_2 + x_3$이므로 삼각형 DEF의 무게중심의 $x$좌표는 $\dfrac{x_1 + x_2 + x_3}{3}$입니다. $y$좌표도 같으므로 두 무게중심은 일치합니다.

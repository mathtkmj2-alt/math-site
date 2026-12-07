---
title: 한 꼭짓점이 원점인 삼각형의 넓이
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 원점 O와 두 점 A(x₁, y₁), B(x₂, y₂)를 꼭짓점으로 하는 삼각형의 넓이는 |x₁y₂ − x₂y₁|의 절반입니다. 세 꼭짓점의 좌표로 넓이를 구하는 공식도 함께 정리합니다.
formula: '\triangle\text{OAB} = \frac{1}{2}|x_1y_2 - x_2y_1|'
formulas:
  - name: 한 꼭짓점이 원점인 삼각형의 넓이
    tex: '\triangle\text{OAB} = \frac{1}{2}|x_1y_2 - x_2y_1|'
    note: '$\text{O}(0, 0)$, $\text{A}(x_1, y_1)$, $\text{B}(x_2, y_2)$'
  - name: 세 꼭짓점이 주어진 삼각형의 넓이
    tex: '\begin{aligned}S = \tfrac{1}{2}|&x_1y_2 + x_2y_3 + x_3y_1 \\ &- x_2y_1 - x_3y_2 - x_1y_3|\end{aligned}'
    note: '세 꼭짓점 $(x_1, y_1)$, $(x_2, y_2)$, $(x_3, y_3)$'
figure: |
  size 260 200
  axes -0.6 5.6 -0.6 3.8
  point O0 0 0 -
  point A 4 1 - dot
  point B 1 3 - dot
  point H 1.647 0.412 s
  fill O0-A-B 1
  poly O0-A-B
  dash B-H
  right B H A
  text 2.05 3.25 "B(x₂, y₂)"
  text 4.4 0.5 "A(x₁, y₁)"
  caption 밑변 OA, 높이 BH
order: 2022
prerequisites: [high/point-line-distance]
---

## 유도 과정

**1단계. 밑변.** $\overline{\text{OA}} = \sqrt{x_1^2 + y_1^2}$이고, 직선 OA의 방정식은 $y = \dfrac{y_1}{x_1}x$, 즉 $y_1x - x_1y = 0$입니다.

**2단계. 높이.** 점 B에서 직선 OA에 내린 수선의 발을 H라 하면, 높이 BH는 점 B와 직선 OA 사이의 거리이므로

$$
\begin{aligned}
\overline{\text{BH}} &= \frac{|y_1x_2 - x_1y_2|}{\sqrt{y_1^2 + (-x_1)^2}} \\
&= \frac{|x_1y_2 - x_2y_1|}{\sqrt{x_1^2 + y_1^2}}
\end{aligned}
$$

**3단계. 넓이.**

$$
\begin{aligned}
\triangle\text{OAB} &= \frac{1}{2} \times \overline{\text{OA}} \times \overline{\text{BH}} \\
&= \frac{1}{2}|x_1y_2 - x_2y_1|
\end{aligned}
$$

($x_1 = 0$일 때도 직선 OA가 $x = 0$이 되어 같은 결과가 나옵니다.)

## 세 꼭짓점이 주어진 경우

세 꼭짓점을 평행이동하여 $(x_1, y_1)$이 원점에 오게 하면 나머지 두 점은 $(x_2 - x_1, y_2 - y_1)$, $(x_3 - x_1, y_3 - y_1)$이 됩니다. 평행이동해도 넓이는 변하지 않으므로 위 공식에 넣고 전개하면

$$
\begin{aligned}
&(x_2 - x_1)(y_3 - y_1) - (x_3 - x_1)(y_2 - y_1) \\
&= x_1y_2 + x_2y_3 + x_3y_1 - x_2y_1 - x_3y_2 - x_1y_3
\end{aligned}
$$

이고, 이 값의 절댓값의 절반이 넓이입니다.

---
title: 두 점 사이의 거리
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 수직선 위의 두 점 사이의 거리는 좌표의 차의 절댓값이고, 좌표평면 위의 두 점 사이의 거리는 피타고라스 정리로 구합니다.
formula: '\overline{\text{AB}} = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}'
formulas:
  - name: 수직선 위의 두 점 사이의 거리
    tex: '\overline{\text{AB}} = |x_2 - x_1|'
    note: '$\text{A}(x_1)$, $\text{B}(x_2)$'
  - name: 수직선 위의 원점과 한 점 사이의 거리
    tex: '\overline{\text{OA}} = |x_1|'
    note: '$\text{O}(0)$, $\text{A}(x_1)$'
  - name: 좌표평면 위의 두 점 사이의 거리
    tex: '\overline{\text{AB}} = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}'
    note: '$\text{A}(x_1, y_1)$, $\text{B}(x_2, y_2)$'
  - name: 좌표평면 위의 원점과 한 점 사이의 거리
    tex: '\overline{\text{OA}} = \sqrt{x_1^2 + y_1^2}'
    note: '$\text{O}(0, 0)$, $\text{A}(x_1, y_1)$'
figure: |
  size 260 200
  axes -0.6 7 -0.6 4.8
  point A 1 1 - dot
  point B 5 4 - dot
  point C 5 1 - dot
  seg A-B
  dash A-C C-B
  right A C B
  text 1.1 0.5 "A(x₁, y₁)"
  text 4.6 4.45 "B(x₂, y₂)"
  text 5.3 0.55 "C(x₂, y₁)"
  text 3.1 1.35 "|x₂ − x₁|"
  text 6 2.5 "|y₂ − y₁|"
  caption 직각삼각형 ABC에서 피타고라스 정리를 쓴다
points:
  - '두 점의 순서를 바꾸어도 거리는 같음: $|x_2 - x_1| = |x_1 - x_2|$, $(x_2 - x_1)^2 = (x_1 - x_2)^2$'
order: 2000
prerequisites: [middle/pythagorean-theorem, middle/coordinate-plane, middle/absolute-value]
---

## 개념

**수직선 위**에서 두 점 $\text{A}(x_1)$, $\text{B}(x_2)$ 사이의 거리는 큰 좌표에서 작은 좌표를 뺀 값입니다.

- $x_1 \le x_2$이면 $\overline{\text{AB}} = x_2 - x_1$
- $x_1 > x_2$이면 $\overline{\text{AB}} = x_1 - x_2$

두 경우를 합치면 $\overline{\text{AB}} = |x_2 - x_1|$입니다.

## 유도 과정 (좌표평면)

**1단계.** 점 $\text{A}(x_1, y_1)$을 지나고 $x$축에 평행한 직선과, 점 $\text{B}(x_2, y_2)$를 지나고 $y$축에 평행한 직선의 교점을 C라 하면 $\text{C}(x_2, y_1)$입니다.

**2단계.** A와 C는 $y$좌표가 같고, B와 C는 $x$좌표가 같으므로

$$
\overline{\text{AC}} = |x_2 - x_1|, \quad \overline{\text{BC}} = |y_2 - y_1|
$$

**3단계.** $\triangle\text{ABC}$는 $\angle\text{C} = 90^\circ$인 직각삼각형이므로 피타고라스 정리에 의하여

$$
\begin{aligned}
\overline{\text{AB}}^2 &= \overline{\text{AC}}^2 + \overline{\text{BC}}^2 \\
&= (x_2 - x_1)^2 + (y_2 - y_1)^2
\end{aligned}
$$

$\overline{\text{AB}} > 0$이므로 양의 제곱근을 택합니다. $x_1 = x_2$ 또는 $y_1 = y_2$여서 삼각형이 생기지 않을 때도 공식은 $|y_2 - y_1|$ 또는 $|x_2 - x_1|$이 되어 그대로 성립합니다.

원점 $\text{O}(0, 0)$과 $\text{A}(x_1, y_1)$ 사이의 거리는 공식에 $x_1, y_1$ 대신 $0$을 넣은 경우입니다.

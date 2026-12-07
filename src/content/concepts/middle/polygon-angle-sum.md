---
title: 다각형의 내각과 외각의 크기의 합
level: middle
grade: 중1
category: 평면도형의 성질
summary: n각형의 내각의 크기의 합은 180°×(n−2)이고, 외각의 크기의 합은 n에 관계없이 항상 360°입니다. 한 꼭짓점에서 대각선을 그어 다각형을 삼각형으로 나누어 설명합니다.
formula: '\begin{aligned}&(n\text{각형의 내각의 크기의 합}) = 180^\circ \times (n-2) \\ &(n\text{각형의 외각의 크기의 합}) = 360^\circ\end{aligned}'
formulas:
  - name: '$n$각형의 내각의 크기의 합'
    tex: '180^\circ \times (n-2)'
  - name: '$n$각형의 외각의 크기의 합'
    tex: '360^\circ'
figure: |
  size 240 200
  point A 2 0 e
  point B 1 1.732 ne
  point C -1 1.732 nw
  point D -2 0 w
  point E -1 -1.732 sw
  point F 1 -1.732 se
  poly A-B-C-D-E-F
  seg A-C A-D A-E
  text 0.667 1.155 "1"
  text -0.333 0.577 "2"
  text -0.333 -0.577 "3"
  text 0.667 -1.155 "4"
  caption 육각형은 삼각형 4개로 나누어진다: 180° × 4 = 720°
points:
  - '$n$각형의 한 꼭짓점에서 대각선을 모두 그으면 $(n-2)$개의 삼각형으로 나누어짐'
  - '외각의 크기의 합은 꼭짓점의 개수에 관계없이 항상 $360^\circ$'
order: 229
prerequisites: [middle/triangle-interior-exterior, middle/diagonal-count]
---

## 내각의 크기의 합

$n$각형의 한 꼭짓점에서 대각선을 모두 그으면 $(n-2)$개의 삼각형으로 나누어집니다. 나누어진 삼각형들의 내각을 모두 모으면 $n$각형의 내각을 빈틈없이 채우므로

$$
\begin{aligned}
&(n\text{각형의 내각의 크기의 합}) \\
&= (\text{삼각형의 내각의 크기의 합}) \\
&\quad \times (\text{삼각형의 개수}) \\
&= 180^\circ \times (n-2)
\end{aligned}
$$

**다른 방법.** $n$각형의 내부에 한 점 P를 잡고 P와 각 꼭짓점을 이으면 삼각형이 $n$개 생깁니다. 이 삼각형들의 내각의 합에는 점 P에 모인 각 $360^\circ$가 들어 있으므로 빼 줍니다.

$$
180^\circ \times n - 360^\circ = 180^\circ \times (n-2)
$$

## 외각의 크기의 합

한 꼭짓점에서 내각과 외각의 크기의 합은 $180^\circ$이고, $n$각형의 꼭짓점은 $n$개이므로

$$
\begin{aligned}
&(\text{내각의 크기의 합}) + (\text{외각의 크기의 합}) \\
&= 180^\circ \times n
\end{aligned}
$$

따라서

$$
\begin{aligned}
&(\text{외각의 크기의 합}) \\
&= 180^\circ \times n - 180^\circ \times (n-2) \\
&= 360^\circ
\end{aligned}
$$

---
title: 평행한 두 직선 사이의 거리
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 평행한 두 직선 사이의 거리는 한 직선 위의 아무 점과 다른 직선 사이의 거리와 같습니다. 계산하기 쉬운 점을 골라 점과 직선 사이의 거리 공식을 씁니다.
formula: 'd = \frac{|c - c''|}{\sqrt{a^2 + b^2}}'
formulas:
  - name: 평행한 두 직선 사이의 거리
    tex: 'd = \frac{|c - c''|}{\sqrt{a^2 + b^2}}'
    note: '두 직선 $ax + by + c = 0$, $ax + by + c'' = 0$ ($c \neq c''$)'
figure: |
  size 260 200
  axes -1.2 5.7 -2.2 3.4
  point A1 -1 0 -
  point A2 5 3 -
  point B1 -0.5 -2.25 -
  point B2 5 0.5 -
  point P 1 1 nw dot
  point H 2 -1 se
  seg A1-A2 B1-B2
  dash P-H
  right P H B2
  label P-H "d"
  text 5.35 3.1 "l"
  text 5.35 0.6 "l′"
  para A1-A2 B1-B2 1
  caption l 위의 점 P와 직선 l′ 사이의 거리
points:
  - '**평행한 두 직선 사이의 거리**: 두 직선 $l$, $l''$이 평행할 때, 직선 $l$ 위의 임의의 점 P와 직선 $l''$ 사이의 거리'
  - '구하는 방법: 한 직선 위의 점 하나($x$축·$y$축과의 교점 등 계산이 간단한 점)를 골라 점과 직선 사이의 거리 공식을 씀'
order: 2020
prerequisites: [high/point-line-distance]
---

## 왜 그럴까?

두 직선이 평행하면 한 직선 위의 어느 점에서 다른 직선에 수선을 그어도 그 길이가 모두 같습니다. 그래서 점 하나만 골라 계산하면 됩니다.

직선 $l : ax + by + c = 0$ 위의 점 $(x_1, y_1)$을 고르면 $ax_1 + by_1 = -c$이므로, 직선 $l' : ax + by + c' = 0$과의 거리는

$$
\begin{aligned}
d &= \frac{|ax_1 + by_1 + c'|}{\sqrt{a^2 + b^2}} \\
&= \frac{|c' - c|}{\sqrt{a^2 + b^2}}
\end{aligned}
$$

입니다. 이 공식은 두 식의 $x$, $y$의 계수를 똑같이 맞춘 뒤에 씁니다.

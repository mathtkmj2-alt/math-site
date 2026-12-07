---
title: 사건과 경우의 수
level: high
grade: 공통수학1
category: 경우의 수
summary: 실험이나 관찰로 일어나는 결과를 사건, 사건이 일어날 수 있는 모든 경우의 가짓수를 경우의 수라고 합니다. 경우는 수형도나 순서쌍으로 빠짐없이, 중복 없이 셉니다.
formula: '\begin{aligned}&(\text{경우의 수}) \\ &= (\text{사건이 일어나는} \\ &\qquad \text{모든 경우의 가짓수})\end{aligned}'
formulas:
  - name: 경우의 수
    tex: '\begin{aligned}&(\text{경우의 수}) \\ &= (\text{사건이 일어나는} \\ &\qquad \text{모든 경우의 가짓수})\end{aligned}'
    note: '모든 경우를 빠짐없이, 중복되지 않게 셈'
figure: |
  size 260 220
  text 0 2.4 "a"
  text 0 0 "b"
  text 0 -2.4 "c"
  text 1.6 3.1 "b"
  text 1.6 1.7 "c"
  text 1.6 0.7 "a"
  text 1.6 -0.7 "c"
  text 1.6 -1.7 "a"
  text 1.6 -3.1 "b"
  text 3.0 3.1 "c"
  text 3.0 1.7 "b"
  text 3.0 0.7 "c"
  text 3.0 -0.7 "a"
  text 3.0 -1.7 "b"
  text 3.0 -3.1 "a"
  text 4.6 3.1 "(a, b, c)"
  text 4.6 1.7 "(a, c, b)"
  text 4.6 0.7 "(b, a, c)"
  text 4.6 -0.7 "(b, c, a)"
  text 4.6 -1.7 "(c, a, b)"
  text 4.6 -3.1 "(c, b, a)"
  point P1 0.25 2.4 -
  point Q1 1.35 3.1 -
  point Q2 1.35 1.7 -
  point P2 0.25 0 -
  point Q3 1.35 0.7 -
  point Q4 1.35 -0.7 -
  point P3 0.25 -2.4 -
  point Q5 1.35 -1.7 -
  point Q6 1.35 -3.1 -
  point R1 1.85 3.1 -
  point S1 2.75 3.1 -
  point R2 1.85 1.7 -
  point S2 2.75 1.7 -
  point R3 1.85 0.7 -
  point S3 2.75 0.7 -
  point R4 1.85 -0.7 -
  point S4 2.75 -0.7 -
  point R5 1.85 -1.7 -
  point S5 2.75 -1.7 -
  point R6 1.85 -3.1 -
  point S6 2.75 -3.1 -
  seg P1-Q1 P1-Q2 P2-Q3 P2-Q4 P3-Q5 P3-Q6
  seg R1-S1 R2-S2 R3-S3 R4-S4 R5-S5 R6-S6
  caption a, b, c를 일렬로 나열하는 경우의 수형도와 순서쌍
points:
  - '**사건**: 어떤 실험이나 관찰에 의하여 일어나는 결과'
  - '**경우의 수**: 사건이 일어날 수 있는 모든 경우의 가짓수'
  - '**수형도**: 사건이 일어나는 모든 경우를 나뭇가지 모양의 그림으로 나타낸 것'
  - '**순서쌍**: 사건이 일어나는 경우를 순서대로 짝 지어 $(a, b, c)$처럼 나타낸 것'
order: 1300
prerequisites: [middle/counting-basics]
---

## 개념

- 실험이나 관찰에 의하여 일어나는 결과를 **사건**이라고 합니다.
- 한 사건이 일어날 수 있는 모든 경우의 가짓수를 그 사건의 **경우의 수**라고 합니다.
- 경우의 수를 셀 때에는 모든 경우를 **빠짐없이**, **중복되지 않게** 세어야 합니다. 이를 위해 수형도나 순서쌍을 씁니다.

## 수형도와 순서쌍

**수형도**는 첫 번째로 정하는 것부터 가지를 뻗어, 다음에 정하는 것을 가지 끝에 차례로 이어 그린 그림입니다. 가지의 끝이 하나의 경우를 나타내므로 가지 끝의 개수가 경우의 수입니다.

**순서쌍**은 정한 것들을 정한 순서대로 괄호 안에 나열한 것입니다. 위 그림의 $6$개 순서쌍은 수형도의 가지 끝 $6$개와 하나씩 대응합니다.

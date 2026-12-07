---
title: 히스토그램
level: middle
grade: 중1
category: 자료의 정리와 해석
summary: 도수분포표에서 가로축에 계급, 세로축에 도수를 적고 직사각형을 이어 그린 그래프입니다. 직사각형의 넓이는 도수에 정비례하고, 넓이의 합은 (계급의 크기)×(도수의 총합)입니다.
formula: '\begin{aligned} &(\text{직사각형의 넓이의 합}) \\ &= (\text{계급의 크기}) \times (\text{도수의 총합}) \end{aligned}'
formulas:
  - name: 각 직사각형의 넓이
    tex: '(\text{계급의 크기}) \times (\text{그 계급의 도수})'
  - name: 직사각형의 넓이의 합
    tex: '\begin{aligned} &(\text{계급의 크기}) \\ &\times (\text{도수의 총합}) \end{aligned}'
figure: |
  size 260 190
  point O0 0 0 -
  point XE 7.6 0 -
  point YE 0 4 -
  seg O0-XE O0-YE
  point a0 1 0 -
  point b0 2 0 -
  point c0 2 0.9 -
  point d0 1 0.9 -
  fill a0-b0-c0-d0 2
  poly a0-b0-c0-d0
  point a1 2 0 -
  point b1 3 0 -
  point c1 3 2.25 -
  point d1 2 2.25 -
  fill a1-b1-c1-d1 2
  poly a1-b1-c1-d1
  point a2 3 0 -
  point b2 4 0 -
  point c2 4 3.15 -
  point d2 3 3.15 -
  fill a2-b2-c2-d2 2
  poly a2-b2-c2-d2
  point a3 4 0 -
  point b3 5 0 -
  point c3 5 1.8 -
  point d3 4 1.8 -
  fill a3-b3-c3-d3 2
  poly a3-b3-c3-d3
  point a4 5 0 -
  point b4 6 0 -
  point c4 6 0.9 -
  point d4 5 0.9 -
  fill a4-b4-c4-d4 2
  poly a4-b4-c4-d4
  text 7.3 -0.35 "(계급)"
  text 0 4.35 "(도수)"
  caption 가로는 계급의 크기, 세로는 도수인 직사각형
points:
  - '**히스토그램**: 가로축에 계급의 양 끝 값, 세로축에 도수를 적고, 계급의 크기를 가로로 도수를 세로로 하는 직사각형을 차례로 그린 그래프'
  - '직사각형의 가로의 길이는 모두 같으므로 **직사각형의 넓이는 도수에 정비례**'
  - '자료의 분포 상태를 한눈에 알아볼 수 있음'
order: 275
prerequisites: [middle/frequency-table, middle/coordinate-plane]
---


## 히스토그램

도수분포표에서 가로축에 **계급**, 세로축에 **도수**를 적고, 각 계급의 크기를 가로로, 도수를 세로로 하는 직사각형을 **이어서** 그린 그래프를 **히스토그램**이라고 합니다.

- 직사각형의 가로는 모두 계급의 크기로 같으므로, **직사각형의 넓이는 도수에 정비례**합니다.
- 따라서 직사각형의 넓이의 합은

$$
(\text{계급의 크기}) \times (\text{도수의 총합})
$$

- 막대그래프와 달리 직사각형 사이에 **빈틈이 없습니다.** 계급이 끊김 없이 이어진 수의 구간이기 때문입니다.

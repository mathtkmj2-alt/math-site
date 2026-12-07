---
title: 상대도수의 분포를 나타낸 그래프
level: middle
grade: 중1
category: 자료의 정리와 해석
summary: 상대도수의 분포표를 히스토그램이나 도수분포다각형 모양으로 나타낸 그래프입니다. 그래프와 가로축으로 둘러싸인 부분의 넓이는 계급의 크기와 같고, 전체 도수가 다른 두 자료를 한 그래프에 나타내어 비교할 수 있습니다.
formula: '\begin{aligned}&(\text{그래프와 가로축으로 둘러싸인 부분의 넓이}) \\ &= (\text{계급의 크기}) \times (\text{상대도수의 총합}) \\ &= (\text{계급의 크기})\end{aligned}'
formulas:
  - name: 그래프와 가로축으로 둘러싸인 부분의 넓이
    tex: '\begin{aligned}&(\text{계급의 크기}) \times (\text{상대도수의 총합}) \\ &= (\text{계급의 크기})\end{aligned}'
figure: |
  size 270 200
  point O0 0 0 -
  point XE 7.6 0 -
  point YE 0 4.3 -
  seg O0-XE O0-YE
  point t1 0 1 -
  point u1 -0.15 1 -
  seg t1-u1
  text -0.65 1 "0.1"
  point t2 0 2 -
  point u2 -0.15 2 -
  seg t2-u2
  text -0.65 2 "0.2"
  point t3 0 3 -
  point u3 -0.15 3 -
  seg t3-u3
  text -0.65 3 "0.3"
  point t4 0 4 -
  point u4 -0.15 4 -
  seg t4-u4
  text -0.65 4 "0.4"
  point p0 0.5 0 -
  point p1 1.5 1.0 -
  point p2 2.5 3.0 -
  point p3 3.5 3.5 -
  point p4 4.5 2.0 -
  point p5 5.5 0.5 -
  point p6 6.5 0 -
  thick p0-p1 p1-p2 p2-p3 p3-p4 p4-p5 p5-p6
  point q0 0.5 0 -
  point q1 1.5 0.5 -
  point q2 2.5 1.5 -
  point q3 3.5 3.0 -
  point q4 4.5 3.5 -
  point q5 5.5 1.5 -
  point q6 6.5 0 -
  dash q0-q1 q1-q2 q2-q3 q3-q4 q4-q5 q5-q6
  text 2.2 3.6 "A"
  text 5.0 3.85 "B"
  text 7.3 -0.35 "(계급)"
  text 0.2 4.65 "(상대도수)"
  caption 전체 도수가 다른 두 집단 A, B의 상대도수의 분포
points:
  - '가로축에 각 계급의 양 끝 값, 세로축에 상대도수를 적고 히스토그램이나 도수분포다각형과 같은 모양으로 그림'
  - '상대도수의 총합이 1이므로 넓이는 (계급의 크기)'
  - '전체 도수가 다른 두 자료도 상대도수의 그래프로 그리면 분포 상태를 한눈에 비교할 수 있음'
  - '그래프가 오른쪽으로 더 치우친 쪽이 변량이 큰 자료가 상대적으로 많음'
order: 278
prerequisites: [middle/relative-frequency, middle/frequency-polygon]
---

## 개념

상대도수의 분포표를 히스토그램이나 도수분포다각형과 같은 모양으로 나타낸 그래프를 **상대도수의 분포를 나타낸 그래프**라고 합니다. 가로축에는 각 계급의 양 끝 값을, 세로축에는 상대도수를 적습니다.

같은 자료 안에서는 모든 도수를 같은 수(도수의 총합)로 나누었으므로, 도수로 그린 그래프와 모양이 같고 세로축의 눈금만 다릅니다.

## 그래프의 넓이

상대도수의 분포를 나타낸 그래프에서 넓이의 합은

$$
\begin{aligned}
&(\text{계급의 크기}) \times (\text{상대도수의 총합}) \\
&= (\text{계급의 크기}) \times 1 = (\text{계급의 크기})
\end{aligned}
$$

입니다. 즉 전체 크기가 다른 두 자료도 상대도수 그래프로 그리면 넓이가 같아져서 겹쳐 그려 비교하기 좋습니다.

## 두 자료의 비교

전체 도수가 다른 두 자료는 도수로 비교하면 전체 크기의 영향을 받습니다. 상대도수는 전체에 대한 비율이므로, 두 자료의 상대도수의 그래프를 한 그림에 겹쳐 그리면 어느 쪽이 어떤 계급에 상대적으로 더 많이 몰려 있는지 바로 비교할 수 있습니다. 위 그림에서는 B의 그래프가 A보다 오른쪽으로 치우쳐 있으므로 B가 A보다 변량이 큰 쪽의 비율이 높습니다.

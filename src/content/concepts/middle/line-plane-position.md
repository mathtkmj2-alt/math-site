---
title: 공간에서 직선과 평면의 위치 관계
level: middle
grade: 중1
category: 기본 도형
summary: 공간에서 직선과 평면은 한 점에서 만나거나, 평행하거나, 직선이 평면에 포함됩니다. 직선 l이 평면 P와 점 H에서 만나고 H를 지나는 P 위의 모든 직선과 수직이면 l⊥P입니다.
formula: '\begin{aligned}&l \perp P \\ &(\text{점 A와 평면 } P \text{ 사이의 거리}) = \overline{AH}\end{aligned}'
formulas:
  - name: 직선과 평면의 위치 관계 (3가지)
    tex: '\text{한 점에서 만남},\ \ \text{평행},\ \ \text{포함}'
  - name: 직선과 평면의 수직
    tex: 'l \perp P'
    note: '직선 $l$이 평면 $P$와 점 H에서 만나고, H를 지나는 평면 $P$ 위의 모든 직선과 수직'
  - name: 점과 평면 사이의 거리
    tex: '\overline{AH}'
    note: 'H는 평면 $P$ 밖의 점 A에서 평면 $P$에 내린 수선의 발'
points:
  - '**평행**: 직선과 평면이 만나지 않음. $l \parallel P$로 나타냄'
  - '**포함**: 직선 위의 모든 점이 평면 위에 있음 (직선이 평면 위에 있음)'
order: 208
figure: |
  caption l ⊥ P, 점 A와 평면 P 사이의 거리는 AH
  size 260 210
  point P1 0 0 -
  point P2 5 0 -
  point P3 6.5 1.8 -
  point P4 1.5 1.8 -
  poly P1-P2-P3-P4
  point H 3.25 0.9 se dot
  point X1 1.2 0.9 -
  point X2 5.3 0.9 -
  point Y1 2.65 0.18 -
  point Y2 3.85 1.62 -
  seg X1-X2 Y1-Y2
  point T 3.25 3.8 -
  point A 3.25 2.9 e dot
  seg H-T
  right T H X2
  text 3.55 3.8 "l"
  text 0.9 0.3 "P"
prerequisites: [middle/skew-lines, middle/perpendicular-distance]
---

## 개념

```figure
caption 직선과 평면의 위치 관계
size 340 130
point a1 0 0 -
point a2 2.2 0 -
point a3 2.8 1 -
point a4 0.6 1 -
poly a1-a2-a3-a4
point a5 1.4 0.5 - dot
point a6 1.9 2 -
point a7 1.2 -0.15 -
seg a5-a6
dash a5-a7
point b1 3.3 0 -
point b2 5.5 0 -
point b3 6.1 1 -
point b4 3.9 1 -
poly b1-b2-b3-b4
point b5 3.7 1.7 -
point b6 5.9 1.7 -
seg b5-b6
point c1 6.6 0 -
point c2 8.8 0 -
point c3 9.4 1 -
point c4 7.2 1 -
poly c1-c2-c3-c4
point c5 6.9 0.3 -
point c6 9.1 0.7 -
seg c5-c6
text 1.4 -0.7 "한 점에서 만남"
text 4.7 -0.7 "평행"
text 8 -0.7 "포함"
```

공간에서 직선 $l$과 평면 $P$는 위 세 경우 중 하나입니다. 만나지 않을 때 $l \parallel P$라 합니다.

맨 위 그림처럼 직선 $l$이 평면 $P$와 점 H에서 만나고, H를 지나는 평면 $P$ 위의 **모든** 직선과 수직이면 $l \perp P$입니다. 이때 $l$ 위의 점 A에서 H까지의 거리 $\overline{AH}$가 점 A와 평면 $P$ 사이의 거리입니다.

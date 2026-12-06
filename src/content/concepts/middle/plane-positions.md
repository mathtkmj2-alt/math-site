---
title: 공간에서 두 평면의 위치 관계
level: middle
grade: 중1
category: 기본 도형
summary: 공간에서 두 평면은 한 직선(교선)에서 만나거나, 평행하거나, 일치합니다. 평면 P가 평면 Q에 수직인 직선을 포함하면 두 평면은 서로 수직(P⊥Q)입니다.
formula: '\begin{aligned}&P \parallel Q,\ \ P \perp Q \\ &\text{한 직선에서 만남},\ \text{평행},\ \text{일치}\end{aligned}'
formulas:
  - name: 두 평면의 위치 관계 (3가지)
    tex: '\text{한 직선에서 만남},\ \ \text{평행},\ \ \text{일치}'
  - name: 두 평면의 평행
    tex: 'P \parallel Q'
    note: '두 평면이 만나지 않을 때'
  - name: 두 평면의 수직
    tex: 'P \perp Q'
    note: '두 평면이 만나고, 평면 $P$가 평면 $Q$에 수직인 직선 $l$을 포함할 때'
points:
  - '두 평면이 만나면 그 교선은 직선'
  - '**평행한 두 평면 사이의 거리**: 평면 $P$ 위의 한 점에서 평면 $Q$에 내린 수선의 발까지의 거리'
order: 209
figure: |
  caption P ∥ Q, 두 평면 사이의 거리
  size 260 200
  point Q1 0 0 -
  point Q2 5 0 -
  point Q3 6.5 1.5 -
  point Q4 1.5 1.5 -
  point P1 0 2.2 -
  point P2 5 2.2 -
  point P3 6.5 3.7 -
  point P4 1.5 3.7 -
  poly Q1-Q2-Q3-Q4
  poly P1-P2-P3-P4
  point U 3.5 2.95 n dot "A"
  point H 3.5 0.75 s dot
  point R 5 0.75 -
  seg U-H
  right U H R
  text 0.9 2.55 "P"
  text 0.9 0.35 "Q"
  text 4.0 1.85 "거리"
prerequisites: [middle/line-plane-position]
---

## 개념

```figure
caption 두 평면이 한 직선에서 만남 (왼쪽), 수직 P ⊥ Q (오른쪽)
size 340 170
point a1 0 0 -
point a2 3 0 -
point a3 3.8 1.2 -
point a4 0.8 1.2 -
poly a1-a2-a3-a4
point a5 0.4 0.6 -
point a6 3.4 0.6 -
point a7 3.4 2.2 -
point a8 0.4 2.2 -
point a9 0.4 -0.6 -
point a10 3.4 -0.6 -
seg a5-a8 a8-a7 a7-a6
dash a5-a9 a9-a10 a10-a6
thick a5-a6
text 1.9 0.9 "교선"
point b1 4.6 0 -
point b2 7.6 0 -
point b3 8.8 1.2 -
point b4 5.8 1.2 -
poly b1-b2-b3-b4
point b5 5.2 0.6 -
point b6 8.2 0.6 -
point b7 8.2 3 -
point b8 5.2 3 -
poly b5-b6-b7-b8
point H 6.7 0.6 - dot
point T 6.7 2.6 -
seg H-T
right T H b6
text 6.95 2.5 "l"
text 5.55 2.7 "P"
text 5.2 0.2 "Q"
```

공간에서 두 평면 $P$, $Q$는

1. **한 직선에서 만난다**: 두 평면의 교선은 직선입니다.
2. **평행하다**: 만나지 않습니다. $P \parallel Q$
3. **일치한다.**

두 평면 $P$, $Q$가 만나고, 평면 $P$가 평면 $Q$에 수직인 직선 $l$을 포함하면 두 평면은 서로 수직이고 $P \perp Q$로 씁니다.

평행한 두 평면 사이의 거리는 맨 위 그림처럼 평면 $P$ 위의 점 A에서 평면 $Q$에 내린 수선의 발 H까지의 거리 $\overline{AH}$입니다. 점 A를 $P$ 위 어디에 잡아도 이 거리는 같습니다.

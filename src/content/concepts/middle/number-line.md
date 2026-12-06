---
title: 수직선
level: middle
grade: 중1
category: 정수와 유리수
summary: 직선 위의 한 점(원점)에 0을 대응시키고, 양수는 원점의 오른쪽, 음수는 원점의 왼쪽에 있는 점에 대응시킨 직선이 수직선입니다.
formula: '+a\ :\ \text{원점의 오른쪽으로 } a,\quad -a\ :\ \text{왼쪽으로 } a'
formulas:
  - name: 양수의 위치
    tex: '+a\ :\ \text{원점에서 오른쪽으로 } a\text{만큼}'
    note: '$a > 0$'
  - name: 음수의 위치
    tex: '-a\ :\ \text{원점에서 왼쪽으로 } a\text{만큼}'
    note: '$a > 0$'
points:
  - '**수직선**: 직선 위에 기준점을 정해 0을 대응시키고, 같은 간격으로 양수는 오른쪽, 음수는 왼쪽의 점에 대응시킨 직선'
  - '**원점**: 수직선에서 0에 대응하는 기준점 (기호 O)'
  - '원점의 오른쪽에 **양의 유리수**, 왼쪽에 **음의 유리수**가 있음'
  - '모든 유리수는 수직선 위의 한 점으로 나타낼 수 있음'
  - '분수 $\frac{b}{a}$는 이웃한 두 정수 사이를 $a$등분하여 나타냄'
order: 116
figure: |
  caption 수직선 위의 유리수
  size 320 150
  point L -4.6 0 -
  point R 4.6 0 -
  seg L-R
  point M4 -4 0 s dot "-4"
  point M3 -3 0 s dot "-3"
  point M2 -2 0 s dot "-2"
  point M1 -1 0 s dot "-1"
  point O 0 0 s dot "0"
  point P1 1 0 s dot "+1"
  point P2 2 0 s dot "+2"
  point P3 3 0 s dot "+3"
  point P4 4 0 s dot "+4"
  point A -2.5 0 n dot "-5/2"
  point B 1.3333 0 n dot "+4/3"
  text 0 0.6 "원점"
  text -2.6 -1.5 "음의 유리수"
  text 2.6 -1.5 "양의 유리수"
  point E1 -4.6 1.1 -
  point E2 4.6 -2 -
prerequisites: [middle/integers-rationals]
---

## 개념

직선 위에 기준이 되는 점 O를 정해 0을 대응시키고, 일정한 간격으로 눈금을 매겨 오른쪽 점에는 $+1, +2, +3, \dots$, 왼쪽 점에는 $-1, -2, -3, \dots$을 대응시킨 직선을 **수직선**이라고 합니다. 점 O를 **원점**이라고 합니다.

- $+\dfrac{4}{3}$은 $1$과 $2$ 사이를 3등분한 첫 번째 눈금, 곧 원점에서 오른쪽으로 $\dfrac{4}{3}$만큼 떨어진 점입니다.
- $-\dfrac{5}{2}$는 $-2$와 $-3$의 한가운데, 곧 원점에서 왼쪽으로 $\dfrac{5}{2}$만큼 떨어진 점입니다.

이렇게 모든 유리수는 수직선 위의 한 점으로 나타낼 수 있습니다. 수직선 위에서 원점까지의 거리는 [절댓값](../absolute-value/), 두 수의 크기 비교는 [수의 대소 관계](../number-comparison/)로 이어집니다.

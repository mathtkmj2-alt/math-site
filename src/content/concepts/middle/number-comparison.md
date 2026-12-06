---
title: 수의 대소 관계
level: middle
grade: 중1
category: 정수와 유리수
summary: 수직선 위에서 오른쪽에 있는 수가 왼쪽에 있는 수보다 큽니다. 양수끼리는 절댓값이 큰 수가 크고, 음수끼리는 절댓값이 큰 수가 작습니다.
formula: '(\text{음수}) < 0 < (\text{양수})'
formulas:
  - name: 양수, 0, 음수의 대소
    tex: '(\text{음수}) < 0 < (\text{양수})'
  - name: 양수끼리의 대소
    tex: '|a| > |b| \;\Rightarrow\; a > b'
    note: '$a$, $b$는 양수. 절댓값이 큰 수가 큼'
  - name: 음수끼리의 대소
    tex: '|a| > |b| \;\Rightarrow\; a < b'
    note: '$a$, $b$는 음수. 절댓값이 큰 수가 작음'
points:
  - '수직선 위에서 **오른쪽에 있는 수가 왼쪽에 있는 수보다 큼**'
  - '양수는 0보다 크고, 음수는 0보다 작음'
  - '양수는 음수보다 큼'
  - '양수끼리는 절댓값이 큰 수가 큼'
  - '음수끼리는 절댓값이 큰 수가 작음'
order: 118
figure: |
  caption 오른쪽으로 갈수록 큰 수
  size 320 170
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
  text -2.4 0.9 "← 작아진다"
  text 2.4 0.9 "커진다 →"
  text -2.6 -1.5 "음수: 절댓값이 클수록 작다"
  text 2.6 -2.3 "양수: 절댓값이 클수록 크다"
  point E1 -4.6 1.5 -
  point E2 4.6 -2.8 -
prerequisites: [middle/number-line, middle/absolute-value]
---

## 개념

수직선에서 오른쪽에 있는 수일수록 큽니다. 여기서 다음이 나옵니다.

- 양수는 원점의 오른쪽, 음수는 왼쪽에 있으므로 $(\text{음수}) < 0 < (\text{양수})$입니다.
- 양수끼리는 원점에서 멀수록, 곧 절댓값이 클수록 오른쪽에 있으므로 큽니다. $+\dfrac{5}{2} > +2$
- 음수끼리는 원점에서 멀수록, 곧 절댓값이 클수록 왼쪽에 있으므로 작습니다. $-\dfrac{5}{2} < -2$

분수와 소수가 섞여 있으면 통분하거나 같은 꼴로 바꾼 뒤 비교합니다. 대소 관계를 부등호로 나타내는 방법은 [부등호의 사용](../inequality-symbols/)에 있습니다.

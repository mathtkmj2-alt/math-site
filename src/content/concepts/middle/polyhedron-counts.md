---
title: 다면체의 면, 모서리, 꼭짓점의 개수
level: middle
grade: 중1
category: 입체도형의 성질
summary: n각기둥과 n각뿔대는 면 n+2개, 모서리 3n개, 꼭짓점 2n개이고, n각뿔은 면 n+1개, 모서리 2n개, 꼭짓점 n+1개입니다.
formula: '\begin{array}{c|ccc} & \text{면} & \text{모서리} & \text{꼭짓점} \\ \hline n\text{각기둥} & n+2 & 3n & 2n \\ n\text{각뿔} & n+1 & 2n & n+1 \\ n\text{각뿔대} & n+2 & 3n & 2n \end{array}'
formulas:
  - name: n각기둥의 (면, 모서리, 꼭짓점)의 개수
    tex: '(n+2,\ 3n,\ 2n)'
  - name: n각뿔의 (면, 모서리, 꼭짓점)의 개수
    tex: '(n+1,\ 2n,\ n+1)'
  - name: n각뿔대의 (면, 모서리, 꼭짓점)의 개수
    tex: '(n+2,\ 3n,\ 2n)'
  - name: 다면체의 면의 개수
    tex: '\begin{aligned}&(\text{면의 개수}) \\ &= (\text{옆면의 개수}) + (\text{밑면의 개수})\end{aligned}'
points:
  - '$n$각기둥, $n$각뿔대는 $(n+2)$면체, $n$각뿔은 $(n+1)$면체'
  - '$n$각기둥과 $n$각뿔대는 면, 모서리, 꼭짓점의 개수가 각각 같음'
order: 242
figure: |
  size 340 160
  caption n = 3일 때: 삼각기둥, 삼각뿔, 삼각뿔대의 꼭짓점(점)
  point q1 0 0 - dot
  point q2 3 0 - dot
  point q3 2.05 0.805 - dot
  point q4 0 3 - dot
  point q5 3 3 - dot
  point q6 2.05 3.805 - dot
  seg q1-q2
  dash q1-q3
  seg q1-q4
  dash q2-q3
  seg q2-q5
  dash q3-q6
  seg q4-q5
  seg q4-q6
  seg q5-q6
  point q7 5.5 0 - dot
  point q8 8.5 0 - dot
  point q9 7.55 0.805 - dot
  point q10 7.183 3.668 - dot
  seg q7-q8
  dash q7-q9
  seg q7-q10
  dash q8-q9
  seg q8-q10
  dash q9-q10
  point q11 11 0 - dot
  point q12 14 0 - dot
  point q13 13.05 0.805 - dot
  point q14 11.842 1.834 - dot
  point q15 13.342 1.834 - dot
  point q16 12.867 2.237 - dot
  seg q11-q12
  dash q11-q13
  seg q11-q14
  dash q12-q13
  seg q12-q15
  dash q13-q16
  seg q14-q15
  seg q14-q16
  seg q15-q16
  text 2 -0.8 "삼각기둥"
  text 7.5 -0.8 "삼각뿔"
  text 13 -0.8 "삼각뿔대"
prerequisites: [middle/pyramid-frustum]
---

## 유도 과정

밑면이 $n$각형이면 밑면 하나에 변과 꼭짓점이 각각 $n$개씩 있고, 옆면은 밑면의 변마다 하나씩 $n$개입니다.

**$n$각기둥.**

- 면: 옆면 $n$개 + 밑면 2개 $= n+2$
- 모서리: 위 밑면 $n$개 + 아래 밑면 $n$개 + 두 밑면을 잇는 $n$개 $= 3n$
- 꼭짓점: 위 밑면 $n$개 + 아래 밑면 $n$개 $= 2n$

**$n$각뿔.**

- 면: 옆면 $n$개 + 밑면 1개 $= n+1$
- 모서리: 밑면 $n$개 + 꼭짓점과 밑면을 잇는 $n$개 $= 2n$
- 꼭짓점: 밑면 $n$개 + 각뿔의 꼭짓점 1개 $= n+1$

**$n$각뿔대.** 밑면이 2개이고 두 밑면의 꼭짓점이 옆모서리로 하나씩 이어져 있으므로 $n$각기둥과 개수가 같습니다.

위 그림의 삼각기둥($n=3$)은 면 5개, 모서리 9개, 꼭짓점 6개이고, 삼각뿔은 면 4개, 모서리 6개, 꼭짓점 4개입니다.

> 참고: 이 세 입체 모두 (꼭짓점의 개수) − (모서리의 개수) + (면의 개수) $= 2$가 성립합니다. 볼록한 다면체에서 항상 성립하는 이 관계를 오일러의 공식이라고 합니다.

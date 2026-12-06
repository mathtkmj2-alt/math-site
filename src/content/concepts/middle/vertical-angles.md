---
title: 맞꼭지각
level: middle
grade: 중1
category: 기본 도형
summary: 서로 다른 두 직선이 한 점에서 만날 때 생기는 네 각을 교각이라 하고, 그중 서로 마주 보는 두 각을 맞꼭지각이라고 합니다. 맞꼭지각의 크기는 서로 같습니다.
formula: '\angle a = \angle c,\ \ \angle b = \angle d'
formulas:
  - name: 맞꼭지각의 성질
    tex: '\angle a = \angle c,\ \ \angle b = \angle d'
    note: '맞꼭지각의 크기는 서로 같다'
  - name: 이웃한 두 교각의 합
    tex: '\angle a + \angle b = 180^\circ'
    note: '한 직선 위에서 이웃한 두 각은 합쳐서 평각'
points:
  - '**교각**: 서로 다른 두 직선이 한 점에서 만날 때 생기는 네 개의 각 $\angle a$, $\angle b$, $\angle c$, $\angle d$'
  - '**맞꼭지각**: 교각 중 서로 마주 보는 두 각 ($\angle a$와 $\angle c$, $\angle b$와 $\angle d$)'
order: 204
figure: |
  caption 두 직선이 만날 때 생기는 맞꼭지각
  size 260 200
  point O 0 0 -
  point P1 -2.819 -1.026 -
  point P2 2.819 1.026 -
  point Q1 -1.268 2.719 -
  point Q2 1.268 -2.719 -
  seg P1-P2 Q1-Q2
  angle P2 O Q1 1 "a"
  angle Q1 O P1 2 "b"
  angle P1 O Q2 1 "c"
  angle Q2 O P2 2 "d"
prerequisites: [middle/angle-basics]
---

## 개념

두 직선이 한 점에서 만나면 그 점 둘레에 교각 네 개가 생기고, 마주 보는 두 각끼리 맞꼭지각입니다. 맞꼭지각은 **두 직선이 만나서** 생기는 각이어야 합니다.

## 왜 그럴까?

**1단계.** $\angle a$와 $\angle b$는 한 직선 위에서 이웃하므로 합이 평각입니다.

$$
\angle a + \angle b = 180^\circ
$$

**2단계.** $\angle b$와 $\angle c$도 다른 직선 위에서 이웃하므로

$$
\angle b + \angle c = 180^\circ
$$

**3단계.** 두 식에서

$$
\angle a = 180^\circ - \angle b = \angle c
$$

같은 방법으로 $\angle b = 180^\circ - \angle c = \angle d$입니다.

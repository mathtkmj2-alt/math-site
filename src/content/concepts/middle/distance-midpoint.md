---
title: 두 점 사이의 거리와 중점
level: middle
grade: 중1
category: 기본 도형
summary: 두 점을 잇는 선 중에서 가장 짧은 선분의 길이가 두 점 사이의 거리입니다. 선분 AB 위에서 양 끝점까지의 거리가 같은 점 M이 중점이고, AM=MB=½AB입니다.
formula: '\overline{AM} = \overline{MB} = \frac{1}{2}\overline{AB}'
formulas:
  - name: 선분의 중점
    tex: '\overline{AM} = \overline{MB} = \frac{1}{2}\overline{AB}'
    note: '점 M은 선분 AB의 중점'
  - name: 중점과 선분의 길이
    tex: '\overline{AB} = 2\overline{AM} = 2\overline{MB}'
points:
  - '**두 점 A, B 사이의 거리**: 두 점을 양 끝점으로 하는 선 중 길이가 가장 짧은 선인 선분 AB의 길이'
  - '**중점**: 선분 AB 위에 있으면서 양 끝점 A, B에서 같은 거리에 있는 점 M'
  - '$\overline{AB}$는 도형으로서 선분 AB를 나타내기도 하고, 그 선분의 길이를 나타내기도 함'
order: 202
figure: |
  caption M은 선분 AB의 중점
  size 280 140
  point A 0 0 s dot
  point M 3 0 s dot
  point B 6 0 s dot
  point P 2.2 1.8 -
  seg A-B
  dash A-P P-B
  ticks 1 A-M M-B
  point Z 2.2 2.4 -
  text 2.2 2.25 "더 긴 길"
prerequisites: [middle/lines-rays-segments]
---

## 개념

두 점 A, B를 잇는 길은 여러 가지이지만, 곧게 이은 선분 AB가 가장 짧습니다. 그래서 선분 AB의 길이를 **두 점 A, B 사이의 거리**라고 합니다.

## 왜 그럴까? (중점의 식)

점 M이 선분 AB의 중점이면 $\overline{AM} = \overline{MB}$이고, 두 선분을 이으면 선분 AB 전체가 됩니다.

$$
\overline{AB} = \overline{AM} + \overline{MB} = 2\overline{AM}
$$

양변을 2로 나누면 $\overline{AM} = \dfrac{1}{2}\overline{AB}$입니다.

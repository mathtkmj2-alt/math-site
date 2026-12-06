---
title: 작도와 길이가 같은 선분의 작도
level: middle
grade: 중1
category: 기본 도형
summary: 눈금 없는 자와 컴퍼스만 사용하여 도형을 그리는 것을 작도라고 합니다. 컴퍼스로 선분 AB의 길이를 재어 옮기면 길이가 같은 선분 CD를 작도할 수 있습니다.
formula: '\overline{AB} = \overline{CD}'
formulas:
  - name: 길이가 같은 선분의 작도
    tex: '\overline{AB} = \overline{CD}'
    note: '점 C를 중심으로 반지름이 $\overline{AB}$인 원을 그려 직선 $l$과 만나는 점이 D'
points:
  - '**작도**: 눈금 없는 자와 컴퍼스만을 사용하여 도형을 그리는 것'
  - '**눈금 없는 자**: 두 점을 이어 선분을 그리거나, 주어진 선분을 연장할 때 사용'
  - '**컴퍼스**: 원을 그리거나, 주어진 선분의 길이를 재어 옮길 때 사용'
  - '눈금 있는 자나 각도기로 재어 그리는 것은 작도가 아님'
order: 213
figure: |
  caption 선분 AB와 길이가 같은 선분 CD의 작도
  size 280 220
  point A -0.5 3.4 w dot
  point B 2 3.4 e dot
  seg A-B
  point L1 -2 0 -
  point L2 5 0 -
  seg L1-L2
  point C 1 0 sw dot
  point D 3.5 0 se dot
  circle C through D dash
  ticks 1 A-B C-D
  text 5.25 0.25 "l"
prerequisites: [middle/distance-midpoint]
---

## 작도 순서

1. 눈금 없는 자로 직선 $l$을 긋고, 그 위에 점 C를 잡습니다.
2. 컴퍼스를 벌려 $\overline{AB}$의 길이를 잽니다.
3. 점 C를 중심으로 반지름이 $\overline{AB}$인 원(점선)을 그려 직선 $l$과 만나는 점을 D라고 합니다.

## 왜 그럴까?

원 위의 모든 점은 중심에서 반지름만큼 떨어져 있습니다. 점 D는 중심이 C, 반지름이 $\overline{AB}$인 원 위의 점이므로 $\overline{CD} = \overline{AB}$입니다.

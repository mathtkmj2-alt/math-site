---
title: 수직과 점과 직선 사이의 거리
level: middle
grade: 중1
category: 기본 도형
summary: 두 직선의 교각이 직각이면 서로 직교(수직)한다고 하고, 한 직선을 다른 직선의 수선이라고 합니다. 직선 밖의 점 P에서 직선에 내린 수선의 발 H까지의 거리 PH가 점과 직선 사이의 거리입니다.
formula: '\begin{aligned}&\overline{AB} \perp l,\ \ \overline{AM} = \overline{BM} = \tfrac{1}{2}\overline{AB} \\ &(\text{점 P와 직선 } m \text{ 사이의 거리}) = \overline{PH}\end{aligned}'
formulas:
  - name: 직교 (수직)
    tex: '\overleftrightarrow{AB} \perp \overleftrightarrow{CD}'
    note: '두 직선 AB, CD의 교각이 직각일 때'
  - name: 수직이등분선
    tex: '\overline{AB} \perp l,\ \ \overline{AM} = \overline{BM} = \frac{1}{2}\overline{AB}'
    note: '직선 $l$은 선분 AB의 중점 M을 지나고 AB에 수직'
  - name: 점과 직선 사이의 거리
    tex: '\overline{PH}'
    note: 'H는 점 P에서 직선 $m$에 내린 수선의 발'
points:
  - '**직교**: 두 직선의 교각이 직각일 때 두 직선은 서로 직교한다고 함'
  - '**수직과 수선**: 직교하는 두 직선은 서로 **수직**이고, 한 직선을 다른 직선의 **수선**이라 함'
  - '**수직이등분선**: 선분의 중점을 지나고 그 선분에 수직인 직선'
  - '**수선의 발**: 직선 밖의 한 점 P에서 직선에 그은 수선과 그 직선의 교점 H'
  - '**점과 직선 사이의 거리**: 점 P와 직선 위의 점을 이은 선분 중 가장 짧은 선분 $\overline{PH}$의 길이'
order: 205
figure: |
  size 320 170
  point A 0 0 s dot
  point B 4 0 s dot
  point M 2 0 se dot
  point T 2 2 -
  point U 2 -1.4 -
  seg A-B T-U
  ticks 1 A-M M-B
  right B M T
  text 2.35 1.9 "l"
  point L1 5.5 -1 -
  point L2 10 -1 -
  point P 7 2 n dot
  point H 7 -1 s dot
  point X 9 -1 -
  seg L1-L2 P-H
  dash P-X
  right P H L2
  text 10.3 -0.7 "m"
  point Z 2 -2.5 -
  text 2 -2.3 "수직이등분선"
  text 7.75 -2.3 "점과 직선 사이의 거리"
prerequisites: [middle/vertical-angles, middle/distance-midpoint]
---

## 개념

```figure
caption 직교하는 두 직선 AB, CD
size 200 170
point O 0 0 -
point A -2 0 w
point B 2 0 e
point C 0 2 n
point D 0 -2 s
seg A-B C-D
right B O C
```

두 직선 AB, CD가 직각으로 만나면 $\overleftrightarrow{AB} \perp \overleftrightarrow{CD}$로 씁니다. 이때 직선 AB는 직선 CD의 수선이고, 직선 CD는 직선 AB의 수선입니다.

## 점과 직선 사이의 거리

맨 위 그림 오른쪽처럼 직선 $m$ 밖의 점 P에서 $m$에 수선을 그어 만나는 점이 수선의 발 H입니다. 점 P와 직선 $m$ 위의 여러 점을 이어 보면(점선) 모두 $\overline{PH}$보다 깁니다. 그래서 가장 짧은 $\overline{PH}$의 길이를 점 P와 직선 $m$ 사이의 거리로 정합니다.

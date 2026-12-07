---
title: 사각형이 원에 내접하기 위한 조건
level: middle
grade: 중3
category: 원의 성질
summary: 한 쌍의 대각의 크기의 합이 180°이거나, 한 외각의 크기가 그 외각에 이웃한 내각에 대한 대각의 크기와 같은 사각형은 원에 내접합니다.
formula: '\begin{aligned}&\angle\text{A} + \angle\text{C} = 180^\circ \text{ 또는 } \angle\text{B} + \angle\text{D} = 180^\circ \\ &\text{또는 } \angle\text{DCE} = \angle\text{A} \\ &\Rightarrow \square\text{ABCD는 원에 내접}\end{aligned}'
formulas:
  - name: 대각의 크기의 합
    tex: '\angle\text{A} + \angle\text{C} = 180^\circ \text{ 또는 } \angle\text{B} + \angle\text{D} = 180^\circ'
  - name: 외각과 그 내대각
    tex: '\angle\text{DCE} = \angle\text{A}'
  - name: 한 변에 대한 두 각
    tex: '\angle\text{BAC} = \angle\text{BDC}'
    note: '네 점이 한 원 위에 있을 조건'
figure: |
  size 240 230
  point O 0 0 -
  circle O 2 dash
  point A -1.813 0.845 nw
  point B -1.638 -1.147 sw
  point C 1.532 -1.286 s
  point D 1.286 1.532 ne
  point E 3.276 -1.362 s
  poly A-B-C-D
  seg C-E
  angle D A B 1
  angle D C E 1
  angle B C D 2
  caption 위 조건 중 하나를 만족하면 사각형은 원에 내접한다
points:
  - '한 쌍의 대각의 크기의 합이 $180^\circ$인 사각형은 원에 내접함'
  - '한 외각의 크기가 그 외각에 이웃한 내각에 대한 대각의 크기와 같은 사각형은 원에 내접함'
  - '$\angle\text{BAC} = \angle\text{BDC}$이면 $\square\text{ABCD}$는 원에 내접함'
  - '정사각형, 직사각형, 등변사다리꼴은 대각의 크기의 합이 $180^\circ$이므로 항상 원에 내접함'
order: 665
prerequisites: [middle/cyclic-quadrilateral, middle/concyclic-points]
---

## 개념

[원에 내접하는 사각형의 성질](../cyclic-quadrilateral/)의 역도 성립합니다. 다음 중 하나를 만족하는 사각형 ABCD는 원에 내접합니다.

1. 한 쌍의 대각의 크기의 합이 $180^\circ$
2. 한 외각의 크기가 그 외각에 이웃한 내각에 대한 대각의 크기와 같음 ($\angle\text{DCE} = \angle\text{A}$)
3. 한 변에 대하여 같은 쪽에 있는 두 각의 크기가 같음 ($\angle\text{BAC} = \angle\text{BDC}$)

조건 2는 $\angle\text{DCE} + \angle\text{DCB} = 180^\circ$이므로 조건 1과 같은 말이고, 조건 3은 [네 점이 한 원 위에 있을 조건](../concyclic-points/)입니다.

직사각형, 정사각형은 네 내각이 모두 $90^\circ$이고, 등변사다리꼴은 이웃한 두 밑각이 같아 대각의 합이 $180^\circ$이므로 항상 원에 내접합니다.

---
title: 정다각형의 한 내각과 한 외각의 크기
level: middle
grade: 중1
category: 평면도형의 성질
summary: 정다각형은 내각의 크기가 모두 같고 외각의 크기도 모두 같으므로, 정n각형의 한 내각의 크기는 180°×(n−2)÷n, 한 외각의 크기는 360°÷n입니다.
formula: '\begin{aligned}&(\text{정}n\text{각형의 한 내각의 크기}) = \dfrac{180^\circ \times (n-2)}{n} \\ &(\text{정}n\text{각형의 한 외각의 크기}) = \dfrac{360^\circ}{n}\end{aligned}'
formulas:
  - name: '정$n$각형의 한 내각의 크기'
    tex: '\dfrac{180^\circ \times (n-2)}{n}'
    note: '(내각의 크기의 합) ÷ (꼭짓점의 개수)'
  - name: '정$n$각형의 한 외각의 크기'
    tex: '\dfrac{360^\circ}{n}'
    note: '(외각의 크기의 합) ÷ (꼭짓점의 개수)'
figure: |
  size 240 200
  point A 2 0 e
  point B 1 1.732 ne
  point C -1 1.732 nw
  point D -2 0 w
  point E -1 -1.732 sw
  point F 1 -1.732 s
  point G 2.4 -1.732 -
  poly A-B-C-D-E-F
  seg F-G
  angle E F A 1 "120°"
  angle A F G 2 "60°"
  caption 정육각형: 한 내각 120°, 한 외각 60°
points:
  - '정다각형은 모든 내각의 크기가 같고, 모든 외각의 크기도 같음'
  - '정$n$각형의 외각의 개수는 꼭짓점의 개수와 같은 $n$'
  - '(한 내각의 크기) $= 180^\circ -$ (한 외각의 크기)로도 구할 수 있음'
order: 230
prerequisites: [middle/polygon-angle-sum]
---

## 유도 과정

**한 내각.** $n$각형의 내각의 크기의 합은 $180^\circ \times (n-2)$입니다. 정$n$각형은 $n$개의 내각의 크기가 모두 같으므로, 합을 꼭짓점의 개수 $n$으로 나눕니다.

$$
(\text{한 내각의 크기}) = \frac{180^\circ \times (n-2)}{n}
$$

**한 외각.** 다각형의 외각의 크기의 합은 항상 $360^\circ$이고, 정$n$각형은 $n$개의 외각의 크기가 모두 같으므로

$$
(\text{한 외각의 크기}) = \frac{360^\circ}{n}
$$

한 꼭짓점에서 내각과 외각의 크기의 합은 $180^\circ$이므로 두 식을 더하면

$$
\frac{180^\circ \times (n-2)}{n} + \frac{360^\circ}{n} = \frac{180^\circ \times n}{n} = 180^\circ
$$

로 맞습니다.

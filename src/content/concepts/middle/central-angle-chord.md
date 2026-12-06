---
title: 중심각과 현의 길이
level: middle
grade: 중1
category: 평면도형의 성질
summary: 한 원 또는 합동인 두 원에서 중심각의 크기가 같은 두 부채꼴의 현의 길이는 같습니다. 하지만 호의 길이와 달리 현의 길이는 중심각의 크기에 정비례하지 않습니다.
formula: '\angle AOB = \angle BOC \;\Rightarrow\; \overline{AB} = \overline{BC}'
formulas:
  - name: 중심각의 크기가 같으면 현의 길이가 같다
    tex: '\angle AOB = \angle BOC \;\Rightarrow\; \overline{AB} = \overline{BC}'
    note: '한 원 또는 합동인 두 원에서'
  - name: 현의 길이는 중심각의 크기에 정비례하지 않는다
    tex: '\angle AOC = 2\angle AOB \text{ 이지만 } \overline{AC} < 2\overline{AB}'
points:
  - '중심각의 크기에 **정비례하는 것**: 호의 길이, 부채꼴의 넓이'
  - '중심각의 크기에 **정비례하지 않는 것**: 현의 길이'
order: 234
figure: |
  caption △OAB ≡ △OBC (SAS 합동)이므로 AB = BC, 그러나 AC < AB + BC
  point O 0 0 s dot
  point A -2.954 -0.521 w
  point B -1.721 2.457 nw
  point C 1.5 2.598 ne
  fill O-A-B 1
  fill O-B-C 2
  circle O 3
  seg O-A O-B O-C A-B B-C
  dash A-C
  ticks 1 O-A O-B O-C
  ticks 2 A-B B-C
  angle A O B 1
  angle B O C 1
prerequisites: [middle/central-angle-arc-area, middle/triangle-congruence, middle/triangle-sides-angles]
---

## 개념

중심각의 크기가 같은 두 부채꼴은 현의 길이도 같습니다. 그러나 중심각의 크기가 2배가 되어도 현의 길이는 2배가 되지 않고 그보다 짧습니다. 그래서 중심각의 크기를 이용해 비례식을 세울 수 있는 것은 호의 길이와 넓이뿐이고, 현의 길이는 그렇게 구할 수 없습니다.

## 왜 그럴까?

**1단계 (현의 길이가 같은 이유).** 그림의 $\triangle OAB$(파랑)와 $\triangle OBC$(주황)에서

- $\overline{OA} = \overline{OB}$, $\overline{OB} = \overline{OC}$ (반지름)
- $\angle AOB = \angle BOC$

두 변의 길이와 그 끼인각의 크기가 각각 같으므로 $\triangle OAB \equiv \triangle OBC$ (SAS 합동)이고, $\overline{AB} = \overline{BC}$입니다.

**2단계 (정비례하지 않는 이유).** $\triangle ABC$에서 한 변의 길이는 나머지 두 변의 길이의 합보다 작으므로

$$
\overline{AC} < \overline{AB} + \overline{BC} = 2\overline{AB}
$$

즉 $\angle AOC = 2\angle AOB$이지만 $\overline{AC} \neq 2\overline{AB}$입니다.

---
title: 한 변과 양 끝 각으로 나머지 변 구하기
level: middle
grade: 중3
category: 삼각비
summary: 삼각형에서 한 변의 길이와 그 양 끝 각의 크기를 알면, 다른 꼭짓점에서 수선을 그어 같은 수선을 두 가지로 나타내는 방법으로 나머지 두 변의 길이를 구합니다.
formula: '\overline{AB} = \frac{a\sin C}{\sin A},\quad \overline{AC} = \frac{a\sin B}{\sin A}'
formulas:
  - name: 한 변과 양 끝 각을 알 때 나머지 두 변
    tex: '\overline{AB} = \frac{a\sin C}{\sin A},\quad \overline{AC} = \frac{a\sin B}{\sin A}'
    note: '$\triangle ABC$에서 $a = \overline{BC}$와 $\angle B$, $\angle C$를 알 때'
  - name: 나머지 한 각
    tex: '\angle A = 180^\circ - (\angle B + \angle C)'
points:
  - '직각삼각형이 생기도록 한 꼭짓점에서 대변에 **수선**을 긋고, 그 수선의 길이를 두 직각삼각형에서 각각 나타내어 같다고 놓음'
  - '그림과 식은 세 각이 모두 예각인 경우'
order: 607
figure: |
  point B 0 0 sw
  point C 10 0 se
  point A 4 6 n
  poly A-B-C
  angle C B A 1
  angle A C B 2
  label B-C "a"
prerequisites: [middle/triangle-side-sas-trig]
---

## 개념

$\triangle ABC$에서 한 변 $a = \overline{BC}$와 그 양 끝 각 $\angle B$, $\angle C$를 알면 삼각형이 하나로 정해집니다(ASA). 나머지 한 각은 $\angle A = 180^\circ - (\angle B + \angle C)$이고, 나머지 두 변은 수선을 그어 구합니다.

## 유도 과정

```figure
caption B에서 AC에 수선 BH
point B 0 0 sw
point C 10 0 se
point A 4 6 n
point H 5 5 ne
fill B-C-H 1
fill B-H-A 2
poly A-B-C
seg B-H
right B H C
angle C B A 1
angle A C B 2
label B-C "a"
```

**1단계. $\overline{AB}$ 구하기.** 꼭짓점 $B$에서 $\overline{AC}$에 내린 수선의 발을 $H$라 합니다. $\overline{BH}$를 두 직각삼각형에서 나타내면

- $\triangle BCH$(파랑)에서 빗변이 $a$이므로 $\overline{BH} = a\sin C$
- $\triangle ABH$(주황)에서 빗변이 $\overline{AB}$이므로 $\overline{BH} = \overline{AB}\sin A$

두 식이 같으므로 $a\sin C = \overline{AB}\sin A$, 즉

$$
\overline{AB} = \frac{a\sin C}{\sin A}
$$

```figure
caption C에서 AB에 수선 CH′
point B 0 0 sw
point C 10 0 se
point A 4 6 n
point H2 3.0769 4.6154 nw "H′"
fill C-B-H2 1
fill C-H2-A 2
poly A-B-C
seg C-H2
right C H2 B
angle C B A 1
angle A C B 2
label B-C "a"
```

**2단계. $\overline{AC}$ 구하기.** 꼭짓점 $C$에서 $\overline{AB}$에 내린 수선의 발을 $H'$이라 하면

- $\triangle BCH'$(파랑)에서 $\overline{CH'} = a\sin B$
- $\triangle ACH'$(주황)에서 $\overline{CH'} = \overline{AC}\sin A$

이므로 $a\sin B = \overline{AC}\sin A$, 즉

$$
\overline{AC} = \frac{a\sin B}{\sin A}
$$

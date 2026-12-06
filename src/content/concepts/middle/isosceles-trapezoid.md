---
title: 등변사다리꼴
level: middle
grade: 중2
category: 사각형의 성질
summary: 아랫변의 양 끝 각의 크기가 같은 사다리꼴이 등변사다리꼴입니다. 등변사다리꼴은 평행하지 않은 두 변의 길이가 같고, 두 대각선의 길이가 같습니다.
formula: '\begin{aligned}&\overline{AB} = \overline{DC} \\ &\overline{AC} = \overline{DB}\end{aligned}'
formulas:
  - name: 사다리꼴의 뜻
    tex: '\overline{AD} \parallel \overline{BC}'
    note: '한 쌍의 대변이 평행한 사각형'
  - name: 등변사다리꼴의 뜻
    tex: '\overline{AD} \parallel \overline{BC},\ \angle B = \angle C'
    note: '아랫변의 양 끝 각의 크기가 같은 사다리꼴'
  - name: 성질 ① 평행하지 않은 두 변의 길이가 같다
    tex: '\overline{AB} = \overline{DC}'
  - name: 성질 ② 두 대각선의 길이가 같다
    tex: '\overline{AC} = \overline{DB}'
  - name: 등변사다리꼴의 각
    tex: '\angle A = \angle D,\ \angle A + \angle B = 180^\circ'
points:
  - '사다리꼴에서 평행한 두 변을 **윗변**, **아랫변**이라 함 (위 공식은 $\overline{AD}$가 윗변, $\overline{BC}$가 아랫변)'
  - '$\triangle ABC \equiv \triangle DCB$ (SAS 합동), $\triangle ABD \equiv \triangle DCA$ (SSS 합동)'
  - '두 대각선의 교점을 $O$라 하면 $\triangle ABO \equiv \triangle DCO$ (ASA 합동)이고 $\overline{OB} = \overline{OC}$, $\overline{OA} = \overline{OD}$'
  - '한 쌍의 대변이 평행하고 다른 한 쌍의 길이가 같아도 평행사변형일 수 있으므로, 등변사다리꼴의 뜻은 **각**으로 정함'
order: 431
figure: |
  point A 2 3 nw
  point B 0 0 sw
  point C 8 0 se
  point D 6 3 ne
  poly A-B-C-D
  seg A-C B-D
  angle C B A 1
  angle D C B 1
  angle B A D 2
  angle A D C 2
  ticks 1 A-B D-C
  para A-D B-C
prerequisites: [middle/parallelogram-properties, middle/isosceles-triangle, middle/right-triangle-congruence, elementary/quadrilateral-types]
---

## 개념

한 쌍의 대변이 평행한 사각형을 **사다리꼴**이라 하고, 평행한 두 변을 윗변·아랫변이라고 합니다. 사다리꼴 중 **아랫변의 양 끝 각의 크기가 같은** 것을 **등변사다리꼴**이라고 합니다. $\overline{AD} \parallel \overline{BC}$이므로 $\angle A + \angle B = 180^\circ$, $\angle C + \angle D = 180^\circ$(동측내각)이고, $\angle B = \angle C$이므로 $\angle A = \angle D$입니다.

## 왜 그럴까? (성질 ① 평행하지 않은 두 변)

```figure
caption DE ∥ AB가 되도록 점 E를 잡는다
point A 2 3 nw
point B 0 0 sw
point C 8 0 se
point D 6 3 ne
point E 4 0 s
fill A-B-E-D 1
fill D-E-C 2
poly A-B-C-D
seg D-E
angle C B A 1
angle C E D 1
angle D C E 1
ticks 1 A-B D-E D-C
para A-D B-E
para A-B D-E 3
```

**1단계.** 점 $D$를 지나고 $\overline{AB}$에 평행한 직선을 그어 $\overline{BC}$와 만나는 점을 $E$라고 합니다.

**2단계.** $\overline{AD} \parallel \overline{BE}$, $\overline{AB} \parallel \overline{DE}$이므로 $\square ABED$(파랑)는 평행사변형입니다. 따라서 $\overline{AB} = \overline{DE}$입니다.

**3단계.** $\overline{AB} \parallel \overline{DE}$이므로 $\angle DEC = \angle B$ (동위각)입니다. 그런데 $\angle B = \angle C$이므로 $\angle DEC = \angle C$입니다.

**4단계.** $\triangle DEC$(주황)는 두 밑각이 같으므로 이등변삼각형이고, $\overline{DE} = \overline{DC}$입니다.

**5단계.** 따라서 $\overline{AB} = \overline{DE} = \overline{DC}$입니다.

## 왜 그럴까? (성질 ② 두 대각선)

```figure
caption △ABC ≡ △DCB (SAS 합동)
point A 2 3 nw
point B 0 0 sw
point C 8 0 se
point D 6 3 ne
fill A-B-C 1
fill D-C-B 2
poly A-B-C-D
seg A-C B-D
angle C B A 1
angle D C B 1
ticks 1 A-B D-C
para A-D B-C
```

**1단계.** $\triangle ABC$(파랑)와 $\triangle DCB$(주황)를 비교합니다.

**2단계.**

- $\overline{AB} = \overline{DC}$ (성질 ①)
- $\angle ABC = \angle DCB$ (등변사다리꼴의 뜻)
- $\overline{BC}$는 공통

두 변의 길이와 그 끼인각의 크기가 같으므로 **SAS 합동**입니다.

**3단계.** 대응변이므로 $\overline{AC} = \overline{DB}$입니다.

> 참고: $\triangle ABD$와 $\triangle DCA$도 $\overline{AB} = \overline{DC}$, $\overline{BD} = \overline{CA}$, $\overline{AD}$ 공통이므로 SSS 합동입니다. 또 위의 합동에서 $\angle ACB = \angle DBC$이므로, 두 대각선의 교점 $O$에 대해 $\triangle OBC$는 이등변삼각형이고 $\overline{OB} = \overline{OC}$, 따라서 $\overline{OA} = \overline{OD}$입니다.

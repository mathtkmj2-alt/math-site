---
title: 직사각형
level: middle
grade: 중2
category: 사각형의 성질
summary: 네 내각의 크기가 모두 같은 사각형이 직사각형입니다. 직사각형의 두 대각선은 길이가 같고 서로 다른 것을 이등분하며, 평행사변형은 한 내각이 직각이거나 두 대각선의 길이가 같으면 직사각형이 됩니다.
formula: '\begin{aligned}&\overline{AC} = \overline{BD} \\ &\overline{OA} = \overline{OB} = \overline{OC} = \overline{OD}\end{aligned}'
formulas:
  - name: 직사각형의 뜻
    tex: '\angle A = \angle B = \angle C = \angle D'
    note: '네 내각의 크기가 모두 같은 사각형 (각각 $90^\circ$)'
  - name: 직사각형의 성질 (대각선)
    tex: '\begin{aligned}&\overline{AC} = \overline{BD} \\ &\overline{OA} = \overline{OB} = \overline{OC} = \overline{OD}\end{aligned}'
    note: '두 대각선은 길이가 같고 서로 다른 것을 이등분 ($O$는 두 대각선의 교점)'
  - name: 평행사변형이 직사각형이 되는 조건 ①
    tex: '\angle A = 90^\circ'
    note: '한 내각의 크기가 $90^\circ$'
  - name: 평행사변형이 직사각형이 되는 조건 ②
    tex: '\overline{AC} = \overline{BD}'
    note: '두 대각선의 길이가 같음'
points:
  - '직사각형은 두 쌍의 대각의 크기가 각각 같으므로 **평행사변형**이고, 평행사변형의 성질을 모두 가짐 (대변의 길이가 같음 등)'
  - '네 내각의 합이 $360^\circ$이므로 직사각형의 한 내각은 $360^\circ \div 4 = 90^\circ$'
  - '두 대각선이 나눈 네 삼각형 $\triangle OAB$, $\triangle OBC$, $\triangle OCD$, $\triangle ODA$는 모두 **이등변삼각형**'
  - '평행사변형에 조건 ①, ② 중 **하나**만 더해지면 직사각형'
order: 228
figure: |
  point A 0 4 nw
  point B 0 0 sw
  point C 7 0 se
  point D 7 4 ne
  point O 3.5 2 s
  poly A-B-C-D
  seg A-C B-D
  right B A D
  right A B C
  right B C D
  right C D A
  ticks 1 O-A O-B O-C O-D
  para A-D B-C
  para A-B D-C 3
prerequisites: [middle/parallelogram-properties, middle/parallelogram-conditions]
---

## 개념

네 내각의 크기가 모두 같은 사각형을 **직사각형**이라 하며, 네 내각의 합이 $360^\circ$이므로 각 내각은 $90^\circ$입니다. 직사각형은 두 쌍의 대각의 크기가 각각 같으므로 [평행사변형](../parallelogram-conditions/)이고, 평행사변형의 성질을 모두 가집니다. 여기에 두 대각선의 길이가 같다는 성질이 더해집니다.

## 왜 그럴까? (두 대각선의 길이가 같다)

```figure
caption △ABC ≡ △DCB (SAS 합동)
point A 0 4 nw
point B 0 0 sw
point C 7 0 se
point D 7 4 ne
fill A-B-C 1
fill D-C-B 2
poly A-B-C-D
seg A-C B-D
right A B C
right B C D
ticks 1 A-B D-C
para A-D B-C
para A-B D-C 3
```

**1단계.** 직사각형 $ABCD$에서 $\triangle ABC$(파랑)와 $\triangle DCB$(주황)를 비교합니다. 두 삼각형은 가운데 부분이 겹쳐 있습니다.

**2단계.**

- $\overline{AB} = \overline{DC}$ (평행사변형의 대변)
- $\angle ABC = \angle DCB = 90^\circ$
- $\overline{BC}$는 공통

두 변의 길이와 그 끼인각의 크기가 같으므로 **SAS 합동**입니다.

**3단계.** 대응변이므로 $\overline{AC} = \overline{DB}$입니다.

**4단계.** 직사각형은 평행사변형이므로 대각선이 서로를 이등분합니다. 두 대각선의 길이가 같으므로 그 절반도 같아서

$$
\begin{aligned}
\overline{OA} = \overline{OC} &= \tfrac{1}{2}\overline{AC} \\
&= \tfrac{1}{2}\overline{BD} = \overline{OB} = \overline{OD}
\end{aligned}
$$

입니다.

## 왜 그럴까? (평행사변형이 직사각형이 되는 조건)

**조건 ① 한 내각이 직각인 경우.** 평행사변형에서 이웃한 두 각의 합은 $180^\circ$이므로 $\angle A = 90^\circ$이면 $\angle B = 180^\circ - 90^\circ = 90^\circ$입니다. 대각끼리는 크기가 같으므로 $\angle C = \angle A = 90^\circ$, $\angle D = \angle B = 90^\circ$입니다. 네 내각이 모두 같으므로 직사각형입니다.

**조건 ② 두 대각선의 길이가 같은 경우.**

```figure
caption 평행사변형에서 AC = DB이면 △ABC ≡ △DCB (SSS 합동)
point A 0 4 nw
point B 0 0 sw
point C 7 0 se
point D 7 4 ne
fill A-B-C 1
fill D-C-B 2
poly A-B-C-D
seg A-C B-D
ticks 1 A-B D-C
para A-D B-C
para A-B D-C 3
angle C B A 1
angle D C B 1
```

**1단계.** 평행사변형 $ABCD$에서 $\overline{AC} = \overline{DB}$라고 합시다. $\triangle ABC$와 $\triangle DCB$에서 $\overline{AB} = \overline{DC}$(대변), $\overline{AC} = \overline{DB}$, $\overline{BC}$는 공통이므로 **SSS 합동**입니다.

**2단계.** 대응각이므로 $\angle ABC = \angle DCB$입니다.

**3단계.** 평행사변형에서 이웃한 두 각의 합은 $180^\circ$이므로 $\angle ABC + \angle DCB = 180^\circ$이고, 두 각이 같으므로 각각 $90^\circ$입니다. 한 내각이 직각이므로 조건 ①에 의해 직사각형입니다.

---
title: 정사각형
level: middle
grade: 중2
category: 사각형의 성질
summary: 네 내각의 크기가 모두 같고 네 변의 길이가 모두 같은 사각형이 정사각형입니다. 정사각형의 두 대각선은 길이가 같고 서로 다른 것을 수직이등분합니다. 직사각형과 마름모가 각각 어떤 조건을 더하면 정사각형이 되는지 정리합니다.
formula: '\begin{aligned}&\overline{AC} = \overline{BD},\ \overline{AC} \perp \overline{BD} \\ &\overline{OA} = \overline{OB} = \overline{OC} = \overline{OD}\end{aligned}'
formulas:
  - name: 정사각형의 뜻
    tex: '\begin{aligned}&\angle A = \angle B = \angle C = \angle D \\ &\overline{AB} = \overline{BC} = \overline{CD} = \overline{DA}\end{aligned}'
    note: '네 내각의 크기가 모두 같고, 네 변의 길이가 모두 같은 사각형'
  - name: 정사각형의 성질 (대각선)
    tex: '\begin{aligned}&\overline{AC} = \overline{BD},\ \overline{AC} \perp \overline{BD} \\ &\overline{OA} = \overline{OB} = \overline{OC} = \overline{OD}\end{aligned}'
    note: '두 대각선은 길이가 같고 서로 다른 것을 수직이등분 ($O$는 두 대각선의 교점)'
  - name: 직사각형이 정사각형이 되는 조건
    tex: '\overline{AB} = \overline{BC}\ \text{또는}\ \overline{AC} \perp \overline{BD}'
    note: '이웃한 두 변의 길이가 같거나, 두 대각선이 수직 (둘 중 하나)'
  - name: 마름모가 정사각형이 되는 조건
    tex: '\angle A = 90^\circ\ \text{또는}\ \overline{AC} = \overline{BD}'
    note: '한 내각이 $90^\circ$이거나, 두 대각선의 길이가 같음 (둘 중 하나)'
points:
  - '정사각형은 네 내각이 같으므로 **직사각형**이고, 네 변이 같으므로 **마름모**임 → 두 사각형의 성질을 모두 가짐'
  - '두 대각선이 나눈 네 삼각형은 모두 합동인 **직각이등변삼각형** ($\angle OAB = 45^\circ$)'
  - '정사각형의 넓이 $= \frac{1}{2} \times (\text{대각선})^2$'
order: 430
figure: |
  point A 0 5 nw
  point B 0 0 sw
  point C 5 0 se
  point D 5 5 ne
  point O 2.5 2.5 s
  poly A-B-C-D
  seg A-C B-D
  ticks 1 A-B B-C C-D D-A
  right A B C
  right C O D
  ticks 2 O-A O-B O-C O-D
  para A-D B-C
  para A-B D-C 3
prerequisites: [middle/rectangle, middle/rhombus]
---

## 개념

네 내각의 크기가 모두 같고 네 변의 길이가 모두 같은 사각형을 **정사각형**이라고 합니다. 네 내각이 같으므로 [직사각형](../rectangle/)이고, 네 변이 같으므로 [마름모](../rhombus/)입니다. 따라서 두 사각형의 성질을 모두 가집니다.

## 왜 그럴까? (대각선의 성질)

**1단계.** 정사각형은 직사각형이므로 두 대각선의 길이가 같고 서로를 이등분합니다. $\overline{AC} = \overline{BD}$, $\overline{OA} = \overline{OB} = \overline{OC} = \overline{OD}$

**2단계.** 정사각형은 마름모이므로 두 대각선이 수직입니다. $\overline{AC} \perp \overline{BD}$

```figure
caption 네 삼각형은 모두 합동인 직각이등변삼각형
point A 0 5 nw
point B 0 0 sw
point C 5 0 se
point D 5 5 ne
point O 2.5 2.5 s
fill O-A-B 1
fill O-C-D 1
fill O-B-C 2
fill O-D-A 2
poly A-B-C-D
seg A-C B-D
right A O B
ticks 1 O-A O-B O-C O-D
angle B A O 1 "45°"
angle O B A 1 "45°"
para A-D B-C
para A-B D-C 3
```

**3단계.** 그래서 대각선이 나눈 네 삼각형은 두 변이 같고(눈금) 그 끼인각이 $90^\circ$인 **직각이등변삼각형**이며, 모두 SAS 합동입니다. 밑각은 $(180^\circ - 90^\circ) \div 2 = 45^\circ$입니다.

## 왜 그럴까? (정사각형이 되는 조건)

**직사각형 + 이웃한 두 변의 길이가 같음.** 직사각형은 대변의 길이가 같으므로 $\overline{AB} = \overline{DC}$, $\overline{BC} = \overline{AD}$입니다. 여기에 $\overline{AB} = \overline{BC}$이면 네 변이 모두 같아지고, 네 각은 이미 같으므로 정사각형입니다.

**직사각형 + 두 대각선이 수직.** 직사각형은 평행사변형이고, 대각선이 수직인 평행사변형은 마름모입니다. ([마름모](../rhombus/)의 조건 ②) 직사각형이면서 마름모이므로 정사각형입니다.

**마름모 + 한 내각이 직각.** 마름모는 평행사변형이고, 한 내각이 $90^\circ$인 평행사변형은 직사각형입니다. ([직사각형](../rectangle/)의 조건 ①) 마름모이면서 직사각형이므로 정사각형입니다.

**마름모 + 두 대각선의 길이가 같음.** 두 대각선의 길이가 같은 평행사변형은 직사각형입니다. ([직사각형](../rectangle/)의 조건 ②) 따라서 정사각형입니다.

정리하면, 직사각형에는 **마름모가 되는 조건**을, 마름모에는 **직사각형이 되는 조건**을 더하면 정사각형이 됩니다.

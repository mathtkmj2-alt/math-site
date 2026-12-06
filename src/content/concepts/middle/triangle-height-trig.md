---
title: 삼각비를 이용한 삼각형의 높이
level: middle
grade: 중3
category: 삼각비
summary: 삼각형에서 한 변의 길이 a와 그 양 끝 각을 알면, 높이 h를 이용해 밑변을 두 부분으로 나타내어 h = a/(tan x + tan y) 또는 h = a/(tan x − tan y)로 높이를 구합니다.
formula: '\begin{aligned}&h = \frac{a}{\tan x + \tan y} \ (\text{두 각이 예각}) \\ &h = \frac{a}{\tan x - \tan y} \ (\text{한 각이 둔각})\end{aligned}'
formulas:
  - name: 양 끝 각이 모두 예각일 때의 높이
    tex: 'h = \frac{a}{\tan x + \tan y}'
    note: '$a = \overline{BH} + \overline{CH} = h\tan x + h\tan y$'
  - name: 양 끝 각 중 하나가 둔각일 때의 높이
    tex: 'h = \frac{a}{\tan x - \tan y}'
    note: '$\angle C$가 둔각일 때 $a = \overline{BH} - \overline{CH} = h\tan x - h\tan y$'
points:
  - '$\triangle ABC$에서 $a = \overline{BC}$, $H$: 꼭짓점 $A$에서 직선 $BC$에 내린 수선의 발, $h = \overline{AH}$'
  - '$x = \angle BAH$, $y = \angle CAH$ (꼭짓점 $A$에서 높이와 두 변이 이루는 각)'
  - '예각일 때 $x = 90^\circ - \angle B$, $y = 90^\circ - \angle C$, $\angle C$가 둔각일 때 $y = \angle C - 90^\circ$'
order: 608
figure: |
  size 360 200
  point A 2 4 n
  point B 0 0 sw
  point C 6 0 se
  point H 2 0 s
  poly A-B-C
  dash A-H
  right A H C
  angle H A B 1 "x"
  angle H A C 2 "y"
  text 2.35 1.5 "h"
  text 4 -0.6 "a"
  point A2 12 4 n "A"
  point B2 8 0 sw "B"
  point C2 10.5 0 s "C"
  point H2 12 0 se "H"
  poly A2-B2-C2
  dash A2-H2 C2-H2
  right A2 H2 B2
  angle H2 A2 B2 1
  angle H2 A2 C2 2
  text 11.0 2.3 "x"
  text 11.72 2.45 "y"
  text 12.35 1.5 "h"
  text 9.25 -0.6 "a"
prerequisites: [middle/right-triangle-sides-trig]
---

## 개념

$\triangle ABC$에서 한 변 $a = \overline{BC}$와 그 양 끝 각을 알 때, 꼭짓점 $A$에서 직선 $BC$에 수선을 그어 높이 $h$를 구합니다. 수선이 만든 두 직각삼각형에서 높이 $h$는 밑변이 되므로 $\tan$를 쓰면 나머지 조각을 $h$로 나타낼 수 있습니다.

## 유도 과정

**① 양 끝 각이 모두 예각일 때** (왼쪽 그림). 수선의 발 $H$는 $\overline{BC}$ 위에 있습니다.

- $\triangle ABH$에서 $\angle BAH = x$를 기준으로 높이가 $\overline{BH}$, 밑변이 $h$이므로 $\overline{BH} = h\tan x$
- $\triangle ACH$에서 같은 방법으로 $\overline{CH} = h\tan y$

$$
\begin{aligned}
a &= \overline{BH} + \overline{CH} = h(\tan x + \tan y) \\
h &= \frac{a}{\tan x + \tan y}
\end{aligned}
$$

**② 한 각($\angle C$)이 둔각일 때** (오른쪽 그림). 수선의 발 $H$는 $\overline{BC}$의 연장선 위에 있습니다. $\overline{BH} = h\tan x$, $\overline{CH} = h\tan y$는 같고, 이번에는 $a = \overline{BH} - \overline{CH}$이므로

$$
\begin{aligned}
a &= h(\tan x - \tan y) \\
h &= \frac{a}{\tan x - \tan y}
\end{aligned}
$$

---
title: 삼각비를 이용한 삼각형의 넓이
level: middle
grade: 중3
category: 삼각비
summary: 두 변의 길이 a, c와 그 끼인각 ∠B의 크기를 알면 높이를 삼각비로 나타내어 삼각형의 넓이를 구합니다. ∠B가 예각이면 ½ac sin B, 둔각이면 ½ac sin(180°−B)입니다.
formula: '\begin{aligned}&S = \frac{1}{2}ac\sin B \ (\angle B \le 90^\circ) \\ &S = \frac{1}{2}ac\sin(180^\circ - B) \ (\angle B > 90^\circ)\end{aligned}'
formulas:
  - name: 삼각형의 넓이 (끼인각이 예각)
    tex: 'S = \frac{1}{2}ac\sin B'
    note: '$\angle B = 90^\circ$일 때도 $\sin 90^\circ = 1$이므로 $S = \frac{1}{2}ac$로 성립'
  - name: 삼각형의 넓이 (끼인각이 둔각)
    tex: 'S = \frac{1}{2}ac\sin(180^\circ - B)'
points:
  - '$\triangle ABC$에서 $a = \overline{BC}$, $c = \overline{AB}$, $\angle B$: 두 변의 끼인각'
  - '높이 $h = \overline{AH}$를 삼각비로 나타냄: 예각이면 $h = c\sin B$, 둔각이면 $h = c\sin(180^\circ - B)$'
order: 609
figure: |
  size 360 170
  point A 2.5 4 n
  point B 0 0 sw
  point C 7 0 se
  point H 2.5 0 s
  poly A-B-C
  dash A-H
  right A H C
  angle C B A 1
  label A-B "c"
  text 4.75 -0.6 "a"
  text 2.85 1.6 "h"
  point A2 9 3.5 n "A"
  point H2 9 0 s "H"
  point B2 11 0 s "B"
  point C2 17 0 se "C"
  poly A2-B2-C2
  dash A2-H2 H2-B2
  right A2 H2 B2
  angle C2 B2 A2 1
  text 10.55 2.2 "c"
  text 14 -0.6 "a"
  text 8.65 1.6 "h"
prerequisites: [middle/trig-ratios, middle/special-angle-trig]
---

## 개념

삼각형의 넓이는 $\dfrac{1}{2} \times (\text{밑변}) \times (\text{높이})$입니다. 두 변 $a = \overline{BC}$, $c = \overline{AB}$와 그 끼인각 $\angle B$를 알면, 높이를 $c$와 $\angle B$의 삼각비로 나타내어 넓이를 구할 수 있습니다.

## 유도 과정

**① $\angle B$가 예각일 때** (왼쪽 그림). 꼭짓점 $A$에서 $\overline{BC}$에 내린 수선의 발을 $H$, $h = \overline{AH}$라 합니다. 직각삼각형 $ABH$에서 $\sin B = \dfrac{h}{c}$이므로 $h = c\sin B$이고

$$
S = \frac{1}{2}ah = \frac{1}{2}ac\sin B
$$

**② $\angle B$가 둔각일 때** (오른쪽 그림). 수선의 발 $H$는 $\overline{CB}$의 연장선 위에 있습니다. 직각삼각형 $AHB$에서 $\angle ABH = 180^\circ - B$이므로 $h = c\sin(180^\circ - B)$이고

$$
S = \frac{1}{2}ah = \frac{1}{2}ac\sin(180^\circ - B)
$$

> 참고: 고등학교에서는 둔각의 삼각비도 정의하여 두 경우를 $S = \dfrac{1}{2}ac\sin B$ 하나로 씁니다. [삼각형의 넓이](../../high/triangle-area-sine/)

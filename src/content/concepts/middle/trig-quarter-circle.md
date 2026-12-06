---
title: 사분원을 이용한 예각의 삼각비
level: middle
grade: 중3
category: 삼각비
summary: 반지름의 길이가 1인 사분원에서 예각 x의 삼각비는 선분 하나의 길이로 나타납니다. sin x는 AB, cos x는 OB, tan x는 CD의 길이입니다.
formula: '\sin x = \overline{AB},\ \cos x = \overline{OB},\ \tan x = \overline{CD}'
formulas:
  - name: 사인
    tex: '\sin x = \frac{\overline{AB}}{\overline{OA}} = \frac{\overline{AB}}{1} = \overline{AB}'
  - name: 코사인
    tex: '\cos x = \frac{\overline{OB}}{\overline{OA}} = \frac{\overline{OB}}{1} = \overline{OB}'
  - name: 탄젠트
    tex: '\tan x = \frac{\overline{CD}}{\overline{OD}} = \frac{\overline{CD}}{1} = \overline{CD}'
    note: '$\overline{CD}$는 점 $D(1, 0)$에서 $x$축에 수직인 직선(사분원의 접선) 위의 선분'
  - name: 45°를 기준으로 한 대소 관계
    tex: '\begin{aligned}&0^\circ \le x < 45^\circ \Rightarrow \sin x < \cos x \\ &x = 45^\circ \Rightarrow \sin x = \cos x < \tan x \\ &45^\circ < x < 90^\circ \Rightarrow \cos x < \sin x < \tan x\end{aligned}'
points:
  - '원점 $O$를 중심으로 하고 반지름의 길이가 1인 사분원, $\angle AOB = x$ (예각)'
  - '$A$: 사분원 위의 점, $B$: $A$에서 $x$축에 내린 수선의 발, $D(1, 0)$, $C$: 직선 $OA$와 $D$를 지나 $x$축에 수직인 직선의 교점'
  - '분모가 되는 변의 길이가 1인 직각삼각형을 찾음: $\sin$, $\cos$은 빗변 $\overline{OA} = 1$인 $\triangle AOB$, $\tan$은 밑변 $\overline{OD} = 1$인 $\triangle COD$'
order: 602
figure: |
  size 260 230
  axes -0.12 1.3 -0.12 1.15
  point O 0 0 -
  point A 0.7660 0.6428 n
  point B 0.7660 0 s
  point D 1 0 se
  point C 1 0.8391 e
  point q0 1.0000 0.0000 -
  point q1 0.9962 0.0872 -
  point q2 0.9848 0.1736 -
  point q3 0.9659 0.2588 -
  point q4 0.9397 0.3420 -
  point q5 0.9063 0.4226 -
  point q6 0.8660 0.5000 -
  point q7 0.8192 0.5736 -
  point q8 0.7660 0.6428 -
  point q9 0.7071 0.7071 -
  point q10 0.6428 0.7660 -
  point q11 0.5736 0.8192 -
  point q12 0.5000 0.8660 -
  point q13 0.4226 0.9063 -
  point q14 0.3420 0.9397 -
  point q15 0.2588 0.9659 -
  point q16 0.1736 0.9848 -
  point q17 0.0872 0.9962 -
  point q18 0.0000 1.0000 -
  seg q0-q1 q1-q2 q2-q3 q3-q4 q4-q5 q5-q6 q6-q7 q7-q8 q8-q9 q9-q10 q10-q11 q11-q12 q12-q13 q13-q14 q14-q15 q15-q16 q16-q17 q17-q18
  seg O-C A-B
  seg C-D
  right O B A
  right O D C
  angle B O A 1 "x"
  text 0.86 0.3 "sin x"
  text 0.42 -0.1 "cos x"
  text 1.17 0.42 "tan x"
  text 0.3 0.4 "1"
prerequisites: [middle/trig-ratios, middle/coordinate-plane]
---

## 개념

좌표평면에서 원점 $O$를 중심으로 하고 반지름의 길이가 1인 사분원을 그립니다. 사분원 위의 점 $A$에 대하여 $\angle AOB = x$일 때, 빗변이나 밑변의 길이가 1인 직각삼각형을 이용하면 예각 $x$의 삼각비를 **선분 하나의 길이**로 읽을 수 있습니다.

## 왜 그럴까?

```figure
caption △AOB(파랑)와 △COD(주황)
size 260 230
axes -0.12 1.3 -0.12 1.15
point O 0 0 -
point A 0.7660 0.6428 n
point B 0.7660 0 s
point D 1 0 se
point C 1 0.8391 e
point q0 1.0000 0.0000 -
point q1 0.9962 0.0872 -
point q2 0.9848 0.1736 -
point q3 0.9659 0.2588 -
point q4 0.9397 0.3420 -
point q5 0.9063 0.4226 -
point q6 0.8660 0.5000 -
point q7 0.8192 0.5736 -
point q8 0.7660 0.6428 -
point q9 0.7071 0.7071 -
point q10 0.6428 0.7660 -
point q11 0.5736 0.8192 -
point q12 0.5000 0.8660 -
point q13 0.4226 0.9063 -
point q14 0.3420 0.9397 -
point q15 0.2588 0.9659 -
point q16 0.1736 0.9848 -
point q17 0.0872 0.9962 -
point q18 0.0000 1.0000 -
seg q0-q1 q1-q2 q2-q3 q3-q4 q4-q5 q5-q6 q6-q7 q7-q8 q8-q9 q9-q10 q10-q11 q11-q12 q12-q13 q13-q14 q14-q15 q15-q16 q16-q17 q17-q18
seg O-C A-B
seg C-D
right O B A
right O D C
angle B O A 1 "x"
fill O-B-A 1
fill O-D-C 2
```

**1단계.** 직각삼각형 $AOB$에서 빗변 $\overline{OA}$는 반지름이므로 1입니다. 따라서

$$
\sin x = \frac{\overline{AB}}{1} = \overline{AB}, \quad \cos x = \frac{\overline{OB}}{1} = \overline{OB}
$$

**2단계.** $\tan x$는 밑변이 1이어야 선분 하나로 나타납니다. 직각삼각형 $COD$에서 밑변 $\overline{OD}$는 반지름이므로 1이고, $\angle COD = x$이므로

$$
\tan x = \frac{\overline{CD}}{1} = \overline{CD}
$$

**3단계.** 세 선분의 길이를 비교하면 대소 관계를 알 수 있습니다. $x < 45^\circ$이면 $\overline{AB} < \overline{OB}$, $x = 45^\circ$이면 $\overline{AB} = \overline{OB}$입니다. $x > 45^\circ$이면 $\overline{OB} < \overline{AB}$입니다. 또 $\triangle COD$는 $\triangle AOB$를 크게 한 닮은 삼각형이므로 $\overline{CD} > \overline{AB}$, 즉 $\tan x > \sin x$입니다.

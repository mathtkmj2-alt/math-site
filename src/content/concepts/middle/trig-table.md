---
title: 삼각비의 표
level: middle
grade: 중3
category: 삼각비
summary: 삼각비의 표는 0°부터 90°까지 1° 간격의 각에 대한 sin, cos, tan의 값을 반올림하여 소수점 아래 넷째 자리까지 나타낸 표입니다. 각이 커지면 sin과 tan의 값은 커지고 cos의 값은 작아집니다.
formula: '\begin{aligned}&\sin x: 0 \nearrow 1,\ \cos x: 1 \searrow 0 \\ &\tan x: 0 \nearrow (\text{한없이 증가})\end{aligned}'
formulas:
  - name: 예 (삼각비의 표의 일부)
    tex: '\begin{array}{c|ccc} \text{각도} & \sin & \cos & \tan \\ \hline 50^\circ & 0.7660 & 0.6428 & 1.1918 \\ 51^\circ & 0.7771 & 0.6293 & 1.2349 \\ 52^\circ & 0.7880 & 0.6157 & 1.2799 \end{array}'
  - name: 예 (표 읽는 방법)
    tex: '\cos 51^\circ = 0.6293'
    note: '$51^\circ$의 가로줄과 $\cos$의 세로줄이 만나는 칸의 수'
  - name: 삼각비의 값의 변화
    tex: '\begin{aligned}&\sin x: 0 \to 1 \ (\text{증가}) \\ &\cos x: 1 \to 0 \ (\text{감소}) \\ &\tan x: 0 \to \text{한없이 증가}\end{aligned}'
    note: '$x$의 크기가 $0^\circ$에서 $90^\circ$로 증가할 때'
points:
  - '**삼각비의 표**: $0^\circ$에서 $90^\circ$까지의 각을 $1^\circ$ 간격으로 나누어 삼각비의 값을 반올림하여 **소수점 아래 넷째 자리**까지 나타낸 표'
  - '표의 값은 대부분 어림한 값이지만 등호 $=$를 써서 나타냄'
  - '거꾸로 삼각비의 값이 주어지면 표에서 그 값을 찾아 각의 크기를 읽음'
order: 604
figure: |
  caption ∠A₁OB₁ = 30°, ∠A₂OB₂ = 60°: 각이 커지면 높이(sin)는 길어지고 밑변(cos)은 짧아짐
  size 260 230
  axes -0.12 1.25 -0.12 1.15
  point O 0 0 -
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
  point A1 0.8660 0.5000 ne
  point B1 0.8660 0 s
  point A2 0.5000 0.8660 ne
  point B2 0.5000 0 s
  seg O-A1 O-A2
  thick A1-B1 A2-B2
  right O B1 A1
  right O B2 A2
prerequisites: [middle/trig-quarter-circle, middle/trig-zero-ninety]
---

## 개념

$30^\circ$, $45^\circ$, $60^\circ$가 아닌 각의 삼각비는 정확한 값을 구하기 어려우므로 **삼각비의 표**에서 어림한 값을 읽어 씁니다. 각도의 가로줄과 $\sin$, $\cos$, $\tan$의 세로줄이 만나는 칸의 수를 읽습니다.

## 왜 그럴까? (삼각비의 값의 변화)

반지름이 1인 사분원에서 $\sin x = \overline{AB}$, $\cos x = \overline{OB}$, $\tan x = \overline{CD}$입니다([사분원을 이용한 예각의 삼각비](../trig-quarter-circle/)).

**1단계.** 위 그림처럼 $x$가 $30^\circ$에서 $60^\circ$로 커지면 점 $A$가 사분원을 따라 위로 올라가므로 높이 $\overline{AB}$는 길어지고 밑변 $\overline{OB}$는 짧아집니다. 따라서 $\sin x$는 0에서 1까지 증가하고, $\cos x$는 1에서 0까지 감소합니다.

**2단계.** 직선 $OA$가 점점 가팔라지므로 점 $C$가 위로 올라가 $\overline{CD}$는 한없이 길어집니다. 따라서 $\tan x$는 0에서 한없이 증가합니다.

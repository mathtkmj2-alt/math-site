---
title: 0°, 90°의 삼각비의 값
level: middle
grade: 중3
category: 삼각비
summary: 반지름이 1인 사분원에서 각을 0°와 90°에 가깝게 할 때 선분의 길이가 가까워지는 값으로 0°, 90°의 삼각비를 정합니다. sin 0°=0, cos 0°=1, tan 0°=0, sin 90°=1, cos 90°=0이고 tan 90°는 정할 수 없습니다.
formula: '\begin{aligned}&\sin 0^\circ = 0,\ \cos 0^\circ = 1,\ \tan 0^\circ = 0 \\ &\sin 90^\circ = 1,\ \cos 90^\circ = 0\end{aligned}'
formulas:
  - name: 0°의 삼각비의 값
    tex: '\sin 0^\circ = 0,\ \cos 0^\circ = 1,\ \tan 0^\circ = 0'
  - name: 90°의 삼각비의 값
    tex: '\sin 90^\circ = 1,\ \cos 90^\circ = 0'
    note: '$\tan 90^\circ$의 값은 정할 수 없음'
  - name: 삼각비의 값의 범위
    tex: '\begin{aligned}&0 \le \sin x \le 1,\ 0 \le \cos x \le 1 \\ &\tan x \ge 0\end{aligned}'
    note: '$\sin$, $\cos$은 $0^\circ \le x \le 90^\circ$, $\tan$은 $0^\circ \le x < 90^\circ$일 때'
points:
  - '반지름이 1인 사분원에서 $\sin x = \overline{AB}$, $\cos x = \overline{OB}$, $\tan x = \overline{CD}$'
  - '$x \to 0^\circ$이면 $\overline{AB} \to 0$, $\overline{OB} \to 1$, $\overline{CD} \to 0$'
  - '$x \to 90^\circ$이면 $\overline{AB} \to 1$, $\overline{OB} \to 0$, $\overline{CD}$는 한없이 커짐'
order: 603
figure: |
  size 260 230
  axes -0.12 1.3 -0.12 1.15
  point O 0 0 -
  point A 0.8660 0.5000 n
  point B 0.8660 0 s
  point D 1 0 se
  point C 1 0.5774 e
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
  text 0.72 0.2 "sin x"
  text 0.43 -0.1 "cos x"
  text 1.17 0.29 "tan x"
prerequisites: [middle/trig-quarter-circle]
---

## 개념

삼각비는 직각삼각형의 예각으로 정했으므로 $0^\circ$와 $90^\circ$에서는 직각삼각형이 생기지 않습니다. 그래서 [사분원을 이용한 예각의 삼각비](../trig-quarter-circle/)에서 각 $x$를 $0^\circ$, $90^\circ$에 가깝게 할 때 선분의 길이가 가까워지는 값으로 정합니다.

## 왜 그럴까?

```figure
caption x가 0°에 가까울 때
size 300 220
axes -0.12 1.3 -0.12 1.15
point O 0 0 -
point A 0.9848 0.1736 nw
point B 0.9848 0 sw
point D 1 0 se
point C 1 0.1763 ne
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
```

**1단계. $x$가 $0^\circ$에 가까워지면** 점 $A$는 점 $D$에 가까워집니다. $\overline{AB}$는 0에, $\overline{OB}$는 1에, $\overline{CD}$는 0에 가까워지므로

$$
\sin 0^\circ = 0, \quad \cos 0^\circ = 1, \quad \tan 0^\circ = 0
$$

```figure
caption x가 90°에 가까울 때 (C는 위로 한없이 멀어짐)
size 240 220
axes -0.12 1.3 -0.12 1.15
point O 0 0 -
point A 0.1736 0.9848 ne
point B 0.1736 0 s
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
seg O-A A-B
right O B A
angle B O A 1 "x"
```

**2단계. $x$가 $90^\circ$에 가까워지면** 점 $A$는 $y$축 위의 점 $(0, 1)$에 가까워집니다. $\overline{AB}$는 1에, $\overline{OB}$는 0에 가까워지므로

$$
\sin 90^\circ = 1, \quad \cos 90^\circ = 0
$$

**3단계.** 이때 직선 $OA$는 $y$축에 가까워져 $x$축에 수직인 직선과 만나는 점 $C$가 한없이 위로 올라갑니다. $\overline{CD}$가 한없이 커지므로 $\tan 90^\circ$의 값은 정할 수 없습니다.

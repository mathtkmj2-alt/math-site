---
title: 유리함수 y=(ax+b)/(cx+d)의 그래프
level: high
grade: 공통수학2
category: 함수와 그래프
summary: 유리함수 y = (ax+b)/(cx+d)(ad−bc ≠ 0, c ≠ 0)는 분자를 분모로 나누어 y = k/(x−p) + q 꼴로 변형하여 그립니다. 점근선은 x = −d/c, y = a/c이고 역함수는 y = (−dx+b)/(cx−a)입니다.
formula: '\begin{aligned}&y = \frac{ax + b}{cx + d} = \frac{\frac{bc - ad}{c}}{cx + d} + \frac{a}{c} \\ &\text{점근선: } x = -\frac{d}{c},\ y = \frac{a}{c}\end{aligned}'
formulas:
  - name: 표준형으로 변형
    tex: 'y = \frac{ax + b}{cx + d} = \frac{\frac{bc - ad}{c}}{cx + d} + \frac{a}{c}'
    note: '$ad - bc \neq 0$, $c \neq 0$'
  - name: 점근선
    tex: 'x = -\frac{d}{c},\quad y = \frac{a}{c}'
  - name: 대칭의 중심
    tex: '\left(-\frac{d}{c},\ \frac{a}{c}\right)'
  - name: 역함수
    tex: 'f(x) = \frac{ax + b}{cx + d} \Rightarrow f^{-1}(x) = \frac{-dx + b}{cx - a}'
    note: '$a$와 $d$의 부호와 위치가 바뀜'
figure: |
  size 260 230
  axes -1.2 4.8 -1.5 5
  point q1 1.8 -1.333 -
  point q2 1.917 -0.4 -
  point q3 2.033 0.125 -
  point q4 2.15 0.462 -
  point q5 2.267 0.696 -
  point q6 2.383 0.868 -
  point q7 2.5 1 -
  point q8 2.617 1.104 -
  point q9 2.733 1.189 -
  point q10 2.85 1.259 -
  point q11 2.967 1.318 -
  point q12 3.083 1.368 -
  point q13 3.2 1.412 -
  point q14 3.317 1.45 -
  point q15 3.433 1.483 -
  point q16 3.55 1.512 -
  point q17 3.667 1.538 -
  point q18 3.783 1.562 -
  point q19 3.9 1.583 -
  point q20 4.017 1.603 -
  point q21 4.133 1.62 -
  point q22 4.25 1.636 -
  point q23 4.367 1.651 -
  point q24 4.483 1.665 -
  point q25 4.6 1.677 -
  seg q1-q2 q2-q3 q3-q4 q4-q5 q5-q6 q6-q7 q7-q8 q8-q9
  seg q9-q10 q10-q11 q11-q12 q12-q13 q13-q14 q14-q15 q15-q16 q16-q17
  seg q17-q18 q18-q19 q19-q20 q20-q21 q21-q22 q22-q23 q23-q24 q24-q25
  point q26 -1 2.4 -
  point q27 -0.908 2.415 -
  point q28 -0.817 2.432 -
  point q29 -0.725 2.449 -
  point q30 -0.633 2.469 -
  point q31 -0.542 2.49 -
  point q32 -0.45 2.513 -
  point q33 -0.358 2.538 -
  point q34 -0.267 2.566 -
  point q35 -0.175 2.597 -
  point q36 -0.083 2.632 -
  point q37 0.008 2.67 -
  point q38 0.1 2.714 -
  point q39 0.192 2.764 -
  point q40 0.283 2.822 -
  point q41 0.375 2.889 -
  point q42 0.467 2.968 -
  point q43 0.558 3.062 -
  point q44 0.65 3.176 -
  point q45 0.742 3.319 -
  point q46 0.833 3.5 -
  point q47 0.925 3.739 -
  point q48 1.017 4.069 -
  point q49 1.108 4.553 -
  point q50 1.2 5.333 -
  seg q26-q27 q27-q28 q28-q29 q29-q30 q30-q31 q31-q32 q32-q33 q33-q34
  seg q34-q35 q35-q36 q36-q37 q37-q38 q38-q39 q39-q40 q40-q41 q41-q42
  seg q42-q43 q43-q44 q44-q45 q45-q46 q46-q47 q47-q48 q48-q49 q49-q50
  point q51 1.5 -1.4 -
  point q52 1.5 4.9 -
  dash q51-q52
  point q53 -1.1 2 -
  point q54 4.7 2 -
  dash q53-q54
  point q55 1.5 2 - dot
  text 2.65 4.6 "x = −d/c"
  text 4.1 2.35 "y = a/c"
  caption 점근선 x = −d/c, y = a/c
points:
  - '분자를 분모로 나누어 $\frac{(\text{나머지})}{(\text{분모})} + (\text{몫})$, 즉 $y = \frac{k}{x - p} + q$ 꼴로 변형하여 그림'
  - '$ad - bc = 0$, $c \neq 0$이면 $y = \frac{a}{c}$ ($x \neq -\frac{d}{c}$)로 상수함수'
  - '$c = 0$, $d \neq 0$이면 $y = \frac{a}{d}x + \frac{b}{d}$로 일차함수'
  - '정의역 $\{x \mid x \neq -\frac{d}{c}\}$에서 공역 $\{y \mid y \neq \frac{a}{c}\}$로의 일대일대응이므로 역함수가 존재'
  - '**역함수 구하기**: $y = \frac{ax + b}{cx + d}$를 $x$에 대하여 푼 뒤 $x$와 $y$를 서로 바꿈'
order: 2434
prerequisites: [high/rational-function-translation, high/inverse-functions]
---

## 유도 과정

**표준형으로 변형.** 분자를 분모의 상수배와 나머지로 쪼갭니다.

$$
\begin{aligned}
y &= \frac{\frac{a}{c}(cx + d) + b - \frac{ad}{c}}{cx + d} \\
&= \frac{\frac{bc - ad}{c}}{cx + d} + \frac{a}{c}
\end{aligned}
$$

$cx + d = c\left(x + \dfrac{d}{c}\right)$이므로 이 그래프는 $y = \dfrac{k}{x}$ 꼴의 그래프를 평행이동한 것이고, 점근선은 $x = -\dfrac{d}{c}$, $y = \dfrac{a}{c}$입니다. $ad - bc = 0$이면 첫째 항이 0이 되어 상수함수가 됩니다.

**역함수.** $y = \dfrac{ax + b}{cx + d}$의 양변에 $cx + d$를 곱하면

$$
\begin{aligned}
cxy + dy &= ax + b \\
(cy - a)x &= -dy + b \\
x &= \frac{-dy + b}{cy - a}
\end{aligned}
$$

$x$와 $y$를 서로 바꾸면 $y = \dfrac{-dx + b}{cx - a}$입니다.

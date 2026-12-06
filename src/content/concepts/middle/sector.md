---
title: 부채꼴의 호의 길이와 넓이
level: middle
grade: 중1
category: 평면도형의 성질
summary: 반지름의 길이가 r, 중심각의 크기가 x°인 부채꼴은 원 전체의 x/360이므로 호의 길이는 2πr×x/360, 넓이는 πr²×x/360입니다.
formula: '\begin{aligned}&l = 2\pi r \times \dfrac{x}{360} \\ &S = \pi r^2 \times \dfrac{x}{360}\end{aligned}'
formulas:
  - name: 부채꼴의 호의 길이
    tex: 'l = 2\pi r \times \dfrac{x}{360}'
  - name: 부채꼴의 넓이
    tex: 'S = \pi r^2 \times \dfrac{x}{360}'
points:
  - '$r$: 반지름의 길이, $x^\circ$: 중심각의 크기, $l$: 호의 길이, $S$: 넓이'
  - '부채꼴의 반지름의 길이와 중심각의 크기를 알면 호의 길이와 넓이를 구할 수 있음'
  - '중심각을 모르고 호의 길이 $l$을 알 때는 $S = \frac{1}{2}rl$로 넓이를 구함'
order: 236
figure: |
  caption 반지름 r, 중심각 x°인 부채꼴: 원 전체의 x/360
  point O 0 0 s dot
  point A 2.819 1.026 e
  point B -1.5 2.598 nw
  point q1 2.691 1.327 -
  point q2 2.53 1.612 -
  point q3 2.34 1.878 -
  point q4 2.121 2.121 -
  point q5 1.878 2.34 -
  point q6 1.612 2.53 -
  point q7 1.327 2.691 -
  point q8 1.026 2.819 -
  point q9 0.713 2.914 -
  point q10 0.392 2.974 -
  point q11 0.065 2.999 -
  point q12 -0.261 2.989 -
  point q13 -0.585 2.942 -
  point q14 -0.902 2.861 -
  point q15 -1.208 2.746 -
  seg A-q1 q1-q2 q2-q3 q3-q4 q4-q5 q5-q6 q6-q7 q7-q8 q8-q9 q9-q10 q10-q11 q11-q12
  seg q12-q13 q13-q14 q14-q15 q15-B
  fill O-A-q1-q2-q3-q4-q5-q6-q7-q8-q9-q10-q11-q12-q13-q14-q15-B 1
  point q16 -1.721 2.457 -
  point q17 -1.928 2.298 -
  point q18 -2.121 2.121 -
  point q19 -2.298 1.928 -
  point q20 -2.457 1.721 -
  point q21 -2.598 1.5 -
  point q22 -2.719 1.268 -
  point q23 -2.819 1.026 -
  point q24 -2.898 0.776 -
  point q25 -2.954 0.521 -
  point q26 -2.989 0.261 -
  point q27 -3 0 -
  point q28 -2.989 -0.261 -
  point q29 -2.954 -0.521 -
  point q30 -2.898 -0.776 -
  point q31 -2.819 -1.026 -
  point q32 -2.719 -1.268 -
  point q33 -2.598 -1.5 -
  point q34 -2.457 -1.721 -
  point q35 -2.298 -1.928 -
  point q36 -2.121 -2.121 -
  point q37 -1.928 -2.298 -
  point q38 -1.721 -2.457 -
  point q39 -1.5 -2.598 -
  point q40 -1.268 -2.719 -
  point q41 -1.026 -2.819 -
  point q42 -0.776 -2.898 -
  point q43 -0.521 -2.954 -
  point q44 -0.261 -2.989 -
  point q45 0 -3 -
  point q46 0.261 -2.989 -
  point q47 0.521 -2.954 -
  point q48 0.776 -2.898 -
  point q49 1.026 -2.819 -
  point q50 1.268 -2.719 -
  point q51 1.5 -2.598 -
  point q52 1.721 -2.457 -
  point q53 1.928 -2.298 -
  point q54 2.121 -2.121 -
  point q55 2.298 -1.928 -
  point q56 2.457 -1.721 -
  point q57 2.598 -1.5 -
  point q58 2.719 -1.268 -
  point q59 2.819 -1.026 -
  point q60 2.898 -0.776 -
  point q61 2.954 -0.521 -
  point q62 2.989 -0.261 -
  point q63 3 0 -
  point q64 2.989 0.261 -
  point q65 2.954 0.521 -
  point q66 2.898 0.776 -
  seg B-q16 q17-q18 q19-q20 q21-q22 q23-q24 q25-q26 q27-q28 q29-q30 q31-q32 q33-q34 q35-q36 q37-q38
  seg q39-q40 q41-q42 q43-q44 q45-q46 q47-q48 q49-q50 q51-q52 q53-q54 q55-q56 q57-q58 q59-q60 q61-q62
  seg q63-q64 q65-q66
  seg O-A O-B
  label O-A "r"
  angle A O B 1 "x°"
  text 1.18 3.242 "l"
  text 0.65 1.785 "S"
prerequisites: [middle/central-angle-arc-area, middle/circle-circumference-area]
---

## 개념

원 전체는 중심각이 $360^\circ$인 부채꼴로 볼 수 있습니다. 둘레가 $2\pi r$, 넓이가 $\pi r^2$이므로, 중심각이 $x^\circ$인 부채꼴의 호의 길이와 넓이는 원 전체의 $\dfrac{x}{360}$입니다.

## 유도 과정

부채꼴의 호의 길이와 넓이는 각각 중심각의 크기에 정비례하므로, 원 전체(중심각 $360^\circ$)와 비례식을 세웁니다.

**호의 길이.**

$$
\begin{aligned}
l : 2\pi r &= x : 360 \\
360\,l &= 2\pi r x \\
l &= 2\pi r \times \frac{x}{360}
\end{aligned}
$$

**넓이.**

$$
\begin{aligned}
S : \pi r^2 &= x : 360 \\
360\,S &= \pi r^2 x \\
S &= \pi r^2 \times \frac{x}{360}
\end{aligned}
$$

---
title: 원주율과 원의 둘레, 넓이
level: middle
grade: 중1
category: 평면도형의 성질
summary: 원의 지름의 길이에 대한 둘레의 길이의 비를 원주율이라 하고 기호 π로 나타냅니다. 반지름의 길이가 r인 원의 둘레의 길이는 2πr, 넓이는 πr²입니다.
formula: 'l = 2\pi r,\qquad S = \pi r^2'
formulas:
  - name: 원주율
    tex: '\pi = \dfrac{(\text{원의 둘레의 길이})}{(\text{원의 지름의 길이})}'
  - name: 원의 둘레의 길이
    tex: 'l = 2\pi r'
  - name: 원의 넓이
    tex: 'S = \pi r^2'
points:
  - '$r$: 반지름의 길이, $l$: 원의 둘레의 길이, $S$: 원의 넓이'
  - '**원주율**은 원의 크기에 관계없이 항상 일정하고, 기호 $\pi$로 나타내며 **파이**라고 읽음'
  - '$\pi = 3.141592\cdots$로 한없이 계속되는 소수. 중학교부터는 3.14 대신 기호 $\pi$를 그대로 씀'
order: 235
figure: |
  caption 반지름 r인 원: 둘레 l = 2πr, 넓이 S = πr²
  point O 0 0 s dot
  point A 2.5 0 -
  point q1 2.5 0 -
  point q2 2.486 0.261 -
  point q3 2.445 0.52 -
  point q4 2.378 0.773 -
  point q5 2.284 1.017 -
  point q6 2.165 1.25 -
  point q7 2.023 1.469 -
  point q8 1.858 1.673 -
  point q9 1.673 1.858 -
  point q10 1.469 2.023 -
  point q11 1.25 2.165 -
  point q12 1.017 2.284 -
  point q13 0.773 2.378 -
  point q14 0.52 2.445 -
  point q15 0.261 2.486 -
  point q16 0 2.5 -
  point q17 -0.261 2.486 -
  point q18 -0.52 2.445 -
  point q19 -0.773 2.378 -
  point q20 -1.017 2.284 -
  point q21 -1.25 2.165 -
  point q22 -1.469 2.023 -
  point q23 -1.673 1.858 -
  point q24 -1.858 1.673 -
  point q25 -2.023 1.469 -
  point q26 -2.165 1.25 -
  point q27 -2.284 1.017 -
  point q28 -2.378 0.773 -
  point q29 -2.445 0.52 -
  point q30 -2.486 0.261 -
  point q31 -2.5 0 -
  point q32 -2.486 -0.261 -
  point q33 -2.445 -0.52 -
  point q34 -2.378 -0.773 -
  point q35 -2.284 -1.017 -
  point q36 -2.165 -1.25 -
  point q37 -2.023 -1.469 -
  point q38 -1.858 -1.673 -
  point q39 -1.673 -1.858 -
  point q40 -1.469 -2.023 -
  point q41 -1.25 -2.165 -
  point q42 -1.017 -2.284 -
  point q43 -0.773 -2.378 -
  point q44 -0.52 -2.445 -
  point q45 -0.261 -2.486 -
  point q46 0 -2.5 -
  point q47 0.261 -2.486 -
  point q48 0.52 -2.445 -
  point q49 0.773 -2.378 -
  point q50 1.017 -2.284 -
  point q51 1.25 -2.165 -
  point q52 1.469 -2.023 -
  point q53 1.673 -1.858 -
  point q54 1.858 -1.673 -
  point q55 2.023 -1.469 -
  point q56 2.165 -1.25 -
  point q57 2.284 -1.017 -
  point q58 2.378 -0.773 -
  point q59 2.445 -0.52 -
  point q60 2.486 -0.261 -
  point q61 2.5 0 -
  fill q1-q2-q3-q4-q5-q6-q7-q8-q9-q10-q11-q12-q13-q14-q15-q16-q17-q18-q19-q20-q21-q22-q23-q24-q25-q26-q27-q28-q29-q30-q31-q32-q33-q34-q35-q36-q37-q38-q39-q40-q41-q42-q43-q44-q45-q46-q47-q48-q49-q50-q51-q52-q53-q54-q55-q56-q57-q58-q59-q60-q61 1
  circle O 2.5
  seg O-A
  label O-A "r"
  text 0 1.1 "S"
  text 2.15 2.15 "l"
prerequisites: [elementary/circumference, elementary/circle-area]
---

## 개념

어떤 원이든 둘레의 길이를 지름의 길이로 나눈 값은 같습니다. 이 일정한 값이 **원주율** $\pi$입니다. 그 값은 $3.141592\cdots$처럼 끝없이 이어지므로 근삿값 3.14를 쓰는 대신 기호 $\pi$를 그대로 써서 둘레와 넓이를 나타냅니다.

## 유도 과정

**둘레의 길이.** 원주율의 뜻에서 (둘레의 길이) $= \pi \times$ (지름의 길이)이고, 지름의 길이는 $2r$이므로

$$
l = \pi \times 2r = 2\pi r
$$

**넓이.** 원을 중심을 지나는 선으로 아주 잘게 잘라 엇갈려 붙이면 직사각형에 가까워집니다.

```figure
size 300 140
caption 원을 잘게 잘라 엇갈려 붙이면 가로 πr, 세로 r인 직사각형에 가까워진다
point q1 0 0 -
point q2 1 0 -
point q3 2 0 -
point q4 3 0 -
point q5 4 0 -
point q6 5 0 -
point q7 6 0 -
point q8 7 0 -
point q9 8 0 -
point q10 0.5 2.6 -
point q11 1.5 2.6 -
point q12 2.5 2.6 -
point q13 3.5 2.6 -
point q14 4.5 2.6 -
point q15 5.5 2.6 -
point q16 6.5 2.6 -
point q17 7.5 2.6 -
point q18 8.5 2.6 -
fill q1-q2-q3-q4-q5-q6-q7-q8-q9-q18-q17-q16-q15-q14-q13-q12-q11-q10 1
seg q1-q10 q10-q2
seg q2-q11 q11-q3
seg q3-q12 q12-q4
seg q4-q13 q13-q5
seg q5-q14 q14-q6
seg q6-q15 q15-q7
seg q7-q16 q16-q8
seg q8-q17 q17-q9
seg q1-q9 q10-q18 q9-q18
label q1-q9 "πr (둘레의 반)"
label q1-q10 "r"
```

직사각형의 가로는 원의 둘레의 절반인 $\pi r$, 세로는 반지름 $r$이므로

$$
S = \frac{1}{2} \times 2\pi r \times r = \pi r^2
$$

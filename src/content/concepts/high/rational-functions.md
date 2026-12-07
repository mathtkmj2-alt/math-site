---
title: 유리함수와 y=k/x의 그래프
level: high
grade: 공통수학2
category: 함수와 그래프
summary: f(x)가 x에 대한 유리식인 함수가 유리함수입니다. 기본형 y = k/x(k ≠ 0)의 그래프는 k > 0이면 제1, 3사분면, k < 0이면 제2, 4사분면에 있고 점근선은 x축과 y축입니다.
formula: '\begin{aligned}&y = \frac{k}{x}\ (k \neq 0) \\ &\text{점근선: } x = 0,\ y = 0\end{aligned}'
formulas:
  - name: 유리함수의 기본형
    tex: 'y = \frac{k}{x}'
    note: '$k \neq 0$'
  - name: 정의역과 치역
    tex: '\{x \mid x \neq 0\},\quad \{y \mid y \neq 0\}'
    note: '$x \neq 0$인 실수, $y \neq 0$인 실수'
  - name: 점근선
    tex: 'x = 0,\quad y = 0'
    note: '$y$축과 $x$축'
figure: |
  size 250 230
  axes -3.4 3.4 -3.4 3.4
  point q1 0.3 3.333 -
  point q2 0.421 2.376 -
  point q3 0.542 1.846 -
  point q4 0.663 1.509 -
  point q5 0.783 1.277 -
  point q6 0.904 1.106 -
  point q7 1.025 0.976 -
  point q8 1.146 0.873 -
  point q9 1.267 0.789 -
  point q10 1.388 0.721 -
  point q11 1.508 0.663 -
  point q12 1.629 0.614 -
  point q13 1.75 0.571 -
  point q14 1.871 0.535 -
  point q15 1.992 0.502 -
  point q16 2.113 0.473 -
  point q17 2.233 0.448 -
  point q18 2.354 0.425 -
  point q19 2.475 0.404 -
  point q20 2.596 0.385 -
  point q21 2.717 0.368 -
  point q22 2.837 0.352 -
  point q23 2.958 0.338 -
  point q24 3.079 0.325 -
  point q25 3.2 0.312 -
  seg q1-q2 q2-q3 q3-q4 q4-q5 q5-q6 q6-q7 q7-q8 q8-q9
  seg q9-q10 q10-q11 q11-q12 q12-q13 q13-q14 q14-q15 q15-q16 q16-q17
  seg q17-q18 q18-q19 q19-q20 q20-q21 q21-q22 q22-q23 q23-q24 q24-q25
  point q26 -3.2 -0.312 -
  point q27 -3.079 -0.325 -
  point q28 -2.958 -0.338 -
  point q29 -2.838 -0.352 -
  point q30 -2.717 -0.368 -
  point q31 -2.596 -0.385 -
  point q32 -2.475 -0.404 -
  point q33 -2.354 -0.425 -
  point q34 -2.233 -0.448 -
  point q35 -2.112 -0.473 -
  point q36 -1.992 -0.502 -
  point q37 -1.871 -0.535 -
  point q38 -1.75 -0.571 -
  point q39 -1.629 -0.614 -
  point q40 -1.508 -0.663 -
  point q41 -1.387 -0.721 -
  point q42 -1.267 -0.789 -
  point q43 -1.146 -0.873 -
  point q44 -1.025 -0.976 -
  point q45 -0.904 -1.106 -
  point q46 -0.783 -1.277 -
  point q47 -0.663 -1.509 -
  point q48 -0.542 -1.846 -
  point q49 -0.421 -2.376 -
  point q50 -0.3 -3.333 -
  seg q26-q27 q27-q28 q28-q29 q29-q30 q30-q31 q31-q32 q32-q33 q33-q34
  seg q34-q35 q35-q36 q36-q37 q37-q38 q38-q39 q39-q40 q40-q41 q41-q42
  seg q42-q43 q43-q44 q44-q45 q45-q46 q46-q47 q47-q48 q48-q49 q49-q50
  point q51 0.6 -3.333 -
  point q52 0.971 -2.059 -
  point q53 1.343 -1.489 -
  point q54 1.714 -1.167 -
  point q55 2.086 -0.959 -
  point q56 2.457 -0.814 -
  point q57 2.829 -0.707 -
  point q58 3.2 -0.625 -
  dash q51-q52 q52-q53 q53-q54 q54-q55 q55-q56 q56-q57 q57-q58
  point q59 -3.2 0.625 -
  point q60 -2.829 0.707 -
  point q61 -2.457 0.814 -
  point q62 -2.086 0.959 -
  point q63 -1.714 1.167 -
  point q64 -1.343 1.489 -
  point q65 -0.971 2.059 -
  point q66 -0.6 3.333 -
  dash q59-q60 q60-q61 q61-q62 q62-q63 q63-q64 q64-q65 q65-q66
  text 1.6 1.9 "k > 0"
  text -1.6 2.6 "k < 0"
  caption y = k/x: 실선 k > 0, 점선 k < 0
points:
  - '**유리함수**: $y = f(x)$에서 $f(x)$가 $x$에 대한 유리식인 함수. $f(x)$가 다항식이면 **다항함수**, 분수식이면 **분수함수**'
  - '유리함수의 정의역이 주어지지 않으면 **분모가 0이 되지 않도록 하는 실수 전체의 집합**을 정의역으로 함'
  - '$k > 0$이면 그래프는 제1사분면과 제3사분면, $k < 0$이면 제2사분면과 제4사분면에 있음'
  - '그래프는 원점 및 두 직선 $y = x$, $y = -x$에 대하여 대칭'
  - '$|k|$의 값이 커질수록 그래프는 원점에서 멀어짐'
  - '**점근선**: 곡선이 어떤 직선에 한없이 가까워질 때 그 직선'
  - '$y = \frac{k}{x}$의 그래프는 직선 $y = x$에 대하여 대칭이므로 $y = \frac{k}{x}$의 역함수는 자기 자신'
order: 2430
prerequisites: [high/rational-expressions, middle/inverse-proportion-graph, high/inverse-function-graph]
---

## 개념

$y = f(x)$에서 $f(x)$가 $x$에 대한 유리식이면 **유리함수**라고 합니다. $y = 2x - 1$처럼 $f(x)$가 다항식인 유리함수는 **다항함수**, $y = \dfrac{1}{x + 3}$처럼 분수식인 유리함수는 **분수함수**입니다. 분모가 0이면 식의 값이 없으므로, 정의역이 주어지지 않으면 분모를 0으로 만들지 않는 실수 전체를 정의역으로 합니다.

## 왜 점근선이 $x$축, $y$축일까?

$|x|$가 한없이 커지면 $\dfrac{k}{x}$는 0에 한없이 가까워지지만 0이 되지는 않으므로 그래프는 $x$축에 한없이 가까워집니다. 또 $x$가 0에 가까워지면 $\left|\dfrac{k}{x}\right|$는 한없이 커지므로 그래프는 $y$축에 한없이 가까워집니다.

## 왜 대칭일까?

점 $(a, b)$가 그래프 위에 있으면 $ab = k$입니다. 이때 $(-a)(-b) = k$, $ba = k$, $(-b)(-a) = k$이므로 점 $(-a, -b)$, $(b, a)$, $(-b, -a)$도 그래프 위에 있습니다. 따라서 그래프는 원점, 직선 $y = x$, 직선 $y = -x$에 대하여 대칭입니다.

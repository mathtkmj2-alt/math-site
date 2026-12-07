---
title: 무리함수와 y=√ax의 그래프
level: high
grade: 공통수학2
category: 함수와 그래프
summary: f(x)가 x에 대한 무리식인 함수가 무리함수입니다. y = √ax의 그래프는 a > 0이면 제1사분면, a < 0이면 제2사분면에 있고, y = −√ax의 그래프는 이것을 x축에 대하여 대칭이동한 것입니다.
formula: '\begin{aligned}&y = \sqrt{ax}\ (a \neq 0) \\ &y = -\sqrt{ax}\ (a \neq 0)\end{aligned}'
formulas:
  - name: '$y = \sqrt{ax}$, $a > 0$'
    tex: '\{x \mid x \ge 0\},\quad \{y \mid y \ge 0\}'
    note: '정의역, 치역. 제1사분면'
  - name: '$y = \sqrt{ax}$, $a < 0$'
    tex: '\{x \mid x \le 0\},\quad \{y \mid y \ge 0\}'
    note: '정의역, 치역. 제2사분면'
  - name: '$y = -\sqrt{ax}$, $a > 0$'
    tex: '\{x \mid x \ge 0\},\quad \{y \mid y \le 0\}'
    note: '정의역, 치역. 제4사분면'
  - name: '$y = -\sqrt{ax}$, $a < 0$'
    tex: '\{x \mid x \le 0\},\quad \{y \mid y \le 0\}'
    note: '정의역, 치역. 제3사분면'
figure: |
  size 290 200
  axes -4.6 4.6 -2.6 2.6
  point q1 0 0 -
  point q2 0.167 0.408 -
  point q3 0.333 0.577 -
  point q4 0.5 0.707 -
  point q5 0.667 0.816 -
  point q6 0.833 0.913 -
  point q7 1 1 -
  point q8 1.167 1.08 -
  point q9 1.333 1.155 -
  point q10 1.5 1.225 -
  point q11 1.667 1.291 -
  point q12 1.833 1.354 -
  point q13 2 1.414 -
  point q14 2.167 1.472 -
  point q15 2.333 1.528 -
  point q16 2.5 1.581 -
  point q17 2.667 1.633 -
  point q18 2.833 1.683 -
  point q19 3 1.732 -
  point q20 3.167 1.78 -
  point q21 3.333 1.826 -
  point q22 3.5 1.871 -
  point q23 3.667 1.915 -
  point q24 3.833 1.958 -
  point q25 4 2 -
  seg q1-q2 q2-q3 q3-q4 q4-q5 q5-q6 q6-q7 q7-q8 q8-q9
  seg q9-q10 q10-q11 q11-q12 q12-q13 q13-q14 q14-q15 q15-q16 q16-q17
  seg q17-q18 q18-q19 q19-q20 q20-q21 q21-q22 q22-q23 q23-q24 q24-q25
  point q26 0 0 -
  point q27 0.167 -0.408 -
  point q28 0.333 -0.577 -
  point q29 0.5 -0.707 -
  point q30 0.667 -0.816 -
  point q31 0.833 -0.913 -
  point q32 1 -1 -
  point q33 1.167 -1.08 -
  point q34 1.333 -1.155 -
  point q35 1.5 -1.225 -
  point q36 1.667 -1.291 -
  point q37 1.833 -1.354 -
  point q38 2 -1.414 -
  point q39 2.167 -1.472 -
  point q40 2.333 -1.528 -
  point q41 2.5 -1.581 -
  point q42 2.667 -1.633 -
  point q43 2.833 -1.683 -
  point q44 3 -1.732 -
  point q45 3.167 -1.78 -
  point q46 3.333 -1.826 -
  point q47 3.5 -1.871 -
  point q48 3.667 -1.915 -
  point q49 3.833 -1.958 -
  point q50 4 -2 -
  seg q26-q27 q27-q28 q28-q29 q29-q30 q30-q31 q31-q32 q32-q33 q33-q34
  seg q34-q35 q35-q36 q36-q37 q37-q38 q38-q39 q39-q40 q40-q41 q41-q42
  seg q42-q43 q43-q44 q44-q45 q45-q46 q46-q47 q47-q48 q48-q49 q49-q50
  point q51 -4 2 -
  point q52 -3.833 1.958 -
  point q53 -3.667 1.915 -
  point q54 -3.5 1.871 -
  point q55 -3.333 1.826 -
  point q56 -3.167 1.78 -
  point q57 -3 1.732 -
  point q58 -2.833 1.683 -
  point q59 -2.667 1.633 -
  point q60 -2.5 1.581 -
  point q61 -2.333 1.528 -
  point q62 -2.167 1.472 -
  point q63 -2 1.414 -
  point q64 -1.833 1.354 -
  point q65 -1.667 1.291 -
  point q66 -1.5 1.225 -
  point q67 -1.333 1.155 -
  point q68 -1.167 1.08 -
  point q69 -1 1 -
  point q70 -0.833 0.913 -
  point q71 -0.667 0.816 -
  point q72 -0.5 0.707 -
  point q73 -0.333 0.577 -
  point q74 -0.167 0.408 -
  point q75 0 0 -
  seg q51-q52 q52-q53 q53-q54 q54-q55 q55-q56 q56-q57 q57-q58 q58-q59
  seg q59-q60 q60-q61 q61-q62 q62-q63 q63-q64 q64-q65 q65-q66 q66-q67
  seg q67-q68 q68-q69 q69-q70 q70-q71 q71-q72 q72-q73 q73-q74 q74-q75
  point q76 -4 -2 -
  point q77 -3.833 -1.958 -
  point q78 -3.667 -1.915 -
  point q79 -3.5 -1.871 -
  point q80 -3.333 -1.826 -
  point q81 -3.167 -1.78 -
  point q82 -3 -1.732 -
  point q83 -2.833 -1.683 -
  point q84 -2.667 -1.633 -
  point q85 -2.5 -1.581 -
  point q86 -2.333 -1.528 -
  point q87 -2.167 -1.472 -
  point q88 -2 -1.414 -
  point q89 -1.833 -1.354 -
  point q90 -1.667 -1.291 -
  point q91 -1.5 -1.225 -
  point q92 -1.333 -1.155 -
  point q93 -1.167 -1.08 -
  point q94 -1 -1 -
  point q95 -0.833 -0.913 -
  point q96 -0.667 -0.816 -
  point q97 -0.5 -0.707 -
  point q98 -0.333 -0.577 -
  point q99 -0.167 -0.408 -
  point q100 0 0 -
  seg q76-q77 q77-q78 q78-q79 q79-q80 q80-q81 q81-q82 q82-q83 q83-q84
  seg q84-q85 q85-q86 q86-q87 q87-q88 q88-q89 q89-q90 q90-q91 q91-q92
  seg q92-q93 q93-q94 q94-q95 q95-q96 q96-q97 q97-q98 q98-q99 q99-q100
  text 3.6 2.35 "y=√x"
  text 3.5 -2.35 "y=−√x"
  text -3.5 2.35 "y=√(−x)"
  text -3.4 -2.35 "y=−√(−x)"
  caption 네 그래프는 x축, y축, 원점에 대하여 서로 대칭
points:
  - '**무리함수**: $y = f(x)$에서 $f(x)$가 $x$에 대한 무리식인 함수'
  - '무리함수의 정의역이 주어지지 않으면 **(근호 안의 식의 값) ≥ 0**이 되도록 하는 실수 전체의 집합을 정의역으로 함'
  - '$y = \sqrt{x}$는 $y = x^2$ ($x \ge 0$)의 역함수. $y = -\sqrt{x}$, $y = \sqrt{-x}$, $y = -\sqrt{-x}$의 그래프는 $y = \sqrt{x}$의 그래프를 각각 $x$축, $y$축, 원점에 대하여 대칭이동한 것'
  - '$y = \sqrt{ax}$의 그래프는 $y = \frac{x^2}{a}$ ($x \ge 0$)의 그래프와 직선 $y = x$에 대하여 대칭'
  - '$y = -\sqrt{ax}$의 그래프는 $y = \sqrt{ax}$의 그래프를 $x$축에 대하여 대칭이동한 것'
  - '$|a|$의 값이 커질수록 그래프는 $x$축에서 멀어짐'
order: 2438
prerequisites: [high/irrational-expressions, high/inverse-function-graph]
---

## 개념

$y = f(x)$에서 $f(x)$가 $x$에 대한 무리식이면 **무리함수**라고 합니다. 함숫값이 실수가 되어야 하므로, 정의역이 주어지지 않으면 근호 안의 식의 값이 0 이상인 실수 전체를 정의역으로 합니다. 예를 들어 $y = \sqrt{x + 4}$의 정의역은 $\{x \mid x \ge -4\}$입니다.

## 왜 그런 모양일까?

**1단계.** $y = \sqrt{x}$에서 $y \ge 0$이고 양변을 제곱하면 $x = y^2$입니다. $x$와 $y$를 바꾸면 $y = x^2$ ($x \ge 0$)이므로 $y = \sqrt{x}$는 $y = x^2$ ($x \ge 0$)의 역함수이고, 그래프는 포물선의 오른쪽 절반을 직선 $y = x$에 대하여 대칭이동한 모양입니다.

**2단계.** 같은 방법으로 $y = \sqrt{ax}$를 풀면 $x = \dfrac{y^2}{a}$ ($y \ge 0$)이므로 $y = \sqrt{ax}$는 $y = \dfrac{x^2}{a}$ ($x \ge 0$)의 역함수입니다.

**3단계.** $ax \ge 0$이어야 하므로 $a > 0$이면 $x \ge 0$, $a < 0$이면 $x \le 0$입니다. 근호 값은 0 이상이므로 $y = \sqrt{ax}$의 치역은 $\{y \mid y \ge 0\}$이고, $y = -\sqrt{ax}$는 부호가 바뀌어 치역이 $\{y \mid y \le 0\}$입니다.

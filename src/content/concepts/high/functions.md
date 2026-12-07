---
title: 함수의 뜻
level: high
grade: 공통수학2
category: 함수와 그래프
summary: 집합 X의 각 원소에 집합 Y의 원소가 오직 하나씩 대응할 때 이 대응을 X에서 Y로의 함수라고 합니다. 대응, 정의역, 공역, 치역, 함숫값과 서로 같은 함수의 조건을 정리합니다.
formula: '\begin{aligned}&f : X \to Y,\quad y = f(x) \\ &\{f(x) \mid x \in X\} \subset Y\end{aligned}'
formulas:
  - name: X에서 Y로의 함수
    tex: 'f : X \to Y'
  - name: 함숫값
    tex: 'y = f(x)'
    note: '정의역의 원소 $x$에 대응하는 공역의 원소 $y$'
  - name: 치역
    tex: '\{f(x) \mid x \in X\} \subset Y'
    note: '함숫값 전체의 집합. (치역) $\subset$ (공역)'
  - name: 서로 같은 함수
    tex: 'f = g'
    note: '정의역과 공역이 각각 같고, 정의역의 모든 원소 $x$에 대하여 $f(x) = g(x)$'
figure: |
  size 280 210
  point q1 0.9 0 -
  point q2 0.877 0.445 -
  point q3 0.811 0.868 -
  point q4 0.704 1.247 -
  point q5 0.561 1.564 -
  point q6 0.39 1.802 -
  point q7 0.2 1.95 -
  point q8 0 2 -
  point q9 -0.2 1.95 -
  point q10 -0.39 1.802 -
  point q11 -0.561 1.564 -
  point q12 -0.704 1.247 -
  point q13 -0.811 0.868 -
  point q14 -0.877 0.445 -
  point q15 -0.9 0 -
  point q16 -0.877 -0.445 -
  point q17 -0.811 -0.868 -
  point q18 -0.704 -1.247 -
  point q19 -0.561 -1.564 -
  point q20 -0.39 -1.802 -
  point q21 -0.2 -1.95 -
  point q22 0 -2 -
  point q23 0.2 -1.95 -
  point q24 0.39 -1.802 -
  point q25 0.561 -1.564 -
  point q26 0.704 -1.247 -
  point q27 0.811 -0.868 -
  point q28 0.877 -0.445 -
  poly q1-q2-q3-q4-q5-q6-q7-q8-q9-q10-q11-q12-q13-q14-q15-q16-q17-q18-q19-q20-q21-q22-q23-q24-q25-q26-q27-q28
  point q29 4.9 0 -
  point q30 4.877 0.445 -
  point q31 4.811 0.868 -
  point q32 4.704 1.247 -
  point q33 4.561 1.564 -
  point q34 4.39 1.802 -
  point q35 4.2 1.95 -
  point q36 4 2 -
  point q37 3.8 1.95 -
  point q38 3.61 1.802 -
  point q39 3.439 1.564 -
  point q40 3.296 1.247 -
  point q41 3.189 0.868 -
  point q42 3.123 0.445 -
  point q43 3.1 0 -
  point q44 3.123 -0.445 -
  point q45 3.189 -0.868 -
  point q46 3.296 -1.247 -
  point q47 3.439 -1.564 -
  point q48 3.61 -1.802 -
  point q49 3.8 -1.95 -
  point q50 4 -2 -
  point q51 4.2 -1.95 -
  point q52 4.39 -1.802 -
  point q53 4.561 -1.564 -
  point q54 4.704 -1.247 -
  point q55 4.811 -0.868 -
  point q56 4.877 -0.445 -
  poly q29-q30-q31-q32-q33-q34-q35-q36-q37-q38-q39-q40-q41-q42-q43-q44-q45-q46-q47-q48-q49-q50-q51-q52-q53-q54-q55-q56
  point q57 0.15 1.3 w dot "1"
  point q58 0.15 0 w dot "2"
  point q59 0.15 -1.3 w dot "3"
  point q60 3.85 1.4 e dot "a"
  point q61 3.85 0.467 e dot "b"
  point q62 3.85 -0.467 e dot "c"
  point q63 3.85 -1.4 e dot "d"
  point q64 0.25 1.303 -
  point q65 3.75 1.397 -
  seg q64-q65
  point q66 3.573 1.293 -
  point q67 3.567 1.491 -
  seg q66-q65 q67-q65
  point q68 0.249 -0.013 -
  point q69 3.751 -0.454 -
  seg q68-q69
  point q70 3.56 -0.53 -
  point q71 3.585 -0.333 -
  seg q70-q69 q71-q69
  point q72 0.248 -1.278 -
  point q73 3.752 -0.489 -
  seg q72-q73
  point q74 3.599 -0.625 -
  point q75 3.555 -0.432 -
  seg q74-q73 q75-q73
  text 0 2.35 "X"
  text 4 2.35 "Y"
  point q76 1.3 2.2 -
  point q77 2.7 2.2 -
  seg q76-q77
  point q78 2.55 2.118 -
  point q79 2.55 2.283 -
  seg q78-q77 q79-q77
  text 2 2.5 "f"
  text 0 -2.4 "정의역"
  text 4 -2.4 "공역"
  caption 정의역 X = {1, 2, 3}, 공역 Y = {a, b, c, d}, 치역 {a, c}
points:
  - '**대응**: 공집합이 아닌 두 집합 $X$, $Y$에서 $X$의 원소에 $Y$의 원소를 짝 지어 주는 것. $x$에 $y$가 짝 지어지면 $x \to y$로 씀'
  - '**함수**: $X$의 **각 원소**에 $Y$의 원소가 **오직 하나씩** 대응하는 대응. 보통 $f$, $g$, $h$, …로 나타냄'
  - '함수가 아닌 경우: $X$의 원소 중 대응하지 않는 것이 있을 때, $X$의 한 원소에 $Y$의 원소가 두 개 이상 대응할 때'
  - '**정의역**: 집합 $X$ / **공역**: 집합 $Y$ / **치역**: 함숫값 전체의 집합'
  - '정의역이나 공역이 주어지지 않으면 정의역은 $f(x)$가 정의되는 실수 전체의 집합, 공역은 실수 전체의 집합으로 봄'
  - '두 함수가 서로 같지 않을 때 $f \neq g$로 씀'
order: 2400
prerequisites: [high/sets, middle/function-concept]
---

## 개념

공집합이 아닌 두 집합 $X$, $Y$에서 $X$의 원소에 $Y$의 원소를 짝 지어 주는 것을 $X$에서 $Y$로의 **대응**이라고 합니다. $X$의 **각 원소에 $Y$의 원소가 오직 하나씩** 대응할 때, 이 대응을 $X$에서 $Y$로의 **함수**라 하고 $f : X \to Y$로 씁니다.

- '각 원소에'는 $X$의 원소가 하나도 빠지지 않는다는 뜻입니다.
- '오직 하나씩'은 $X$의 한 원소에 $Y$의 원소가 두 개 이상 대응하면 안 된다는 뜻입니다.
- $Y$의 원소는 대응받지 않아도 되고, 여러 번 대응받아도 됩니다.

함수 $f : X \to Y$에서 $X$를 **정의역**, $Y$를 **공역**이라 하고, $x$에 대응하는 $y$를 $y = f(x)$로 쓰며 $f(x)$를 $x$에서의 **함숫값**이라고 합니다. 함숫값 전체의 집합 $\{f(x) \mid x \in X\}$가 **치역**이며, 함숫값은 모두 $Y$의 원소이므로 치역은 공역의 부분집합입니다.

## 서로 같은 함수

두 함수 $f$, $g$가 다음을 모두 만족하면 $f = g$라고 합니다.

1. 정의역과 공역이 각각 같다.
2. 정의역의 모든 원소 $x$에 대하여 $f(x) = g(x)$이다.

식이 달라도 정의역의 모든 원소에서 함숫값이 같으면 같은 함수입니다. 예를 들어 정의역이 $\{0, 1\}$이면 $f(x) = x$와 $g(x) = x^2$은 $f(0) = g(0)$, $f(1) = g(1)$이므로 $f = g$입니다.

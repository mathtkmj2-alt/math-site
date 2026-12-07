---
title: 합성함수
level: high
grade: 공통수학2
category: 함수와 그래프
summary: 두 함수 f, g에 대하여 x에 g(f(x))를 대응시키는 함수를 f와 g의 합성함수 g∘f라고 합니다. f를 먼저 적용하고, f의 치역이 g의 정의역에 포함될 때만 정의됩니다.
formula: '\begin{aligned}&(g \circ f)(x) = g(f(x)) \\ &g \circ f : X \to Z\end{aligned}'
formulas:
  - name: 합성함수
    tex: '(g \circ f)(x) = g(f(x))'
    note: '$f : X \to Y$, $g : Y \to Z$. $g(x)$의 $x$ 대신 $f(x)$를 대입'
  - name: 합성함수의 정의역과 공역
    tex: 'g \circ f : X \to Z'
    note: '정의역은 $f$의 정의역, 공역은 $g$의 공역'
  - name: 합성함수가 정의될 조건
    tex: '(f\text{의 치역}) \subset (g\text{의 정의역})'
figure: |
  size 330 190
  point q1 0.95 0 -
  point q2 0.918 0.388 -
  point q3 0.823 0.75 -
  point q4 0.672 1.061 -
  point q5 0.475 1.299 -
  point q6 0.246 1.449 -
  point q7 0 1.5 -
  point q8 -0.246 1.449 -
  point q9 -0.475 1.299 -
  point q10 -0.672 1.061 -
  point q11 -0.823 0.75 -
  point q12 -0.918 0.388 -
  point q13 -0.95 0 -
  point q14 -0.918 -0.388 -
  point q15 -0.823 -0.75 -
  point q16 -0.672 -1.061 -
  point q17 -0.475 -1.299 -
  point q18 -0.246 -1.449 -
  point q19 0 -1.5 -
  point q20 0.246 -1.449 -
  point q21 0.475 -1.299 -
  point q22 0.672 -1.061 -
  point q23 0.823 -0.75 -
  point q24 0.918 -0.388 -
  poly q1-q2-q3-q4-q5-q6-q7-q8-q9-q10-q11-q12-q13-q14-q15-q16-q17-q18-q19-q20-q21-q22-q23-q24
  point q25 4.15 0 -
  point q26 4.118 0.388 -
  point q27 4.023 0.75 -
  point q28 3.872 1.061 -
  point q29 3.675 1.299 -
  point q30 3.446 1.449 -
  point q31 3.2 1.5 -
  point q32 2.954 1.449 -
  point q33 2.725 1.299 -
  point q34 2.528 1.061 -
  point q35 2.377 0.75 -
  point q36 2.282 0.388 -
  point q37 2.25 0 -
  point q38 2.282 -0.388 -
  point q39 2.377 -0.75 -
  point q40 2.528 -1.061 -
  point q41 2.725 -1.299 -
  point q42 2.954 -1.449 -
  point q43 3.2 -1.5 -
  point q44 3.446 -1.449 -
  point q45 3.675 -1.299 -
  point q46 3.872 -1.061 -
  point q47 4.023 -0.75 -
  point q48 4.118 -0.388 -
  poly q25-q26-q27-q28-q29-q30-q31-q32-q33-q34-q35-q36-q37-q38-q39-q40-q41-q42-q43-q44-q45-q46-q47-q48
  point q49 7.35 0 -
  point q50 7.318 0.388 -
  point q51 7.223 0.75 -
  point q52 7.072 1.061 -
  point q53 6.875 1.299 -
  point q54 6.646 1.449 -
  point q55 6.4 1.5 -
  point q56 6.154 1.449 -
  point q57 5.925 1.299 -
  point q58 5.728 1.061 -
  point q59 5.577 0.75 -
  point q60 5.482 0.388 -
  point q61 5.45 0 -
  point q62 5.482 -0.388 -
  point q63 5.577 -0.75 -
  point q64 5.728 -1.061 -
  point q65 5.925 -1.299 -
  point q66 6.154 -1.449 -
  point q67 6.4 -1.5 -
  point q68 6.646 -1.449 -
  point q69 6.875 -1.299 -
  point q70 7.072 -1.061 -
  point q71 7.223 -0.75 -
  point q72 7.318 -0.388 -
  poly q49-q50-q51-q52-q53-q54-q55-q56-q57-q58-q59-q60-q61-q62-q63-q64-q65-q66-q67-q68-q69-q70-q71-q72
  point q73 0 -0.2 s dot "x"
  point q74 3.2 -0.2 s dot "f(x)"
  point q75 6.4 -0.2 s dot "g(f(x))"
  point q76 0.12 -0.2 -
  point q77 3.08 -0.2 -
  seg q76-q77
  point q78 2.92 -0.288 -
  point q79 2.92 -0.112 -
  seg q78-q77 q79-q77
  point q80 3.32 -0.2 -
  point q81 6.28 -0.2 -
  seg q80-q81
  point q82 6.12 -0.288 -
  point q83 6.12 -0.112 -
  seg q82-q81 q83-q81
  text 0 1.8 "X"
  text 3.2 1.8 "Y"
  text 6.4 1.8 "Z"
  text 1.6 0.1 "f"
  text 4.8 0.1 "g"
  point q84 0.2 2.25 -
  point q85 6.2 2.25 -
  seg q84-q85
  point q86 6.02 2.151 -
  point q87 6.02 2.349 -
  seg q86-q85 q87-q85
  text 3.2 2.55 "g∘f"
  caption (g∘f)(x) = g(f(x))
points:
  - '$X$의 각 원소 $x$에 $Z$의 원소 $g(f(x))$를 대응시키는 함수를 $f$와 $g$의 **합성함수**라 하고 $g \circ f$로 나타냄'
  - '$g \circ f$는 **$f$를 먼저**, 그다음 $g$를 적용. 합성함수는 $y = g(f(x))$로도 나타냄'
  - '$g \circ f$: 함수 $f$를 함수 $g$에 합성한 함수 / $f \circ g$: 함수 $g$를 함수 $f$에 합성한 함수'
order: 2414
prerequisites: [high/functions]
---

## 개념

세 집합 $X$, $Y$, $Z$와 두 함수 $f : X \to Y$, $g : Y \to Z$가 있을 때, $X$의 원소 $x$에 $Y$의 원소 $f(x)$를 대응시키고, 다시 $f(x)$에 $Z$의 원소 $g(f(x))$를 대응시키면 $X$를 정의역, $Z$를 공역으로 하는 새로운 함수가 됩니다. 이 함수를 $f$와 $g$의 **합성함수**라 하고 $g \circ f$로 씁니다.

$$
g \circ f : X \to Z,\quad (g \circ f)(x) = g(f(x))
$$

기호에서 오른쪽에 쓴 $f$가 먼저 적용됩니다. 예를 들어 $f(x) = x + 2$, $g(x) = 3x$이면

$$
\begin{aligned}
(g \circ f)(x) &= g(x + 2) = 3x + 6 \\
(f \circ g)(x) &= f(3x) = 3x + 2
\end{aligned}
$$

입니다.

## 정의될 조건

$g(f(x))$를 계산하려면 $f(x)$가 $g$의 정의역에 들어 있어야 합니다. 그래서 $f$의 치역이 $g$의 정의역의 부분집합일 때에만 $g \circ f$가 정의됩니다.

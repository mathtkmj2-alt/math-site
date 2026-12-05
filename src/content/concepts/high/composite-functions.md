---
title: 합성함수
level: high
grade: 공통수학2
category: 함수와 그래프
summary: 함수 f의 결과를 다시 함수 g에 넣는 것이 합성함수 g∘f입니다. 일반적으로 순서를 바꾸면 결과가 달라지지만, 결합법칙은 성립합니다.
formula: '\begin{aligned}&(g \circ f)(x) = g(f(x)) \\ &g \circ f \neq f \circ g\ (\text{일반적으로}) \\ &h \circ (g \circ f) = (h \circ g) \circ f \\ &f \circ I = I \circ f = f\end{aligned}'
formulas:
  - name: 합성함수
    tex: '(g \circ f)(x) = g(f(x))'
  - name: 교환법칙은 성립하지 않음
    tex: 'g \circ f \neq f \circ g'
    note: '일반적으로'
  - name: 결합법칙
    tex: 'h \circ (g \circ f) = (h \circ g) \circ f'
  - name: 항등함수와의 합성
    tex: 'f \circ I = I \circ f = f'
    note: '$I$는 항등함수'
points:
  - '$f : X \to Y$, $g : Y \to Z$일 때 합성함수 $g \circ f$는 **$f$를 먼저** 적용'
  - '$f$의 치역이 $g$의 정의역에 포함되어야 합성할 수 있음'
order: 2032
prerequisites: [high/functions]
---

## 개념

두 함수 $f : X \to Y$, $g : Y \to Z$가 있을 때, $X$의 각 원소 $x$에 $Z$의 원소 $g(f(x))$를 대응시키는 함수를 $f$와 $g$의 **합성함수**라 하고 $g \circ f$로 씁니다.

$$
(g \circ f)(x) = g(f(x))
$$

$g \circ f$는 **$f$를 먼저**, 그다음 $g$를 적용합니다. 오른쪽에 쓴 함수가 먼저입니다. 또 $f$의 치역이 $g$의 정의역에 포함되어야 합성할 수 있습니다.

## 성질

**① 교환법칙은 일반적으로 성립하지 않습니다.** $g \circ f \neq f \circ g$인 경우가 많습니다.

**② 결합법칙은 성립합니다.** 세 함수 $f$, $g$, $h$에 대하여

$$
h \circ (g \circ f) = (h \circ g) \circ f
$$

**왜 그럴까?** 정의역의 원소 $x$에 대하여 양쪽을 계산하면

$$
\begin{aligned}
(h \circ (g \circ f))(x) &= h(g(f(x))) \\
((h \circ g) \circ f)(x) &= h(g(f(x)))
\end{aligned}
$$

로, 둘 다 '$f$, $g$, $h$를 차례로 적용한 값'입니다. 그래서 괄호 없이 $h \circ g \circ f$로 써도 됩니다.

**③ 항등함수와의 합성.** $f : X \to Y$와 항등함수 $I$에 대하여 $f \circ I = f$, $I \circ f = f$입니다. $I$는 값을 바꾸지 않기 때문입니다.

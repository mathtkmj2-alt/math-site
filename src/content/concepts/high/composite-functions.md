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

## 예시

**예시 1.** $f(x) = 2x + 1$, $g(x) = x^2$일 때

$$
\begin{aligned}
(g \circ f)(x) &= g(2x + 1) = (2x + 1)^2 \\
&= 4x^2 + 4x + 1 \\
(f \circ g)(x) &= f(x^2) = 2x^2 + 1
\end{aligned}
$$

$x = 1$을 넣으면 $(g \circ f)(1) = g(3) = 9$, $(f \circ g)(1) = f(1) = 3$으로 다릅니다. 교환법칙이 성립하지 않는 예입니다.

**예시 2. 안쪽 함수 구하기.** $f(2x - 1) = 4x + 3$일 때 $f(x)$를 구합니다. $2x - 1 = t$로 놓으면 $x = \dfrac{t + 1}{2}$이므로

$$
f(t) = 4 \cdot \frac{t + 1}{2} + 3 = 2t + 5
$$

따라서 $f(x) = 2x + 5$입니다. 검산: $f(2x - 1) = 2(2x - 1) + 5 = 4x + 3$.

**예시 3. 유한집합에서.** $X = \{1, 2, 3\}$에서 $f(1) = 2$, $f(2) = 3$, $f(3) = 1$일 때 $(f \circ f)(1) = f(f(1)) = f(2) = 3$이고, $(f \circ f \circ f)(1) = f(3) = 1$입니다.

## 자주 하는 실수

- $(g \circ f)(x)$를 $f(g(x))$로 계산하는 실수가 가장 많습니다. **$x$에 가까운 쪽, 즉 오른쪽 함수부터** 적용합니다.
- $(g \circ f)(x)$는 두 함수의 곱 $g(x) \times f(x)$가 아닙니다.

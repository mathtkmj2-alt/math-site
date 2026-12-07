---
title: 합성함수의 성질
level: high
grade: 공통수학2
category: 함수와 그래프
summary: 합성함수에서 교환법칙은 일반적으로 성립하지 않지만 결합법칙은 성립합니다. 항등함수와 합성하면 원래 함수가 됩니다.
formula: '\begin{aligned}&g \circ f \neq f \circ g \\ &h \circ (g \circ f) = (h \circ g) \circ f \\ &f \circ I = I \circ f = f\end{aligned}'
formulas:
  - name: 교환법칙은 성립하지 않음
    tex: 'g \circ f \neq f \circ g'
    note: '일반적으로'
  - name: 결합법칙
    tex: 'h \circ (g \circ f) = (h \circ g) \circ f'
  - name: 세 함수의 합성
    tex: '(h \circ g \circ f)(x) = h(g(f(x)))'
  - name: 항등함수와의 합성
    tex: 'f \circ I = I \circ f = f'
    note: '$I$는 항등함수'
points:
  - '결합법칙이 성립하므로 $h \circ (g \circ f)$와 $(h \circ g) \circ f$를 괄호 없이 $h \circ g \circ f$로 씀'
  - '$f : X \to Y$이면 $f \circ I_X = f$, $I_Y \circ f = f$'
order: 2416
prerequisites: [high/composite-functions, high/identity-constant-functions]
---

## 왜 그럴까?

**① 교환법칙이 성립하지 않는 예.** $f(x) = x + 1$, $g(x) = 2x$이면

$$
\begin{aligned}
(g \circ f)(x) &= g(x + 1) = 2x + 2 \\
(f \circ g)(x) &= f(2x) = 2x + 1
\end{aligned}
$$

이므로 $g \circ f \neq f \circ g$입니다.

**② 결합법칙.** $f : X \to Y$, $g : Y \to Z$, $h : Z \to W$이면 $h \circ (g \circ f)$와 $(h \circ g) \circ f$는 모두 $X$에서 $W$로의 함수입니다. 정의역의 임의의 원소 $x$에 대하여

$$
\begin{aligned}
(h \circ (g \circ f))(x) &= h((g \circ f)(x)) \\
&= h(g(f(x))) \\
((h \circ g) \circ f)(x) &= (h \circ g)(f(x)) \\
&= h(g(f(x)))
\end{aligned}
$$

로 같으므로 두 함수는 같습니다.

**③ 항등함수와의 합성.** $I(x) = x$이므로

$$
\begin{aligned}
(f \circ I)(x) &= f(I(x)) = f(x) \\
(I \circ f)(x) &= I(f(x)) = f(x)
\end{aligned}
$$

입니다.

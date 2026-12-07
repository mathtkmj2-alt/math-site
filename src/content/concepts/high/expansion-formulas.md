---
title: 곱셈 공식
level: high
grade: 공통수학1
category: 다항식
summary: 자주 나오는 다항식의 곱을 바로 전개하는 공식입니다. 중학교의 곱셈 공식에 세 일차식의 곱과 세 항의 완전제곱식이 더해집니다.
formula: '\begin{aligned}&(x+a)(x+b)(x+c) \\ &= x^3 + (a+b+c)x^2 + (ab+bc+ca)x + abc \\ &(a+b+c)^2 \\ &= a^2 + b^2 + c^2 + 2ab + 2bc + 2ca\end{aligned}'
formulas:
  - name: 완전제곱식
    tex: '(a \pm b)^2 = a^2 \pm 2ab + b^2'
    note: '복부호는 같은 순서'
  - name: 합과 차의 곱
    tex: '(a + b)(a - b) = a^2 - b^2'
  - name: '일차식의 곱 ($x$의 계수가 1)'
    tex: '(x + a)(x + b) = x^2 + (a + b)x + ab'
  - name: 일차식의 곱
    tex: '\begin{aligned}&(ax + b)(cx + d) \\ &= acx^2 + (ad + bc)x + bd\end{aligned}'
  - name: 세 일차식의 곱
    tex: '\begin{aligned}&(x+a)(x+b)(x+c) \\ &= x^3 + (a+b+c)x^2 \\ &\quad + (ab+bc+ca)x + abc\end{aligned}'
  - name: '세 일차식의 곱 ($x - a$ 꼴)'
    tex: '\begin{aligned}&(x-a)(x-b)(x-c) \\ &= x^3 - (a+b+c)x^2 \\ &\quad + (ab+bc+ca)x - abc\end{aligned}'
  - name: 세 항의 완전제곱식
    tex: '\begin{aligned}&(a+b+c)^2 \\ &= a^2 + b^2 + c^2 + 2ab + 2bc + 2ca\end{aligned}'
order: 1006
prerequisites: [high/polynomial-product, middle/multiplication-formulas]
---

## 개념

곱셈 공식은 분배법칙으로 전개한 결과를 미리 정리해 둔 것입니다. 위의 앞쪽 네 공식은 중학교에서 배운 것이고, 고등학교에서는 세 일차식의 곱과 세 항의 완전제곱식이 더해집니다.

## 유도 과정

**세 일차식의 곱.** 앞의 두 식을 먼저 곱하면 $(x+a)(x+b) = x^2 + (a+b)x + ab$이므로

$$
\begin{aligned}
&\{x^2 + (a+b)x + ab\}(x + c) \\
&= x^3 + cx^2 + (a+b)x^2 \\
&\quad + (a+b)cx + abx + abc \\
&= x^3 + (a+b+c)x^2 \\
&\quad + (ab+bc+ca)x + abc
\end{aligned}
$$

$(x-a)(x-b)(x-c)$는 위 식의 $a$, $b$, $c$ 자리에 $-a$, $-b$, $-c$를 넣으면 됩니다. 두 수의 곱은 부호가 그대로이고, 하나 또는 세 수의 곱은 부호가 바뀝니다.

**세 항의 완전제곱식.** $a + b$를 한 덩어리로 보면

$$
\begin{aligned}
&(a+b+c)^2 \\
&= \{(a+b) + c\}^2 \\
&= (a+b)^2 + 2(a+b)c + c^2 \\
&= a^2 + 2ab + b^2 + 2ac + 2bc + c^2
\end{aligned}
$$

이고, 정리하면 $a^2 + b^2 + c^2 + 2ab + 2bc + 2ca$입니다.

---
title: 인수분해 공식의 활용 (수의 계산, 식의 값)
level: middle
grade: 중3
category: 다항식의 곱셈과 인수분해
summary: 복잡한 수의 계산은 인수분해 공식으로 계산하기 쉬운 꼴로 바꾸고, 식의 값은 식을 먼저 인수분해한 뒤 주어진 값을 대입하면 간단히 구할 수 있습니다.
formula: '\begin{aligned}&ma + mb = m(a+b) \\ &a^2 \pm 2ab + b^2 = (a \pm b)^2 \\ &a^2 - b^2 = (a+b)(a-b)\end{aligned}'
formulas:
  - name: 수의 계산 ― 공통인수로 묶기
    tex: 'ma + mb = m(a+b)'
    note: '공통으로 곱해진 수를 묶어 괄호 안을 $10$, $100$ 같은 수로 만듦'
  - name: 수의 계산 ― 완전제곱식
    tex: 'a^2 \pm 2ab + b^2 = (a \pm b)^2'
  - name: 수의 계산 ― 제곱의 차
    tex: 'a^2 - b^2 = (a+b)(a-b)'
  - name: 식의 값
    tex: '\text{식을 인수분해} \;\to\; \text{값을 대입}'
    note: '예) $x^2 - y^2$의 값은 $x + y$, $x - y$의 값을 구해 $(x+y)(x-y)$에 대입'
points:
  - '수를 그대로 계산하기보다 인수분해한 뒤 계산하면 훨씬 간단해지는 경우가 많음'
  - '분수 꼴의 수는 분자·분모를 각각 인수분해한 뒤 약분'
  - '$x$, $y$가 두 항으로 된 무리수이면 $x + y$, $x - y$, $xy$를 먼저 구해 인수분해한 식에 대입'
  - '$x + y$와 $xy$만 주어지고 $x - y$가 필요하면 $(x-y)^2 = (x+y)^2 - 4xy$를 이용하고 $x > y$ 같은 조건으로 부호를 정함'
order: 348
prerequisites: [middle/factorization-formulas, middle/perfect-square-factoring]
---

## 개념

인수분해 공식은 식뿐 아니라 수에도 그대로 성립합니다. 수의 계산에서는 주로 공통인수로 묶기, 완전제곱식, 제곱의 차를 씁니다. 식의 값을 구할 때는 식을 먼저 인수분해하면 대입할 값이 단순해집니다.

## 유도 과정

**공통인수로 묶기.**

$$
37 \times 64 + 37 \times 36 = 37 \times 100 = 3700
$$

**완전제곱식.**

$$
\begin{aligned}
98^2 + 2 \times 98 \times 2 + 2^2 &= (98+2)^2 \\
&= 100^2 = 10000
\end{aligned}
$$

**제곱의 차.**

$$
\begin{aligned}
58^2 - 42^2 &= (58+42)(58-42) \\
&= 100 \times 16 = 1600
\end{aligned}
$$

**식의 값 (인수분해 후 대입).** $x = 97$일 때 $x^2 + 6x + 9$의 값은

$$
x^2 + 6x + 9 = (x+3)^2 = 100^2 = 10000
$$

$x = \sqrt{5} + 2$, $y = \sqrt{5} - 2$일 때 $x^2 - y^2$의 값은 $x + y = 2\sqrt{5}$, $x - y = 4$이므로

$$
x^2 - y^2 = (x+y)(x-y) = 2\sqrt{5} \times 4 = 8\sqrt{5}
$$

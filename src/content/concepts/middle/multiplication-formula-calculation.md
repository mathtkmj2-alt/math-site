---
title: 곱셈 공식을 이용한 수와 제곱근의 계산
level: middle
grade: 중3
category: 다항식의 곱셈과 인수분해
summary: 큰 수의 제곱이나 곱은 계산하기 쉬운 수와의 합·차로 바꾸어 곱셈 공식으로 계산합니다. 제곱근이 있는 식도 제곱근을 문자처럼 보고 곱셈 공식을 쓰며, 분모가 두 항인 무리수는 합과 차의 곱으로 분모를 유리화합니다.
formula: '\begin{aligned}&(a \pm b)^2 = a^2 \pm 2ab + b^2 \\ &(a+b)(a-b) = a^2 - b^2 \\ &\frac{c}{\sqrt{a}+\sqrt{b}} = \frac{c(\sqrt{a}-\sqrt{b})}{a-b}\end{aligned}'
formulas:
  - name: 수의 제곱의 계산
    tex: '\begin{aligned}&(a+b)^2 = a^2 + 2ab + b^2 \\ &(a-b)^2 = a^2 - 2ab + b^2\end{aligned}'
    note: '제곱할 수를 $10$, $100$ 등 계산하기 쉬운 수와의 합이나 차로 나타냄'
  - name: 두 수의 곱의 계산
    tex: '\begin{aligned}&(a+b)(a-b) = a^2 - b^2 \\ &(x+a)(x+b) \\ &\quad = x^2 + (a+b)x + ab\end{aligned}'
    note: '두 수가 어떤 수에서 같은 만큼 크고 작으면 합과 차의 곱, 아니면 $(x+a)(x+b)$'
  - name: 제곱근이 있는 식의 계산
    tex: '(\sqrt{a} + \sqrt{b})^2 = a + 2\sqrt{ab} + b'
    note: '$a > 0$, $b > 0$. 제곱근을 문자로 보고 곱셈 공식을 씀'
  - name: 분모의 유리화 (분모가 두 항인 무리수)
    tex: '\begin{aligned}\frac{c}{\sqrt{a}+\sqrt{b}} &= \frac{c(\sqrt{a}-\sqrt{b})}{(\sqrt{a}+\sqrt{b})(\sqrt{a}-\sqrt{b})} \\ &= \frac{c(\sqrt{a}-\sqrt{b})}{a-b}\end{aligned}'
    note: '$a > 0$, $b > 0$, $a \neq b$. 분모가 $\sqrt{a}-\sqrt{b}$이면 분자·분모에 $\sqrt{a}+\sqrt{b}$를 곱함'
points:
  - '**분모의 유리화**: 분모에 근호가 있을 때 분모를 유리수로 고치는 것'
  - '분모가 $\sqrt{a} \pm \sqrt{b}$ 또는 $p \pm \sqrt{b}$이면 부호만 바꾼 식을 분자·분모에 곱함 → 분모가 $a - b$ 또는 $p^2 - b$'
  - '$p + q\sqrt{m}$ ($p$, $q$ 유리수, $\sqrt{m}$ 무리수)이 유리수가 될 조건은 $q = 0$'
  - '간단한 수는 그냥 계산하는 것이 빠르고, 큰 수의 제곱·곱에서 곱셈 공식이 편리함'
order: 534
prerequisites: [middle/multiplication-formulas, middle/sum-difference-product, middle/rationalizing-denominator]
---

## 개념

곱셈 공식은 문자뿐 아니라 수와 제곱근에도 그대로 성립합니다.

- **수의 제곱**: $(a \pm b)^2$ 공식
- **두 수의 곱**: $(a+b)(a-b)$ 또는 $(x+a)(x+b)$ 공식
- **제곱근의 계산**: 제곱근을 문자처럼 보고 곱셈 공식 사용, $(\sqrt{a})^2 = a$
- **분모의 유리화**: 분모가 두 항이면 $(a+b)(a-b) = a^2 - b^2$ 사용

## 유도 과정

**수의 제곱.** $102^2$처럼 $100$에 가까운 수는 $100$과의 합·차로 씁니다.

$$
\begin{aligned}
102^2 &= (100+2)^2 \\
&= 10000 + 400 + 4 = 10404
\end{aligned}
$$

**두 수의 곱.** $103 \times 97$은 $100$보다 $3$만큼 크고 작은 수의 곱입니다.

$$
\begin{aligned}
103 \times 97 &= (100+3)(100-3) \\
&= 10000 - 9 = 9991
\end{aligned}
$$

$102 \times 105$처럼 같은 만큼 차이 나지 않으면 $(x+a)(x+b)$ 공식을 씁니다.

$$
\begin{aligned}
102 \times 105 &= (100+2)(100+5) \\
&= 10000 + 700 + 10 = 10710
\end{aligned}
$$

**제곱근이 있는 식.** $(\sqrt{a})^2 = a$, $\sqrt{a}\sqrt{b} = \sqrt{ab}$를 함께 씁니다.

$$
\begin{aligned}
(\sqrt{5} - \sqrt{2})^2 &= 5 - 2\sqrt{10} + 2 \\
&= 7 - 2\sqrt{10}
\end{aligned}
$$

**분모의 유리화.** 분모와 부호만 다른 식을 분자·분모에 곱하면 분모가 제곱의 차가 되어 근호가 없어집니다.

$$
\begin{aligned}
\frac{1}{\sqrt{6}+\sqrt{5}} &= \frac{\sqrt{6}-\sqrt{5}}{(\sqrt{6}+\sqrt{5})(\sqrt{6}-\sqrt{5})} \\
&= \frac{\sqrt{6}-\sqrt{5}}{6-5} = \sqrt{6}-\sqrt{5}
\end{aligned}
$$

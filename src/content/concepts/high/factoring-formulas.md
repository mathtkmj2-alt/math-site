---
title: 인수분해 공식
level: high
grade: 공통수학1
category: 다항식
summary: 고등학교에서는 세 항의 완전제곱식, 완전세제곱식, 세제곱의 합과 차의 인수분해가 추가됩니다. 모두 곱셈 공식을 거꾸로 읽은 것입니다.
formula: '\begin{aligned}&a^3 + b^3 = (a+b)(a^2 - ab + b^2) \\ &a^3 - b^3 = (a-b)(a^2 + ab + b^2) \\ &a^3 \pm 3a^2b + 3ab^2 \pm b^3 = (a \pm b)^3 \\ &a^2 + b^2 + c^2 + 2ab + 2bc + 2ca \\ &\quad = (a+b+c)^2\end{aligned}'
formulas:
  - name: 세제곱의 합
    tex: 'a^3 + b^3 = (a+b)(a^2 - ab + b^2)'
  - name: 세제곱의 차
    tex: 'a^3 - b^3 = (a-b)(a^2 + ab + b^2)'
  - name: 완전세제곱식
    tex: 'a^3 \pm 3a^2b + 3ab^2 \pm b^3 = (a \pm b)^3'
    note: '복부호는 같은 순서'
  - name: 세 항의 완전제곱식
    tex: '\begin{aligned}&a^2 + b^2 + c^2 + 2ab + 2bc + 2ca \\ &\quad = (a+b+c)^2\end{aligned}'
points:
  - '중학교 인수분해 공식에 더해지는 세 항의 완전제곱식, 완전세제곱식, 세제곱의 합과 차'
order: 1008
prerequisites: [middle/factorization, high/polynomial-arithmetic]
---

## 공식

중학교에서 배운 인수분해 공식에 다음 공식이 추가됩니다.

**세 항의 완전제곱식**

$$
\begin{aligned}
&a^2 + b^2 + c^2 + 2ab + 2bc + 2ca \\
&= (a+b+c)^2
\end{aligned}
$$

**완전세제곱식**

$$
\begin{aligned}
a^3 + 3a^2b + 3ab^2 + b^3 &= (a+b)^3 \\
a^3 - 3a^2b + 3ab^2 - b^3 &= (a-b)^3
\end{aligned}
$$

**세제곱의 합과 차**

$$
\begin{aligned}
a^3 + b^3 &= (a+b)(a^2 - ab + b^2) \\
a^3 - b^3 &= (a-b)(a^2 + ab + b^2)
\end{aligned}
$$

## 왜 그럴까?

인수분해는 전개의 반대 방향이므로, 우변을 전개해 좌변이 나오면 공식이 맞습니다. 앞의 두 종류는 다항식의 연산에서 배운 곱셈 공식을 거꾸로 읽은 것입니다. 여기서는 세제곱의 합 공식을 **인수분해 방향으로** 직접 만들어 봅니다.

**1단계. 완전세제곱식에서 출발합니다.** $(a+b)^3$의 가운데 두 항을 $3ab$로 묶으면

$$
\begin{aligned}
(a+b)^3 &= a^3 + b^3 + 3a^2b + 3ab^2 \\
&= a^3 + b^3 + 3ab(a+b)
\end{aligned}
$$

**2단계. $a^3 + b^3$에 대해 정리합니다.**

$$
a^3 + b^3 = (a+b)^3 - 3ab(a+b)
$$

**3단계. 공통인수 $a + b$로 묶습니다.**

$$
\begin{aligned}
a^3 + b^3 &= (a+b)\{(a+b)^2 - 3ab\} \\
&= (a+b)(a^2 + 2ab + b^2 - 3ab) \\
&= (a+b)(a^2 - ab + b^2)
\end{aligned}
$$

**4단계. 세제곱의 차.** 위 공식의 $b$ 자리에 $-b$를 넣으면 $(-b)^3 = -b^3$이므로

$$
a^3 - b^3 = (a-b)(a^2 + ab + b^2)
$$

**5단계. 전개로 검산합니다.**

$$
\begin{aligned}
&(a+b)(a^2 - ab + b^2) \\
&= a^3 - a^2b + ab^2 + a^2b - ab^2 + b^3 \\
&= a^3 + b^3
\end{aligned}
$$

> 부호를 기억하는 법: $a^3 \pm b^3$에서 첫 괄호의 부호는 **같고**, 둘째 괄호의 가운데 부호는 **반대**이며, 마지막 $b^2$는 <strong>항상 $+$</strong>입니다.

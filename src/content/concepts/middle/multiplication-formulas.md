---
title: 곱셈 공식
level: middle
grade: 중3
category: 다항식의 곱셈과 인수분해
summary: 자주 나오는 다항식의 곱을 공식으로 정리해 두면 전개가 빨라집니다. 모든 공식은 분배법칙으로 직접 전개해서 얻습니다.
formula: '\begin{aligned}&(a \pm b)^2 = a^2 \pm 2ab + b^2 \\ &(a+b)(a-b) = a^2 - b^2 \\ &(x+a)(x+b) = x^2 + (a+b)x + ab \\ &(ax+b)(cx+d) \\ &\quad = acx^2 + (ad+bc)x + bd\end{aligned}'
formulas:
  - name: 합·차의 제곱
    tex: '(a \pm b)^2 = a^2 \pm 2ab + b^2'
  - name: 합과 차의 곱
    tex: '(a+b)(a-b) = a^2 - b^2'
  - name: x의 계수가 1인 두 일차식의 곱
    tex: '(x+a)(x+b) = x^2 + (a+b)x + ab'
  - name: x의 계수가 1이 아닌 두 일차식의 곱
    tex: '\begin{aligned}&(ax+b)(cx+d) \\ &\quad = acx^2 + (ad+bc)x + bd\end{aligned}'
points:
  - '**전개**: 다항식의 곱을 하나의 다항식으로 풀어 쓰는 것'
  - '모든 공식은 분배법칙으로 각 항을 빠짐없이 곱한 결과'
order: 306
prerequisites: [middle/polynomial-operations]
---

## 공식

$$
\begin{aligned}
(a+b)^2 &= a^2 + 2ab + b^2 \\
(a-b)^2 &= a^2 - 2ab + b^2 \\
(a+b)(a-b) &= a^2 - b^2
\end{aligned}
$$

$$
(x+a)(x+b) = x^2 + (a+b)x + ab
$$

$$
\begin{aligned}
&(ax+b)(cx+d) \\
&= acx^2 + (ad+bc)x + bd
\end{aligned}
$$

이렇게 다항식의 곱을 하나의 다항식으로 풀어 쓰는 것을 **전개**한다고 합니다.

## 유도 과정

모든 공식은 **분배법칙** 하나로 얻습니다. 앞 괄호의 각 항을 뒤 괄호의 각 항에 하나씩 곱한 뒤, 동류항을 모읍니다.

**1단계. $(a+b)^2$.** $(a+b)^2 = (a+b)(a+b)$이므로

$$
\begin{aligned}
(a+b)(a+b) &= a^2 + ab + ba + b^2 \\
&= a^2 + 2ab + b^2
\end{aligned}
$$

$ab$와 $ba$는 같은 항이라서 합치면 $2ab$가 됩니다.

> 넓이로 보기: 한 변이 $a+b$인 정사각형을 가로, 세로 모두 $a$와 $b$로 나누면 넓이 $a^2$인 정사각형, $b^2$인 정사각형, 넓이 $ab$인 직사각형 2개로 나뉩니다.

**2단계. $(a-b)^2$.** 1단계에서 $b$ 대신 $-b$를 넣으면

$$
\begin{aligned}
(a-b)^2 &= a^2 + 2a(-b) + (-b)^2 \\
&= a^2 - 2ab + b^2
\end{aligned}
$$

$(-b)^2 = b^2$이므로 마지막 항의 부호는 $+$입니다.

**3단계. $(a+b)(a-b)$.**

$$
\begin{aligned}
(a+b)(a-b) &= a^2 - ab + ba - b^2 \\
&= a^2 - b^2
\end{aligned}
$$

가운데 두 항 $-ab$와 $+ab$가 서로 지워집니다.

**4단계. $(x+a)(x+b)$.**

$$
\begin{aligned}
(x+a)(x+b) &= x^2 + bx + ax + ab \\
&= x^2 + (a+b)x + ab
\end{aligned}
$$

$x$의 계수는 두 상수의 **합**, 상수항은 두 상수의 **곱**입니다.

**5단계. $(ax+b)(cx+d)$.**

$$
\begin{aligned}
&(ax+b)(cx+d) \\
&= acx^2 + adx + bcx + bd \\
&= acx^2 + (ad+bc)x + bd
\end{aligned}
$$

4단계는 5단계에서 $x$의 계수가 모두 1인 특별한 경우입니다.

## 예시

**예 1.** $(2x - 3)^2$

$$
\begin{aligned}
(2x-3)^2 &= (2x)^2 - 2 \times 2x \times 3 + 3^2 \\
&= 4x^2 - 12x + 9
\end{aligned}
$$

**예 2.** $(x+5)(x-2)$: 두 상수 $5$와 $-2$의 합은 $3$, 곱은 $-10$이므로 $x^2 + 3x - 10$입니다.

**예 3.** $(3x+1)(2x-5)$

$$
\begin{aligned}
&(3x+1)(2x-5) \\
&= 6x^2 + (-15 + 2)x - 5 \\
&= 6x^2 - 13x - 5
\end{aligned}
$$

**예 4. 수의 계산에 활용.** $102 \times 98 = (100+2)(100-2) = 10000 - 4 = 9996$

## 자주 하는 실수

- $(a+b)^2 = a^2 + b^2$이라고 쓰는 실수: 가운데 항 $2ab$를 빠뜨리면 안 됩니다. $a = b = 1$이면 $(1+1)^2 = 4$인데 $1^2 + 1^2 = 2$입니다.
- $(a-b)^2 = a^2 - 2ab - b^2$이라고 쓰는 실수: $(-b)^2$은 양수이므로 $+b^2$입니다.
- $(2x)^2 = 2x^2$이라고 쓰는 실수: 계수도 제곱해서 $4x^2$입니다.

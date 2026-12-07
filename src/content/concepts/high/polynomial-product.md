---
title: 다항식의 곱셈
level: high
grade: 공통수학1
category: 다항식
summary: 단항식의 곱셈은 지수법칙으로 간단히 하고, 다항식의 곱셈은 분배법칙으로 전개한 뒤 동류항끼리 정리합니다. 곱셈에 대해서는 교환·결합·분배법칙이 성립합니다.
formula: '\begin{aligned}&a^m \times a^n = a^{m+n},\ (a^m)^n = a^{mn} \\ &A(B + C) = AB + AC \\ &AB = BA,\ (AB)C = A(BC)\end{aligned}'
formulas:
  - name: 지수법칙 (곱)
    tex: 'a^m \times a^n = a^{m+n}'
    note: '$m$, $n$은 자연수 (아래 지수법칙도 같음)'
  - name: 지수법칙 (나눗셈)
    tex: 'a^m \div a^n = \begin{cases} a^{m-n} & (m > n) \\ 1 & (m = n) \\ \dfrac{1}{a^{n-m}} & (m < n) \end{cases}'
    note: '$a \neq 0$'
  - name: 지수법칙 (거듭제곱)
    tex: '(a^m)^n = a^{mn}'
  - name: 지수법칙 (곱과 몫의 거듭제곱)
    tex: '(ab)^n = a^nb^n, \quad \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}'
    note: '$b \neq 0$'
  - name: 곱셈의 교환법칙
    tex: 'AB = BA'
  - name: 곱셈의 결합법칙
    tex: '(AB)C = A(BC)'
  - name: 분배법칙
    tex: '\begin{aligned}&A(B + C) = AB + AC, \\ &(A + B)C = AC + BC\end{aligned}'
points:
  - '**다항식의 곱셈**: 분배법칙과 지수법칙을 이용하여 식을 전개한 다음 동류항끼리 모아 정리'
  - '**전개**: 몇 개의 다항식의 곱을 하나의 다항식으로 나타내는 것'
  - '$(x+y)(a+b+c) = ax + bx + cx + ay + by + cy$: 앞 식의 각 항을 뒤 식의 각 항에 하나씩 모두 곱함'
  - '결합법칙이 성립하므로 $(AB)C$와 $A(BC)$는 괄호 없이 $ABC$로 씀'
order: 1004
prerequisites: [high/polynomial-arithmetic, middle/exponent-laws, middle/monomial-polynomial-multiplication]
---

## 개념

**단항식의 곱셈**은 계수끼리, 같은 문자끼리 곱하고 지수법칙으로 간단히 합니다.

**다항식의 곱셈**은 분배법칙으로 괄호를 풀어 모든 항의 곱을 만든 뒤 동류항끼리 모읍니다. 항이 $m$개인 다항식과 항이 $n$개인 다항식을 곱하면, 정리하기 전에는 $mn$개의 항이 생깁니다.

## 왜 그럴까?

**지수법칙.** $a^m$은 $a$를 $m$번 곱한 것이므로 $a^m \times a^n$은 $a$를 $m + n$번 곱한 것입니다. $(a^m)^n$은 $a^m$을 $n$번 곱한 것이므로 $a$를 $mn$번 곱한 것입니다.

**전개.** $(x + y)(a + b + c)$에서 $a + b + c$를 한 덩어리 $M$으로 보면 분배법칙에 의해

$$
\begin{aligned}
(x + y)M &= xM + yM \\
&= x(a + b + c) + y(a + b + c)
\end{aligned}
$$

이고, 한 번 더 분배법칙을 쓰면 $ax + bx + cx + ay + by + cy$가 됩니다.

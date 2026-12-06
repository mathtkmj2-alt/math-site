---
title: 지수법칙 (지수의 합과 곱)
level: middle
grade: 중2
category: 수와 식
summary: 밑이 같은 거듭제곱끼리 곱하면 지수끼리 더하고(aᵐ×aⁿ=aᵐ⁺ⁿ), 거듭제곱을 다시 거듭제곱하면 지수끼리 곱합니다((aᵐ)ⁿ=aᵐⁿ).
formula: '\begin{aligned}&a^m \times a^n = a^{m+n} \\ &(a^m)^n = a^{mn}\end{aligned}'
formulas:
  - name: 지수법칙 ⑴ 지수의 합
    tex: 'a^m \times a^n = a^{m+n}'
    note: '$m$, $n$은 자연수. 밑이 같을 때만 성립'
  - name: 지수법칙 ⑵ 지수의 곱
    tex: '(a^m)^n = a^{mn}'
    note: '$m$, $n$은 자연수'
  - name: 예
    tex: 'x^4 \times y^3 \times x^2 = x^{4+2}y^3 = x^6y^3'
  - name: 예
    tex: '(y^4)^3 = y^{4 \times 3} = y^{12}'
points:
  - '**거듭제곱**: 같은 수나 문자를 거듭하여 곱한 것 ($\underbrace{a \times a \times \cdots \times a}_{n\text{개}} = a^n$)'
  - '**밑**: 거듭제곱에서 거듭하여 곱한 수나 문자, **지수**: 거듭하여 곱한 횟수'
  - '$a^1$은 지수 $1$을 생략하여 $a$로 씀'
  - '밑이 다른 거듭제곱의 곱은 밑이 같은 것끼리 모아서 간단히 함'
order: 310
prerequisites: [middle/powers]
---

## 개념

$a$를 $n$번 곱한 것을 $a^n$으로 쓰고 **거듭제곱**이라고 합니다. 이때 $a$는 **밑**, $n$은 **지수**입니다.

$m$, $n$이 자연수일 때

- **지수의 합**: $a^m \times a^n = a^{m+n}$ (밑이 같은 거듭제곱의 곱셈)
- **지수의 곱**: $(a^m)^n = a^{mn}$ (거듭제곱의 거듭제곱)

나눗셈은 [지수법칙 (지수의 차)](../exponent-law-quotient/), 곱과 분수의 거듭제곱은 [지수법칙 (지수의 분배)](../exponent-law-distribution/)을 보세요.

## 유도 과정

**⑴ 지수의 합.** $a^m$은 $a$가 $m$개, $a^n$은 $a$가 $n$개 곱해진 것이므로 둘을 곱하면 $a$가 모두 $m+n$개 곱해집니다.

$$
\begin{aligned}
a^4 \times a^2 &= (a \times a \times a \times a) \times (a \times a) \\
&= a^6 = a^{4+2}
\end{aligned}
$$

**⑵ 지수의 곱.** $(a^m)^n$은 $a^m$을 $n$번 곱한 것이므로 ⑴에 따라 지수 $m$을 $n$번 더하게 되어 지수는 $mn$입니다.

$$
(a^4)^3 = a^4 \times a^4 \times a^4 = a^{4+4+4} = a^{4 \times 3}
$$

> 참고: 고등학교에서는 지수를 정수·유리수·실수까지 넓혀도 같은 법칙이 성립함을 배웁니다. [지수의 확장](../../high/exponent-extension/)

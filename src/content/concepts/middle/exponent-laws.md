---
title: 지수법칙
level: middle
grade: 중2
category: 수와 식
summary: 같은 수를 여러 번 곱한 거듭제곱끼리 곱하거나 나눌 때 지수를 더하고 빼는 규칙입니다. 곱해진 개수를 세어 보면 모두 설명됩니다.
formula: '\begin{aligned}&a^m \times a^n = a^{m+n}, \quad (a^m)^n = a^{mn} \\ &a^m \div a^n = \begin{cases} a^{m-n} & (m > n) \\ 1 & (m = n) \\ \dfrac{1}{a^{n-m}} & (m < n) \end{cases} \\ &(ab)^n = a^n b^n,\ \left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}\end{aligned}'
formulas:
  - name: 거듭제곱의 곱셈
    tex: 'a^m \times a^n = a^{m+n}'
  - name: 거듭제곱의 거듭제곱
    tex: '(a^m)^n = a^{mn}'
  - name: 거듭제곱의 나눗셈
    tex: 'a^m \div a^n = \begin{cases} a^{m-n} & (m > n) \\ 1 & (m = n) \\ \dfrac{1}{a^{n-m}} & (m < n) \end{cases}'
    note: '$a \neq 0$'
  - name: 곱의 거듭제곱
    tex: '(ab)^n = a^n b^n'
  - name: 분수의 거듭제곱
    tex: '\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}'
    note: '$b \neq 0$'
points:
  - '**거듭제곱** $a^m$: $a$를 $m$번 곱한 수. $a$는 **밑**, $m$은 **지수**'
  - '모든 공식에서 $m$, $n$은 자연수'
order: 202
prerequisites: [middle/prime-factorization]
---

## 공식

$m$, $n$이 자연수일 때 다음이 성립합니다.

1. $a^m \times a^n = a^{m+n}$
2. $(a^m)^n = a^{mn}$
3. $a \neq 0$일 때

$$
a^m \div a^n =
\begin{cases}
a^{m-n} & (m > n) \\
1 & (m = n) \\
\dfrac{1}{a^{n-m}} & (m < n)
\end{cases}
$$

4. $(ab)^n = a^n b^n$, $\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}$ (단, $b \neq 0$)

여기서 $a^m$은 $a$를 $m$번 곱한 수이고, $a$를 **밑**, $m$을 **지수**라고 합니다.

## 왜 그럴까?

모든 법칙은 "$a$가 몇 번 곱해졌는지" 세어 보면 나옵니다.

**1단계. 곱셈** $a^m \times a^n$은 $a$를 $m$번 곱한 것에 다시 $a$를 $n$번 곱한 것이므로, $a$를 모두 $m+n$번 곱한 것입니다.

$$
a^3 \times a^2 = (a \times a \times a) \times (a \times a) = a^5
$$

**2단계. 거듭제곱의 거듭제곱** $(a^m)^n$은 $a^m$을 $n$번 곱한 것입니다. 1단계에 따라 지수 $m$을 $n$번 더하게 되므로 지수는 $m \times n$입니다.

$$
(a^2)^3 = a^2 \times a^2 \times a^2 = a^{2+2+2} = a^6
$$

**3단계. 나눗셈** $a^m \div a^n = \dfrac{a^m}{a^n}$에서 분자에 $a$가 $m$개, 분모에 $a$가 $n$개 있습니다. $a \neq 0$이므로 분자와 분모의 $a$를 하나씩 짝지어 약분할 수 있습니다.

- $m > n$이면 분자에 $a$가 $m-n$개 남습니다: $\dfrac{a^5}{a^2} = a^3$
- $m = n$이면 모두 약분되어 $1$이 됩니다: $\dfrac{a^3}{a^3} = 1$
- $m < n$이면 분모에 $a$가 $n-m$개 남습니다: $\dfrac{a^2}{a^5} = \dfrac{1}{a^3}$

$a = 0$이면 $0$으로 나누게 되므로 이 법칙은 $a \neq 0$일 때만 씁니다.

**4단계. 곱의 거듭제곱** $(ab)^n$은 $ab$를 $n$번 곱한 것입니다. 곱셈은 순서를 바꾸어도 되므로 $a$끼리, $b$끼리 모으면 $a^n b^n$이 됩니다.

$$
(ab)^3 = ab \times ab \times ab = a^3 b^3
$$

분수도 마찬가지로 분자끼리, 분모끼리 곱하면 $\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}$입니다.

## 예시

**예 1.** $2^3 \times 2^4 = 2^7 = 128$. 검산: $8 \times 16 = 128$

**예 2.** $(2^3)^2 = 2^6 = 64$. 검산: $8^2 = 64$

**예 3.** $x^7 \div x^3 \div x^2 = x^{7-3-2} = x^2$ (단, $x \neq 0$)

**예 4.** $(-2a^2b)^3 = (-2)^3 \times (a^2)^3 \times b^3 = -8a^6b^3$

**예 5.** $2^3 \times 3^3 = (2 \times 3)^3 = 6^3 = 216$. 검산: $8 \times 27 = 216$

## 자주 하는 실수

- $a^2 \times a^3 = a^6$ (×) → 지수를 **더해서** $a^5$입니다. 지수를 곱하는 것은 $(a^2)^3$일 때입니다.
- $a^6 \div a^2 = a^3$ (×) → 지수를 **빼서** $a^4$입니다.
- $2^3 + 2^3 = 2^6$ (×) → 덧셈에는 지수법칙이 없습니다. $2^3 + 2^3 = 2 \times 2^3 = 2^4$입니다.
- $(-a)^2$과 $-a^2$은 다릅니다. $(-3)^2 = 9$, $-3^2 = -9$입니다.
- $(2a)^3 = 2a^3$ (×) → 계수에도 지수를 적용해 $8a^3$입니다.

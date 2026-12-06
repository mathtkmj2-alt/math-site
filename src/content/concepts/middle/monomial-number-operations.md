---
title: 단항식과 수의 곱셈과 나눗셈
level: middle
grade: 중1
category: 문자와 식
summary: 단항식과 수의 곱셈은 수끼리 곱한 뒤 문자 앞에 씁니다. 단항식을 수로 나눌 때는 분수 꼴로 고치거나 나누는 수의 역수를 곱합니다.
formula: '\begin{aligned}&ax \times b = abx \\ &ax \div b = ax \times \dfrac{1}{b} = \dfrac{a}{b}x\end{aligned}'
formulas:
  - name: (단항식)×(수), (수)×(단항식)
    tex: 'ax \times b = b \times ax = abx'
  - name: (단항식)÷(수) — 분수 꼴
    tex: 'ax \div b = \dfrac{ax}{b} = \dfrac{a}{b}x'
    note: '$b \neq 0$'
  - name: (단항식)÷(수) — 역수의 곱셈
    tex: 'ax \div \dfrac{c}{d} = ax \times \dfrac{d}{c} = \dfrac{ad}{c}x'
    note: '$c \neq 0$, $d \neq 0$'
  - name: 예
    tex: '6x \div \left(-\dfrac{3}{4}\right) = 6x \times \left(-\dfrac{4}{3}\right) = -8x'
points:
  - '곱셈: 곱셈의 **교환법칙**, **결합법칙**으로 수끼리 모아 곱한 뒤 수를 문자 앞에 씀'
  - '나눗셈: 분수 꼴로 고치거나, 나누는 수의 **역수**를 곱함 (나누는 수가 분수이면 역수의 곱셈이 편함)'
order: 135
prerequisites: [middle/degree-linear-expression]
---

## 개념

**곱셈.** 수끼리 곱한 뒤 수를 문자 앞에 씁니다.

**나눗셈.** 분수 꼴로 고치거나, 나누는 수의 역수를 곱하여 계산합니다.

## 유도 과정

**곱셈.** 생략된 곱셈 기호를 살리고, 교환법칙과 결합법칙으로 수끼리 모읍니다.

$$
\begin{aligned}
(-3y) \times 5 &= (-3) \times y \times 5 \\
&= (-3) \times 5 \times y \quad (\text{교환법칙}) \\
&= \{(-3) \times 5\} \times y \quad (\text{결합법칙}) \\
&= -15y
\end{aligned}
$$

**나눗셈.** 나눗셈은 역수의 곱셈과 같으므로

$$
\begin{aligned}
12a \div 8 &= \frac{12a}{8} = \frac{3}{2}a \\
10b \div \frac{5}{2} &= 10b \times \frac{2}{5} = 4b
\end{aligned}
$$

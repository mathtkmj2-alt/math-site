---
title: 곱셈 기호와 나눗셈 기호의 생략
level: middle
grade: 중1
category: 문자와 식
summary: 문자를 사용한 식에서는 곱셈 기호 ×와 나눗셈 기호 ÷를 생략해 간단히 씁니다. 수는 문자 앞에, 문자는 알파벳 순서로, 같은 문자의 곱은 거듭제곱으로, 나눗셈은 분수 꼴로 나타냅니다.
formula: '\begin{aligned}&a \times 3 = 3a,\quad b \times a = ab \\ &a \times a = a^2,\quad a \div 3 = \dfrac{a}{3}\end{aligned}'
formulas:
  - name: 수와 문자의 곱
    tex: 'a \times 3 = 3a'
    note: '수는 문자 앞에 씀'
  - name: 1 또는 −1과 문자의 곱
    tex: '1 \times a = a,\quad (-1) \times a = -a'
    note: '1은 생략. 단, $0.1 \times a = 0.1a$ (소수의 1은 생략하지 않음)'
  - name: 문자끼리의 곱
    tex: 'c \times a \times b = abc'
    note: '보통 알파벳 순서로 씀'
  - name: 같은 문자의 곱
    tex: 'a \times a = a^2,\quad x \times x \times x = x^3'
    note: '거듭제곱 꼴로 나타냄'
  - name: 수와 괄호가 있는 식의 곱
    tex: '(a+b) \times 5 = 5(a+b)'
    note: '수는 괄호 앞에 씀'
  - name: 나눗셈 기호의 생략 (분수 꼴)
    tex: 'a \div b = \dfrac{a}{b}'
    note: '$b \neq 0$'
  - name: 나눗셈 기호의 생략 (역수의 곱셈)
    tex: 'a \div 3 = a \times \dfrac{1}{3} = \dfrac{1}{3}a'
points:
  - '곱셈 기호 생략 순서: **수 → 문자(알파벳 순)**, 같은 문자는 거듭제곱'
  - '$1$, $-1$과 문자의 곱에서 1을 생략. 소수 $0.1$, $0.01$ 등의 1은 생략하지 않음'
  - '나눗셈 기호는 분수 꼴로 쓰거나, 나누는 수의 **역수를 곱한 뒤** 곱셈 기호를 생략'
  - '$a \div 1 = a$, $a \div (-1) = -a$'
order: 130
prerequisites: [middle/mixed-operations]
---

## 개념

문자를 사용한 식에서는 곱셈 기호 $\times$와 나눗셈 기호 $\div$를 생략하여 간단히 나타냅니다.

**곱셈 기호를 생략하는 약속**

1. 수와 문자의 곱에서 수는 문자 앞에 씁니다. $y \times 6 = 6y$
2. 1 또는 $-1$과 문자의 곱에서 1은 생략합니다. $1 \times x = x$, $(-1) \times y = -y$
3. 문자끼리의 곱은 보통 알파벳 순서로 씁니다. $y \times x = xy$
4. 같은 문자의 곱은 거듭제곱 꼴로 씁니다. $b \times b \times b = b^3$
5. 수와 괄호가 있는 식의 곱에서 수는 괄호 앞에 씁니다. $(x - 2) \times 4 = 4(x-2)$

**나눗셈 기호를 생략하는 방법**

- 방법 1: 분수 꼴로 나타냅니다. $x \div 7 = \dfrac{x}{7}$
- 방법 2: 역수의 곱셈으로 바꾼 뒤 곱셈 기호를 생략합니다. $x \div 7 = x \times \dfrac{1}{7} = \dfrac{1}{7}x$

## 유도 과정

나눗셈은 나누는 수의 역수를 곱하는 것과 같으므로 두 방법의 결과는 같습니다.

$$
\begin{aligned}
x \div (-4) &= x \times \left(-\frac{1}{4}\right) \\
&= -\frac{1}{4}x = -\frac{x}{4}
\end{aligned}
$$

같은 이유로 $a \div 1 = \dfrac{a}{1} = a$, $a \div (-1) = \dfrac{a}{-1} = -a$입니다.

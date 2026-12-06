---
title: 일차식과 수의 곱셈과 나눗셈
level: middle
grade: 중1
category: 문자와 식
summary: 일차식과 수의 곱셈은 분배법칙을 이용하여 일차식의 각 항에 수를 곱합니다. 일차식을 수로 나눌 때는 나누는 수의 역수를 곱하거나 분수 꼴로 고칩니다.
formula: '\begin{aligned}&k(ax + b) = kax + kb \\ &(ax + b) \div k = \dfrac{a}{k}x + \dfrac{b}{k}\ (k \neq 0)\end{aligned}'
formulas:
  - name: 분배법칙
    tex: '\begin{aligned}&a(b + c) = ab + ac \\ &(a + b)c = ac + bc\end{aligned}'
  - name: (수)×(일차식), (일차식)×(수)
    tex: 'k(ax + b) = (ax + b)k = kax + kb'
  - name: (일차식)÷(수)
    tex: '(ax + b) \div k = (ax + b) \times \dfrac{1}{k} = \dfrac{a}{k}x + \dfrac{b}{k}'
    note: '$k \neq 0$. 나누는 수가 정수이면 $\dfrac{ax + b}{k}$처럼 분수 꼴로 고쳐도 됨'
  - name: 곱셈의 교환법칙
    tex: 'a \times b = b \times a'
  - name: 곱셈의 결합법칙
    tex: '(a \times b) \times c = a \times (b \times c)'
points:
  - '수를 일차식의 **모든 항**에 곱함'
  - '괄호 앞의 $-$는 $-1$이 곱해진 것: $-(ax + b) = -ax - b$'
  - '분배법칙을 거꾸로 쓰면 $ab + ac = a(b + c)$, $ac + bc = (a + b)c$'
order: 136
prerequisites: [middle/monomial-number-operations]
---

## 개념

- **(수) × (일차식)**: 분배법칙을 이용하여 일차식의 각 항에 수를 곱합니다.
- **(일차식) ÷ (수)**: 나누는 수의 역수를 곱하여 곱셈으로 바꾼 뒤 분배법칙을 씁니다.

## 유도 과정

**곱셈.** 분배법칙으로 괄호 안의 두 항에 각각 곱합니다.

$$
\begin{aligned}
-4(2x - 3) &= (-4) \times 2x + (-4) \times (-3) \\
&= -8x + 12
\end{aligned}
$$

**나눗셈.** 역수를 곱하면 곱셈과 같은 방법으로 계산할 수 있습니다.

$$
\begin{aligned}
(6x + 9) \div \left(-\frac{3}{2}\right) &= (6x + 9) \times \left(-\frac{2}{3}\right) \\
&= -4x - 6
\end{aligned}
$$

나누는 수가 정수이면 분수 꼴로 고쳐 각 항을 나누어도 됩니다.

$$
(10x - 4) \div 2 = \frac{10x}{2} - \frac{4}{2} = 5x - 2
$$

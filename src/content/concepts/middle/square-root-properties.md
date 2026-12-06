---
title: 제곱근의 성질
level: middle
grade: 중3
category: 실수와 그 계산
summary: 양수 a에 대하여 (√a)²=a, √(a²)=a입니다. 근호 안이 문자나 식의 제곱이면 먼저 그 부호를 확인해서, 0 이상이면 그대로, 음수이면 부호를 바꿔 근호를 풉니다.
formula: '\begin{aligned}&(\sqrt{a})^2 = (-\sqrt{a})^2 = a \\ &\sqrt{a^2} = \sqrt{(-a)^2} = a \quad (a > 0) \\ &\sqrt{A^2} = |A|\end{aligned}'
formulas:
  - name: 제곱근을 제곱하기
    tex: '(\sqrt{a})^2 = a, \quad (-\sqrt{a})^2 = a'
    note: '$a > 0$'
  - name: 제곱인 수의 제곱근
    tex: '\sqrt{a^2} = a, \quad \sqrt{(-a)^2} = a'
    note: '$a > 0$'
  - name: 근호 안이 문자일 때
    tex: '\sqrt{A^2} = |A| = \begin{cases} A & (A \ge 0) \\ -A & (A < 0) \end{cases}'
  - name: 근호 안이 식일 때
    tex: '\sqrt{(a-b)^2} = \begin{cases} a-b & (a \ge b) \\ -a+b & (a < b) \end{cases}'
points:
  - '$\sqrt{(\text{양수})^2} = (\text{양수})$, $\sqrt{(\text{음수})^2} = -(\text{음수})$: 결과는 항상 0 이상'
  - '근호 안이 문자나 식이면 **먼저 부호를 판단**한 뒤 근호를 풂'
  - '예) $a < 0$이면 $\sqrt{(3a)^2} = -3a$, $\sqrt{(-3a)^2} = -3a$'
order: 302
prerequisites: [middle/square-roots, middle/absolute-value]
---

## 개념

$\sqrt{a}$는 제곱해서 $a$가 되는 **양수**이므로 ($a > 0$)

$$
(\sqrt{a})^2 = a, \qquad (-\sqrt{a})^2 = a
$$

입니다. 또 $a^2$과 $(-a)^2$은 모두 $a^2$이고, 그 양의 제곱근은 $a$이므로 $\sqrt{a^2} = \sqrt{(-a)^2} = a$입니다.

근호 안이 문자 $A$의 제곱일 때는 $A$의 부호에 따라

$$
\sqrt{A^2} = \begin{cases} A & (A \ge 0) \\ -A & (A < 0) \end{cases}
$$

입니다. 즉 $\sqrt{A^2} = |A|$입니다.

## 왜 그럴까?

$\sqrt{A^2}$는 제곱해서 $A^2$이 되는 수 $A$, $-A$ 중 **0 이상인 것**입니다.

1. $A \ge 0$이면 $A$가 0 이상이므로 $\sqrt{A^2} = A$
2. $A < 0$이면 $-A$가 양수이므로 $\sqrt{A^2} = -A$

예를 들어 $x < 2$일 때 $x - 2 < 0$이므로 $\sqrt{(x-2)^2} = -(x-2) = -x + 2$입니다.

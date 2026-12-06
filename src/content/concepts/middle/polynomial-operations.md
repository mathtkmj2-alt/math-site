---
title: 다항식의 덧셈과 뺄셈
level: middle
grade: 중2
category: 수와 식
summary: 다항식의 덧셈은 괄호를 풀고 동류항끼리 모아 계산하고, 뺄셈은 빼는 식의 각 항의 부호를 바꾸어 더합니다. 괄호가 여러 겹이면 소괄호, 중괄호, 대괄호 순서로 풀고, 계수가 분수이면 통분합니다.
formula: '\begin{aligned}&A + (B - C) = A + B - C \\ &A - (B - C) = A - B + C\end{aligned}'
formulas:
  - name: 다항식의 덧셈
    tex: 'A + (B - C) = A + B - C'
    note: '괄호를 풀고 동류항끼리 모아 계산'
  - name: 다항식의 뺄셈
    tex: 'A - (B - C) = A - B + C'
    note: '빼는 식의 각 항의 부호를 바꾸어 더함'
  - name: 예 (뺄셈)
    tex: '\begin{aligned}&(2a - 5b) - (4a - 3b) \\ &= 2a - 5b - 4a + 3b = -2a - 2b\end{aligned}'
  - name: 예 (계수가 분수)
    tex: '\begin{aligned}&\dfrac{x + y}{2} - \dfrac{x - 2y}{3} \\ &= \dfrac{3(x + y) - 2(x - 2y)}{6} = \dfrac{x + 7y}{6}\end{aligned}'
points:
  - '**다항식**: 하나의 항이나 여러 개의 항의 합으로 이루어진 식'
  - '**동류항**: 문자와 차수가 모두 같은 항'
  - '**여러 가지 괄호**: $(\ )$ → $\{\ \}$ → $[\ ]$의 순서로 풀어 계산'
  - '**계수가 분수**이면 분모의 최소공배수로 통분하여 간단히 함'
  - '괄호 앞의 부호가 $-$이면 괄호를 풀 때 괄호 안 각 항의 부호가 반대가 됨'
order: 320
prerequisites: [middle/linear-expressions, middle/like-terms]
---

## 개념

- **덧셈**: 괄호를 풀고 동류항끼리 모아서 간단히 합니다.
- **뺄셈**: 빼는 식의 각 항의 부호를 바꾸어 더합니다.
- **괄호가 여러 겹**: 소괄호 $(\ )$, 중괄호 $\{\ \}$, 대괄호 $[\ ]$의 순서로 풉니다.
- **계수가 분수**: 분모의 최소공배수로 통분한 뒤 분자의 괄호를 풀고 동류항끼리 계산합니다.

동류항을 세로로 맞추어 놓고 계산해도 됩니다.

## 유도 과정

**1단계. 뺄셈은 부호를 바꾸어 더하기.** $-(B - C)$는 $(-1) \times (B - C)$이므로 [분배법칙](../distributive-law/)으로 $-B + C$가 됩니다.

$$
\begin{aligned}
&(2a - 5b) - (4a - 3b) \\
&= 2a - 5b - 4a + 3b \\
&= (2 - 4)a + (-5 + 3)b = -2a - 2b
\end{aligned}
$$

**2단계. 여러 겹의 괄호는 안쪽부터.**

$$
\begin{aligned}
&3x - [y - \{2x - (x - 4y)\}] \\
&= 3x - [y - \{2x - x + 4y\}] \\
&= 3x - [y - x - 4y] \\
&= 3x - (-x - 3y) = 4x + 3y
\end{aligned}
$$

**3단계. 계수가 분수이면 통분.** 분모 2와 3의 최소공배수 6으로 통분합니다.

$$
\begin{aligned}
\frac{x + y}{2} - \frac{x - 2y}{3} &= \frac{3(x + y) - 2(x - 2y)}{6} \\
&= \frac{3x + 3y - 2x + 4y}{6} \\
&= \frac{x + 7y}{6}
\end{aligned}
$$

항이 이차식인 경우는 [이차식의 덧셈과 뺄셈](../quadratic-expression-addition/)을 보세요.

---
title: 일차식의 덧셈과 뺄셈
level: middle
grade: 중1
category: 문자와 식
summary: 일차식의 덧셈과 뺄셈은 분배법칙으로 괄호를 푼 뒤 동류항끼리 모아 계산합니다. 계수가 분수인 식은 분모의 최소공배수로 통분한 다음 계산합니다.
formula: '\begin{aligned}&(ax + b) + (cx + d) = (a + c)x + (b + d) \\ &(ax + b) - (cx + d) = (a - c)x + (b - d)\end{aligned}'
formulas:
  - name: 일차식의 덧셈
    tex: '(ax + b) + (cx + d) = (a + c)x + (b + d)'
  - name: 일차식의 뺄셈
    tex: '(ax + b) - (cx + d) = (a - c)x + (b - d)'
  - name: 괄호 풀기
    tex: '\begin{aligned}&+(A + B) = A + B \\ &-(A + B) = -A - B\end{aligned}'
    note: '괄호 앞이 $+$이면 부호 그대로, $-$이면 괄호 안 모든 항의 부호를 반대로'
  - name: 예 (계수가 분수인 식)
    tex: '\begin{aligned}\frac{x + 1}{3} - \frac{x - 2}{4} &= \frac{4(x + 1) - 3(x - 2)}{12} \\ &= \frac{x + 10}{12}\end{aligned}'
points:
  - '계산 순서: ① 분배법칙으로 괄호 풀기 → ② 동류항끼리 모으기 → ③ 동류항끼리 계산하여 정리'
  - '계수가 분수인 일차식은 분모의 **최소공배수로 통분**한 다음 동류항끼리 계산'
  - '통분할 때 분자는 괄호로 묶어서 곱함'
order: 138
prerequisites: [middle/like-terms]
---

## 개념

일차식의 덧셈과 뺄셈은 다음 순서로 계산합니다.

1. 괄호가 있으면 분배법칙을 이용하여 괄호를 풉니다.
2. 동류항끼리 모읍니다.
3. 동류항끼리 계산하여 정리합니다.

계수가 분수인 일차식의 덧셈과 뺄셈은 분모의 최소공배수로 통분한 다음 같은 방법으로 계산합니다.

## 유도 과정

**덧셈과 뺄셈.** 괄호 앞의 $-$는 괄호 안의 모든 항에 $-1$을 곱하는 것이므로 부호가 모두 바뀝니다.

$$
\begin{aligned}
(5x - 2) - (2x - 7) &= 5x - 2 - 2x + 7 \\
&= 5x - 2x - 2 + 7 \\
&= 3x + 5
\end{aligned}
$$

**계수가 분수인 식.** 분모 3과 4의 최소공배수 12로 통분하고, 분자의 일차식은 괄호로 묶은 채 곱합니다.

$$
\begin{aligned}
\frac{x + 1}{3} - \frac{x - 2}{4} &= \frac{4(x + 1)}{12} - \frac{3(x - 2)}{12} \\
&= \frac{4x + 4 - 3x + 6}{12} \\
&= \frac{x + 10}{12}
\end{aligned}
$$

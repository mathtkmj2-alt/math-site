---
title: 이차식의 덧셈과 뺄셈
level: middle
grade: 중2
category: 수와 식
summary: 다항식의 각 항의 차수 중 가장 높은 차수가 2인 다항식을 이차식이라 합니다. 이차식의 덧셈과 뺄셈도 괄호를 풀고 동류항끼리 모아 계산합니다.
formula: '\begin{aligned}&(ax^2 + bx + c) \pm (px^2 + qx + r) \\ &= (a \pm p)x^2 + (b \pm q)x + (c \pm r)\end{aligned}'
formulas:
  - name: 이차식 (일반형)
    tex: 'ax^2 + bx + c\quad (a \neq 0)'
    note: '$a$, $b$, $c$는 상수'
  - name: 이차식의 덧셈
    tex: '\begin{aligned}&(ax^2 + bx + c) + (px^2 + qx + r) \\ &= (a + p)x^2 + (b + q)x + (c + r)\end{aligned}'
  - name: 이차식의 뺄셈
    tex: '\begin{aligned}&(ax^2 + bx + c) - (px^2 + qx + r) \\ &= (a - p)x^2 + (b - q)x + (c - r)\end{aligned}'
  - name: 예
    tex: '\begin{aligned}&(4x^2 - x + 2) - (x^2 - 3x + 5) \\ &= 3x^2 + 2x - 3\end{aligned}'
points:
  - '**이차식**: 다항식의 각 항의 차수 중 가장 높은 차수가 $2$인 다항식'
  - '$x^2$항, $x$항, 상수항끼리 각각 동류항'
  - '$x^2$과 $x$는 차수가 다르므로 동류항이 아님'
  - '뺄셈은 빼는 식의 각 항의 부호를 바꾸어 더함'
order: 321
prerequisites: [middle/polynomial-operations]
---

## 개념

$3x^2 - x + 1$처럼 다항식의 각 항의 차수 중 가장 높은 차수가 2인 다항식을 **이차식**이라고 합니다. 여기서 $3x^2$은 이차항, $-x$는 일차항, $1$은 상수항입니다.

이차식의 덧셈과 뺄셈도 [다항식의 덧셈과 뺄셈](../polynomial-operations/)과 같이 괄호를 풀고 동류항끼리 모아 계산합니다. 차수가 같은 항끼리만 동류항이므로 $x^2$항, $x$항, 상수항을 각각 따로 계산합니다.

## 유도 과정

**1단계.** 빼는 식의 각 항의 부호를 바꾸어 괄호를 풉니다.

$$
\begin{aligned}
&(4x^2 - x + 2) - (x^2 - 3x + 5) \\
&= 4x^2 - x + 2 - x^2 + 3x - 5
\end{aligned}
$$

**2단계.** 동류항끼리 모아 계산합니다.

$$
\begin{aligned}
&= (4 - 1)x^2 + (-1 + 3)x + (2 - 5) \\
&= 3x^2 + 2x - 3
\end{aligned}
$$

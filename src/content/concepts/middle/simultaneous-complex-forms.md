---
title: 여러 가지 연립방정식의 풀이
level: middle
grade: 중2
category: 연립일차방정식
summary: 괄호가 있으면 괄호를 풀어 정리하고, 계수가 소수나 분수이면 양변에 적당한 수를 곱해 정수로 바꾼 뒤 풉니다. A = B = C 꼴은 두 식을 골라 연립방정식으로 만듭니다.
formula: '\begin{aligned}&A = B = C \Rightarrow \begin{cases} A = B \\ A = C \end{cases},\ \begin{cases} A = B \\ B = C \end{cases},\ \begin{cases} A = C \\ B = C \end{cases}\end{aligned}'
formulas:
  - name: 괄호가 있는 연립방정식
    tex: 'k(x + y) = kx + ky'
    note: '분배법칙으로 괄호를 풀고 동류항끼리 정리한 후 풂'
  - name: 계수가 소수인 연립방정식
    tex: '\text{양변에 } 10,\ 100,\ 1000,\ \cdots \text{을 곱함}'
  - name: 계수가 분수인 연립방정식
    tex: '\text{양변에 분모의 최소공배수를 곱함}'
  - name: '$A = B = C$ 꼴의 방정식'
    tex: '\begin{cases} A = B \\ A = C \end{cases},\ \begin{cases} A = B \\ B = C \end{cases},\ \begin{cases} A = C \\ B = C \end{cases}'
    note: '세 가지 중 가장 간단한 것을 골라 풂'
points:
  - '**괄호가 있는 경우**: 분배법칙을 이용하여 괄호를 풀고 동류항끼리 간단히 정리한 후 풂'
  - '**계수가 소수인 경우**: 양변에 $10$, $100$, $1000$, $\cdots$ 중 알맞은 수를 곱하여 계수를 정수로 바꾼 후 풂'
  - '**계수가 분수인 경우**: 양변에 분모의 최소공배수를 곱하여 계수를 정수로 바꾼 후 풂'
  - '**$A = B = C$ 꼴**: 세 연립방정식 중 가장 간단한 것을 선택하여 풂 (어느 것을 골라도 해는 같음)'
  - '정리한 뒤에는 대입법 또는 가감법으로 풂'
order: 364
prerequisites: [middle/simultaneous-elimination, middle/simultaneous-substitution, middle/distributive-law]
---

## 개념

식의 모양이 복잡해도, 등식의 성질과 분배법칙으로 $ax + by = c$ 꼴로 정리하면 [가감법](../simultaneous-elimination/)이나 [대입법](../simultaneous-substitution/)으로 풀 수 있습니다.

## 정리하는 방법

**괄호.** $3(x + y) - 2y = 10$은 괄호를 풀면 $3x + 3y - 2y = 10$, 즉 $3x + y = 10$입니다.

**소수 계수.** $0.3x - 0.25y = 1$은 소수점 아래 자리가 가장 긴 $0.25$에 맞추어 양변에 $100$을 곱하면 $30x - 25y = 100$입니다. 모든 항에 곱해야 하므로 우변의 $1$도 $100$이 됩니다.

**분수 계수.** $\dfrac{x}{4} + \dfrac{y}{6} = 1$은 분모 $4$, $6$의 최소공배수 $12$를 양변에 곱하면 $3x + 2y = 12$입니다.

## A = B = C 꼴은 왜 두 식만 고를까?

$A = B = C$는 "$A = B$이고 $B = C$"라는 뜻입니다. 이때 $A = C$도 저절로 성립하므로, 세 등식 중 어느 두 개를 골라도 나머지 하나가 따라 나옵니다. 그래서 세 연립방정식은 해가 모두 같고, 계산이 가장 쉬운 쌍을 고르면 됩니다. 특히 $C$가 상수이면 $\begin{cases} A = C \\ B = C \end{cases}$가 가장 간단합니다.

예를 들어 $2x + y = x - y = 3$은

$$
\begin{cases}
2x + y = 3 \\
x - y = 3
\end{cases}
$$

을 풀어(변끼리 더하면 $3x = 6$) $x = 2$, $y = -1$을 얻습니다.

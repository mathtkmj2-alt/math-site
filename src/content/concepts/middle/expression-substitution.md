---
title: 식의 대입
level: middle
grade: 중2
category: 수와 식
summary: 주어진 식의 문자에 그 문자를 나타내는 다른 식을 넣는 것을 식의 대입이라 합니다. 대입하는 식은 반드시 괄호로 묶어서 넣습니다.
formula: '\begin{aligned}&y = x - 1\text{일 때} \\ &3x + 2y = 3x + 2(x - 1) = 5x - 2\end{aligned}'
formulas:
  - name: 식의 대입
    tex: '\begin{aligned}&y = x - 1\text{일 때} \\ &3x + 2y = 3x + 2(x - 1) = 5x - 2\end{aligned}'
    note: '$y$ 자리에 $x - 1$을 괄호로 묶어 넣고 정리'
points:
  - '**식의 대입**: 주어진 식의 문자에 그 문자를 나타내는 다른 식을 대입하는 것'
  - '대입하는 식은 **반드시 괄호로 묶어서** 대입'
  - '대입한 뒤 괄호를 풀고 동류항끼리 정리'
order: 333
prerequisites: [middle/expression-value, middle/polynomial-operations]
---

## 개념

[대입과 식의 값](../expression-value/)에서는 문자에 수를 넣었습니다. 문자에 **다른 식**을 넣는 것을 **식의 대입**이라고 합니다. 이렇게 하면 여러 문자로 된 식을 한 문자에 대한 식으로 나타낼 수 있습니다.

## 유도 과정

$y = x - 1$일 때 $3x + 2y$를 $x$에 대한 식으로 나타내 봅니다.

**1단계.** $y$ 자리에 $x - 1$을 **괄호로 묶어** 넣습니다. 괄호가 없으면 $2 \times x - 1$이 되어 $2$가 $x$에만 곱해지므로 틀립니다.

$$
3x + 2y = 3x + 2(x - 1)
$$

**2단계.** 괄호를 풀고 동류항끼리 정리합니다.

$$
3x + 2x - 2 = 5x - 2
$$

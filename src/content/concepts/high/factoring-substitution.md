---
title: 공통부분이 있는 식의 인수분해
level: high
grade: 공통수학1
category: 다항식
summary: 식에 공통부분이 있으면 그 부분을 한 문자 X로 치환하여 X에 대한 식으로 인수분해한 뒤, X에 원래 식을 대입하고 다시 인수분해합니다.
formula: '\begin{aligned}&(\text{공통부분}) = X \text{로 치환} \\ &\to X\text{에 대한 식을 인수분해} \\ &\to X\text{에 원래 식을 대입}\end{aligned}'
formulas:
  - name: 치환을 이용한 인수분해
    tex: '\begin{aligned}&(\text{공통부분}) = X \text{로 치환} \\ &\to X\text{에 대한 식을 인수분해} \\ &\to X\text{에 원래 식을 대입}\end{aligned}'
points:
  - '**치환**: 식의 공통부분을 한 문자로 바꾸는 것'
  - '(ⅰ) 공통부분을 $X$로 치환하여 주어진 다항식을 $X$에 대한 식으로 나타냄'
  - '(ⅱ) (ⅰ)의 식을 인수분해함'
  - '(ⅲ) $X$에 원래의 식을 대입한 후 다시 인수분해함'
order: 1030
prerequisites: [high/factoring-formulas, middle/complex-factorization]
---

## 개념

식이 복잡해 보여도 같은 덩어리가 되풀이되면, 그 덩어리를 한 문자로 바꾸어 차수가 낮고 간단한 식으로 만든 뒤 인수분해 공식을 씁니다.

## 왜 그럴까?

인수분해 공식은 $a$, $b$, $x$ 자리에 어떤 식을 넣어도 성립하는 항등식입니다. 그래서 공통부분을 한 문자 $X$로 보고 공식을 쓴 다음, $X$를 원래 식으로 되돌려도 등식이 그대로 성립합니다. 마지막에 $X$를 되돌린 각 인수가 더 인수분해되는지 다시 살펴봅니다.

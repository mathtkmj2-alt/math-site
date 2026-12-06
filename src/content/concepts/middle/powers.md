---
title: 거듭제곱
level: middle
grade: 중1
category: 소인수분해
summary: 같은 수나 문자를 거듭해서 곱한 것을 간단히 나타낸 것이 거듭제곱입니다. 거듭하여 곱한 수를 밑, 곱한 개수를 지수라고 합니다.
formula: '\underbrace{a \times a \times \cdots \times a}_{n\text{개}} = a^n'
formulas:
  - name: 거듭제곱
    tex: '\underbrace{a \times a \times \cdots \times a}_{n\text{개}} = a^n'
    note: '$a$는 밑, $n$은 지수'
  - name: 지수가 1인 거듭제곱
    tex: 'a^1 = a'
    note: '지수 1은 생략하여 씀'
  - name: 밑이 분수인 거듭제곱
    tex: '\dfrac{b}{a} \times \dfrac{b}{a} \times \dfrac{b}{a} = \left(\dfrac{b}{a}\right)^3 = \dfrac{b^3}{a^3}'
  - name: 여러 수가 섞인 곱
    tex: '3 \times 3 \times 5 \times 5 \times 5 = 3^2 \times 5^3'
    note: '같은 수끼리 모아 각각 거듭제곱으로 나타냄'
points:
  - '**거듭제곱**: 같은 수나 문자를 거듭해서 곱한 것을 간단히 나타낸 것'
  - '**밑**: 거듭하여 곱한 수 또는 문자'
  - '**지수**: 거듭하여 곱해진 수 또는 문자의 개수'
  - '읽는 법: $5^2$는 5의 제곱, $5^3$은 5의 세제곱, $5^4$는 5의 네제곱'
order: 101
prerequisites: [middle/prime-composite]
---

## 개념

같은 수 $a$를 $n$번 곱한 것을 $a^n$으로 씁니다. 이것을 **거듭제곱**이라 하고, $a$를 **밑**, $n$을 **지수**라고 합니다.

$$
7 \times 7 \times 7 \times 7 = 7^4
$$

위 식에서 밑은 7, 지수는 4이고 "7의 네제곱"이라고 읽습니다. $7^1$처럼 한 번 곱한 것은 지수 1을 생략하여 $7$로 씁니다.

## 여러 가지 거듭제곱

**밑이 분수일 때.** 분수도 거듭제곱으로 쓸 수 있습니다. 분수의 곱셈은 분자끼리, 분모끼리 곱하므로

$$
\dfrac{2}{3} \times \dfrac{2}{3} = \left(\dfrac{2}{3}\right)^2 = \dfrac{2 \times 2}{3 \times 3} = \dfrac{2^2}{3^2}
$$

입니다.

**곱하는 수가 서로 다를 때.** 같은 수끼리 모아 각각 거듭제곱으로 씁니다.

$$
2 \times 7 \times 2 \times 7 \times 7 = 2^2 \times 7^3
$$

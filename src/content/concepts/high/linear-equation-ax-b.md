---
title: 방정식 ax = b의 풀이
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: x에 대한 방정식 ax=b는 a≠0이면 해가 x=b/a 하나뿐이고, a=0이면 b의 값에 따라 해가 없거나 해가 무수히 많습니다.
formula: '\begin{aligned}&a \neq 0:\ x = \frac{b}{a} \\ &a = 0,\ b \neq 0:\ \text{해가 없다} \\ &a = 0,\ b = 0:\ \text{해가 무수히 많다}\end{aligned}'
formulas:
  - name: '$a \neq 0$일 때'
    tex: 'x = \frac{b}{a}'
    note: '오직 하나의 해'
  - name: '$a = 0$, $b \neq 0$일 때'
    tex: '0 \times x = b'
    note: '어떤 $x$를 넣어도 성립하지 않으므로 해가 없음'
  - name: '$a = 0$, $b = 0$일 때'
    tex: '0 \times x = 0'
    note: '어떤 $x$를 넣어도 성립하므로 해가 무수히 많음'
points:
  - '$x$의 계수에 문자가 있으면 계수가 $0$인 경우와 $0$이 아닌 경우로 나누어 풂'
order: 1112
prerequisites: [middle/linear-equation]
---

## 개념

방정식 $ax = b$의 양변을 $a$로 나누려면 $a \neq 0$이어야 합니다. 그래서 $a \neq 0$인 경우와 $a = 0$인 경우를 나눕니다.

## 왜 그럴까?

**1단계. $a \neq 0$일 때.** 양변을 $a$로 나누면 $x = \dfrac{b}{a}$로 해가 하나로 정해집니다.

**2단계. $a = 0$일 때.** 좌변은 $x$의 값에 관계없이 항상 $0$입니다.

- $b \neq 0$이면 $0 = b$가 되어 어떤 $x$에 대해서도 성립하지 않습니다.
- $b = 0$이면 $0 = 0$이 되어 모든 $x$에 대해 성립합니다.

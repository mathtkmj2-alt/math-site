---
title: 삼차방정식과 사차방정식
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 간단한 삼차방정식과 사차방정식은 좌변을 일차식과 이차식의 곱으로 인수분해해서 풉니다. 인수분해 공식, 인수정리와 조립제법, 치환을 이용합니다.
formula: '\begin{aligned}&ABC = 0 \Leftrightarrow A, B, C\text{ 중} \\ &\text{적어도 하나는 }0 \\ &P(k) = 0 \Rightarrow P(x) = (x - k)Q(x)\end{aligned}'
formulas:
  - name: 곱이 0일 조건
    tex: '\begin{aligned}&ABC = 0 \Leftrightarrow A, B, C\text{ 중} \\ &\text{적어도 하나는 }0\end{aligned}'
  - name: 인수정리
    tex: 'P(k) = 0 \Rightarrow P(x) = (x - k)Q(x)'
points:
  - '좌변을 일차식·이차식의 곱으로 인수분해한 뒤 각 인수를 $0$으로 놓고 풂 (근은 복소수 범위)'
  - '인수분해 공식: $a^3 \pm b^3$, $(a \pm b)^3$ 꼴'
  - '인수정리·조립제법: $P(k) = 0$인 $k$를 찾음. 정수근은 상수항의 약수 중에 있음'
  - '$x^4 + ax^2 + b$ 꼴은 $x^2 = t$로 치환'
order: 1022
prerequisites: [high/factoring-formulas, high/synthetic-division, high/discriminant]
---

## 개념

$P(x)$가 삼차식, 사차식일 때 방정식 $P(x) = 0$을 각각 **삼차방정식**, **사차방정식**이라고 합니다. 여기서는 계수가 실수이고 인수분해로 풀리는 경우만 다룹니다.

풀이의 핵심은 <strong>곱이 $0$이면 적어도 하나는 $0$</strong>이라는 성질입니다. 좌변을 일차식과 이차식의 곱으로 바꾸면, 각 인수를 $0$으로 놓은 일차방정식과 이차방정식을 풀면 됩니다. 이차방정식은 근의 공식으로 풀고, 근은 복소수 범위에서 구합니다.

## 푸는 방법

**방법 1. 인수분해 공식.** $a^3 \pm b^3$, $(a \pm b)^3$ 꼴이면 공식을 씁니다.

**방법 2. 인수정리와 조립제법.**

1. $P(k) = 0$이 되는 $k$를 찾습니다. 계수가 정수이고 최고차항의 계수가 $1$이면 정수근은 상수항의 약수 중에 있으므로 $\pm 1, \pm 2, \dots$를 차례로 넣어 봅니다.
2. 인수정리에 의해 $P(x)$는 $x - k$로 나누어떨어집니다.
3. 조립제법으로 몫 $Q(x)$를 구해 $P(x) = (x - k)Q(x)$로 씁니다.
4. $Q(x)$가 이차식이 될 때까지 반복합니다.

**방법 3. 치환.** $x^4 + ax^2 + b$처럼 $x^2$만 있는 사차식은 $x^2 = t$로 놓으면 $t$에 대한 이차식이 됩니다.

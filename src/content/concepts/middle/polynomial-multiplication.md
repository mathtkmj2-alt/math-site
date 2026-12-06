---
title: 다항식과 다항식의 곱셈
level: middle
grade: 중3
category: 다항식의 곱셈과 인수분해
summary: (다항식)×(다항식)은 분배법칙으로 앞 식의 각 항을 뒤 식의 각 항에 하나씩 곱한 뒤 동류항끼리 모아 간단히 합니다. 이렇게 곱을 풀어 쓰는 것을 전개라고 합니다.
formula: '(a+b)(c+d) = ac + ad + bc + bd'
formulas:
  - name: (다항식)×(다항식)의 전개
    tex: '(a+b)(c+d) = ac + ad + bc + bd'
    note: '항이 $m$개인 식과 $n$개인 식을 곱하면 동류항을 모으기 전 $mn$개의 항이 나옴'
points:
  - '**전개**: 다항식의 곱을 분배법칙으로 풀어 하나의 다항식으로 나타내는 것'
  - '**전개식**: 전개하여 얻은 다항식'
  - '전개한 뒤 **동류항**(문자와 차수가 같은 항)이 있으면 모아서 간단히 함'
  - '넓이로 보면 가로 $a+b$, 세로 $c+d$인 직사각형의 넓이 = 작은 직사각형 네 개의 넓이의 합'
  - '특정한 항의 계수만 구할 때는 그 항이 나오는 곱만 골라 더하면 됨'
order: 326
figure: |
  point P 0 0 -
  point Q 7 0 -
  point R 7 5 -
  point S 0 5 -
  point U 4 0 -
  point V 4 5 -
  point X 0 2 -
  point Y 7 2 -
  fill X-Y-R-S 1
  fill P-Q-Y-X 2
  poly P-Q-R-S
  seg U-V X-Y
  text 2 5.6 "a"
  text 5.5 5.6 "b"
  text -0.6 3.5 "c"
  text -0.6 1 "d"
  text 2 3.5 "ac"
  text 5.5 3.5 "bc"
  text 2 1 "ad"
  text 5.5 1 "bd"
prerequisites: [middle/polynomial-operations]
---

## 개념

$(a+b)(c+d)$처럼 다항식끼리의 곱을 하나의 다항식으로 풀어 쓰는 것을 **전개**한다고 하고, 그 결과를 **전개식**이라고 합니다. 전개한 뒤에는 동류항끼리 모아 정리합니다.

## 유도 과정

**1단계.** 뒤의 식 $c+d$를 한 덩어리 $M$으로 봅니다.

$$
(a+b)(c+d) = (a+b)M = aM + bM
$$

**2단계.** $M = c+d$를 다시 넣고 한 번 더 분배법칙을 씁니다.

$$
\begin{aligned}
aM + bM &= a(c+d) + b(c+d) \\
&= ac + ad + bc + bd
\end{aligned}
$$

결국 앞 식의 각 항($a$, $b$)과 뒤 식의 각 항($c$, $d$)을 하나씩 짝지어 곱한 $2 \times 2 = 4$개의 항이 나옵니다. 위 그림처럼 가로 $a+b$, 세로 $c+d$인 직사각형을 네 칸으로 나누어 넓이를 더해도 같은 결과입니다.

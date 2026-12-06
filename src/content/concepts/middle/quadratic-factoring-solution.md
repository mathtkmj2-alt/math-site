---
title: 인수분해를 이용한 이차방정식의 풀이
level: middle
grade: 중3
category: 이차방정식
summary: 이차방정식의 좌변을 두 일차식의 곱으로 인수분해하면 "AB=0이면 A=0 또는 B=0"을 이용해 해를 구할 수 있습니다.
formula: '\begin{aligned}&AB = 0 \Rightarrow A = 0 \text{ 또는 } B = 0 \\ &a(x-\alpha)(x-\beta) = 0 \Rightarrow x = \alpha \text{ 또는 } x = \beta\end{aligned}'
formulas:
  - name: AB=0의 성질
    tex: 'AB = 0 \Rightarrow A = 0 \text{ 또는 } B = 0'
    note: '$A$, $B$는 수 또는 식'
  - name: 인수분해를 이용한 풀이
    tex: '\begin{aligned}&a(x-\alpha)(x-\beta) = 0 \\ &\Rightarrow x = \alpha \text{ 또는 } x = \beta\end{aligned}'
    note: '$a \ne 0$'
points:
  - '$AB = 0$이면 ① $A = 0$, $B = 0$ ② $A = 0$, $B \ne 0$ ③ $A \ne 0$, $B = 0$ 중 하나가 성립'
  - '$AB \ne 0$이면 $A \ne 0$이고 $B \ne 0$'
  - '**풀이 순서**: ① $ax^2 + bx + c = 0$ 꼴로 정리 → ② 좌변을 인수분해 → ③ 각 일차식이 0이 되는 $x$를 구함'
  - '좌변을 두 일차식의 곱으로 인수분해할 수 있을 때 쓰는 방법'
  - '$x^2 - kx = 0 \Rightarrow x(x-k) = 0 \Rightarrow x = 0$ 또는 $x = k$ (양변을 $x$로 나누면 $x = 0$인 해를 잃음)'
order: 352
prerequisites: [middle/quadratic-equation, middle/factorization]
---

## 개념

**$AB = 0$의 성질.** 두 수 또는 두 식 $A$, $B$에 대하여 $AB = 0$이면 $A = 0$ 또는 $B = 0$입니다. $A \ne 0$이고 $B \ne 0$이면 $AB \ne 0$이므로, 곱이 0이려면 적어도 하나는 0이어야 하기 때문입니다.

## 풀이 과정

**1단계.** 모든 항을 좌변으로 옮겨 $ax^2 + bx + c = 0$ 꼴로 정리합니다.

**2단계.** 좌변을 인수분해합니다. 예를 들어 $x^2 + 2x - 8 = 0$이면

$$
(x + 4)(x - 2) = 0
$$

**3단계.** $AB = 0$의 성질에서 $x + 4 = 0$ 또는 $x - 2 = 0$이므로

$$
x = -4 \text{ 또는 } x = 2
$$

인수분해 공식에 따라 다음과 같이 풉니다.

$$
\begin{aligned}
x^2 - 7x = 0 &\Rightarrow x(x - 7) = 0 \\
x^2 - 9 = 0 &\Rightarrow (x+3)(x-3) = 0 \\
2x^2 + x - 3 = 0 &\Rightarrow (x-1)(2x+3) = 0
\end{aligned}
$$

해는 차례로 $x = 0$ 또는 $x = 7$, $x = -3$ 또는 $x = 3$, $x = 1$ 또는 $x = -\dfrac{3}{2}$입니다.

좌변이 완전제곱식으로 인수분해되면 해가 하나로 겹칩니다. 이것은 [이차방정식의 중근](../quadratic-double-root/)에서 다룹니다.

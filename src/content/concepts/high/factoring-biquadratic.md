---
title: 복이차식의 인수분해
level: high
grade: 공통수학1
category: 다항식
summary: x⁴+ax²+b 꼴의 식(복이차식)은 x²=X로 치환하여 인수분해하고, 그것이 안 되면 이차항을 분리해 A²−B² 꼴로 바꾸어 인수분해합니다.
formula: '\begin{aligned}&x^4 + ax^2 + b \ (x^2 = X) \\ &\to X^2 + aX + b \text{ 인수분해} \\ &\text{또는 } A^2 - B^2 \text{ 꼴로 변형}\end{aligned}'
formulas:
  - name: '$X^2 + aX + b$가 인수분해될 때'
    tex: 'x^4 + ax^2 + b = X^2 + aX + b \ \ (x^2 = X)'
    note: '$X^2 + aX + b$를 인수분해한 후 $X$에 $x^2$을 대입'
  - name: '$X^2 + aX + b$가 인수분해되지 않을 때'
    tex: '\begin{aligned}x^4 + ax^2 + b &= A^2 - B^2 \\ &= (A + B)(A - B)\end{aligned}'
    note: '이차항 $ax^2$을 적당히 분리하여 $A^2 - B^2$ 꼴로 변형'
points:
  - '**복이차식**: $x^4 + ax^2 + b$와 같이 차수가 짝수인 항과 상수항만으로 이루어진 다항식'
  - '$x^4 + ax^2 + b$ ($a$, $b$는 상수)는 $x^2 = X$로 치환한 $X^2 + aX + b$가 인수분해되는지에 따라 방법을 정함'
order: 1032
prerequisites: [high/factoring-substitution]
---

## 개념

$x^2 = X$로 치환한 $X^2 + aX + b$가 인수분해되면, 그 결과의 $X$에 $x^2$을 대입하고 각 인수가 더 인수분해되는지 살펴봅니다.

$X^2 + aX + b$가 인수분해되지 않으면, 이차항을 더하고 빼서 완전제곱식을 만든 뒤 제곱의 차로 바꿉니다.

## 왜 그럴까?

$b = p^2$이라 하면 $x^4 + ax^2 + b$에 $2px^2$을 더하고 빼서

$$
\begin{aligned}
&x^4 + ax^2 + p^2 \\
&= (x^4 + 2px^2 + p^2) - (2p - a)x^2 \\
&= (x^2 + p)^2 - (2p - a)x^2
\end{aligned}
$$

입니다. 여기서 $2p - a = q^2$ 꼴이면 전체가 제곱의 차 $A^2 - B^2$이 되므로

$$
\begin{aligned}
&(x^2 + p)^2 - (qx)^2 \\
&= (x^2 + qx + p)(x^2 - qx + p)
\end{aligned}
$$

로 인수분해됩니다.

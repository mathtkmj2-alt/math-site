---
title: 복소수의 사칙연산
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 복소수의 덧셈·뺄셈은 실수부분끼리, 허수부분끼리 계산하고, 곱셈은 전개한 뒤 i²=−1로 바꿉니다. 나눗셈은 분모의 켤레복소수를 분모와 분자에 곱해 분모를 실수로 만듭니다. 교환·결합·분배법칙이 성립합니다.
formula: '\begin{aligned}&(a+bi)(c+di) \\ &= (ac - bd) + (ad + bc)i\end{aligned}'
formulas:
  - name: 덧셈
    tex: '(a+bi) + (c+di) = (a+c) + (b+d)i'
  - name: 뺄셈
    tex: '(a+bi) - (c+di) = (a-c) + (b-d)i'
  - name: 곱셈
    tex: '(a+bi)(c+di) = (ac - bd) + (ad + bc)i'
  - name: 나눗셈
    tex: '\begin{aligned}\frac{a+bi}{c+di} &= \frac{(a+bi)(c-di)}{(c+di)(c-di)} \\ &= \frac{ac+bd}{c^2+d^2} + \frac{bc-ad}{c^2+d^2}\,i\end{aligned}'
    note: '$c + di \neq 0$'
  - name: 교환법칙
    tex: 'z_1 + z_2 = z_2 + z_1,\quad z_1z_2 = z_2z_1'
  - name: 결합법칙
    tex: '\begin{aligned}&(z_1 + z_2) + z_3 = z_1 + (z_2 + z_3) \\ &(z_1z_2)z_3 = z_1(z_2z_3)\end{aligned}'
  - name: 분배법칙
    tex: '\begin{aligned}&z_1(z_2 + z_3) = z_1z_2 + z_1z_3 \\ &(z_1 + z_2)z_3 = z_1z_3 + z_2z_3\end{aligned}'
points:
  - '$a, b, c, d$는 실수, $z_1, z_2, z_3$은 복소수'
  - '$i$를 문자처럼 생각하여 계산하고, $i^2$은 $-1$로 바꿈'
  - '나눗셈: 분모의 **켤레복소수**를 분모, 분자에 각각 곱하여 분모를 실수로 만듦'
  - '$0$으로 나누는 것을 제외하면 복소수의 사칙연산 결과는 항상 복소수'
order: 1102
prerequisites: [high/complex-numbers]
---

## 개념

덧셈과 뺄셈은 실수부분끼리, 허수부분끼리 계산합니다. 곱셈은 분배법칙으로 전개한 다음 $i^2 = -1$을 이용합니다.

$$
\begin{aligned}
&(a+bi)(c+di) \\
&= ac + adi + bci + bdi^2 \\
&= (ac - bd) + (ad + bc)i
\end{aligned}
$$

## 나눗셈은 왜 켤레복소수를 곱할까?

**1단계.** 복소수와 그 켤레복소수의 곱은 실수입니다. 합차 공식 $(p+q)(p-q) = p^2 - q^2$에서

$$
(c + di)(c - di) = c^2 - d^2i^2 = c^2 + d^2
$$

$c + di \neq 0$이면 $c^2 + d^2 > 0$입니다.

**2단계.** 분모, 분자에 $c - di$를 곱하면 분모가 양의 실수 $c^2 + d^2$이 됩니다. 분자는 $(a+bi)(c-di) = (ac + bd) + (bc - ad)i$이므로 위의 나눗셈 공식이 나옵니다.

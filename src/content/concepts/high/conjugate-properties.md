---
title: 켤레복소수의 성질
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 복소수 z와 그 켤레복소수에 대하여 z+z̄와 zz̄는 항상 실수이고, 켤레복소수를 두 번 취하면 자기 자신이 됩니다. 합·차·곱·몫의 켤레복소수는 각각의 켤레복소수의 합·차·곱·몫과 같습니다.
formula: '\begin{aligned}&\overline{z_1 \pm z_2} = \overline{z_1} \pm \overline{z_2} \\ &\overline{z_1z_2} = \overline{z_1}\,\overline{z_2},\quad \overline{\left(\tfrac{z_1}{z_2}\right)} = \tfrac{\overline{z_1}}{\overline{z_2}}\end{aligned}'
formulas:
  - name: 켤레복소수의 켤레복소수
    tex: '\overline{(\overline{z})} = z'
  - name: 합과 곱은 실수
    tex: 'z + \overline{z} = 2a,\quad z\overline{z} = a^2 + b^2'
    note: '$z = a + bi$ ($a$, $b$는 실수)'
  - name: 실수일 조건
    tex: '\overline{z} = z \iff z\text{는 실수}'
  - name: 순허수 또는 0일 조건
    tex: '\overline{z} = -z \iff z\text{는 순허수 또는 } 0'
  - name: 합·차의 켤레복소수
    tex: '\overline{z_1 \pm z_2} = \overline{z_1} \pm \overline{z_2}'
    note: '복부호 동순'
  - name: 곱·몫의 켤레복소수
    tex: '\overline{z_1z_2} = \overline{z_1} \times \overline{z_2},\quad \overline{\left(\frac{z_1}{z_2}\right)} = \frac{\overline{z_1}}{\overline{z_2}}'
    note: '몫은 $z_2 \neq 0$'
points:
  - '$z$, $z_1$, $z_2$는 복소수, $\overline{z}$는 $z$의 켤레복소수'
  - '$z + \overline{z}$, $z\overline{z}$는 항상 **실수**'
  - '켤레복소수를 구하는 것과 더하기·빼기·곱하기·나누기는 순서를 바꾸어도 결과가 같음'
order: 1104
prerequisites: [high/complex-arithmetic]
---

## 왜 그럴까?

$z_1 = a + bi$, $z_2 = c + di$ ($a, b, c, d$는 실수)라 합니다.

**켤레복소수의 켤레복소수.** $\overline{a + bi} = a - bi$이고, 다시 부호를 바꾸면 $a + bi$입니다.

**합과 곱.** $(a + bi) + (a - bi) = 2a$, $(a + bi)(a - bi) = a^2 + b^2$으로 모두 실수입니다.

**실수일 조건.** $a - bi = a + bi$이면 $b = 0$이므로 $z_1 = a$는 실수입니다. 거꾸로 $b = 0$이면 $\overline{z_1} = a = z_1$입니다.

**순허수 또는 0일 조건.** $a - bi = -(a + bi)$이면 $a = 0$이므로 $z_1 = bi$는 순허수 또는 $0$입니다. 거꾸로 $a = 0$이면 $\overline{z_1} = -bi = -z_1$입니다.

**합의 켤레복소수.** 양쪽을 각각 계산하면 같습니다.

$$
\begin{aligned}
\overline{z_1 + z_2} &= \overline{(a+c) + (b+d)i} \\
&= (a+c) - (b+d)i \\
\overline{z_1} + \overline{z_2} &= (a - bi) + (c - di) \\
&= (a+c) - (b+d)i
\end{aligned}
$$

**곱의 켤레복소수.**

$$
\begin{aligned}
\overline{z_1z_2} &= \overline{(ac - bd) + (ad + bc)i} \\
&= (ac - bd) - (ad + bc)i \\
\overline{z_1}\,\overline{z_2} &= (a - bi)(c - di) \\
&= (ac - bd) - (ad + bc)i
\end{aligned}
$$

차와 몫도 같은 방법으로 확인할 수 있습니다.

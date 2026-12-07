---
title: 켤레복소수로 만든 실수와 순허수
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 복소수 z와 그 켤레복소수로 만든 식 중 (z−1)(z̄−1), 1/z+1/z̄, z²+z̄², (z−z̄)i는 항상 실수이고, z가 허수이면 z−z̄, 1/z−1/z̄는 순허수입니다.
formula: '\begin{aligned}&(z-1)(\overline{z}-1),\ \ \frac{1}{z} + \frac{1}{\overline{z}} \\ &z^2 + (\overline{z})^2,\ \ (z - \overline{z})i \ \ :\ \text{실수}\end{aligned}'
formulas:
  - name: 항상 실수인 식
    tex: '(z-1)(\overline{z}-1)'
  - name: 항상 실수인 식
    tex: '\frac{1}{z} + \frac{1}{\overline{z}}'
    note: '$z \neq 0$'
  - name: 항상 실수인 식
    tex: 'z^2 + (\overline{z})^2'
  - name: 항상 실수인 식
    tex: '(z - \overline{z})i'
  - name: 순허수인 식
    tex: 'z - \overline{z},\quad \frac{1}{z} - \frac{1}{\overline{z}}'
    note: '$z$가 허수일 때'
points:
  - '$z$는 복소수, $\overline{z}$는 $z$의 켤레복소수'
  - '$z = a + bi$ ($a$, $b$는 실수)로 놓고 정리했을 때 허수부분이 $0$이면 실수'
  - '$z + \overline{z}$, $z\overline{z}$, $(z - \overline{z})i$가 실수이므로, 이들로만 이루어진 식도 실수'
order: 1106
prerequisites: [high/conjugate-properties]
---

## 왜 그럴까?

$z = a + bi$ ($a$, $b$는 실수)라 하면 $\overline{z} = a - bi$이고, $z + \overline{z} = 2a$, $z\overline{z} = a^2 + b^2$, $z - \overline{z} = 2bi$입니다.

$$
\begin{aligned}
(z-1)(\overline{z}-1) &= z\overline{z} - (z + \overline{z}) + 1 \\
&= a^2 + b^2 - 2a + 1
\end{aligned}
$$

$$
\frac{1}{z} + \frac{1}{\overline{z}} = \frac{z + \overline{z}}{z\overline{z}} = \frac{2a}{a^2 + b^2}
$$

$$
\begin{aligned}
z^2 + (\overline{z})^2 &= (z + \overline{z})^2 - 2z\overline{z} \\
&= 2(a^2 - b^2)
\end{aligned}
$$

$$
(z - \overline{z})i = 2bi^2 = -2b
$$

모두 실수입니다. 또 $z$가 허수이면 $b \neq 0$이므로

$$
\begin{aligned}
z - \overline{z} &= 2bi \\
\frac{1}{z} - \frac{1}{\overline{z}} &= \frac{\overline{z} - z}{z\overline{z}} = -\frac{2b}{a^2 + b^2}\,i
\end{aligned}
$$

는 순허수입니다.

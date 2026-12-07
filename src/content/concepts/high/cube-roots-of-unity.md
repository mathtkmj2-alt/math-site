---
title: 방정식 x³=1의 허근
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 방정식 x³=1의 한 허근을 ω라 하면 ω³=1, ω²+ω+1=0, ω+ω̄=−1, ωω̄=1, ω²=ω̄=1/ω입니다. x³=−1의 허근에도 비슷한 성질이 있습니다.
formula: '\begin{aligned}&\omega^3 = 1,\ \ \omega^2 + \omega + 1 = 0 \\ &\omega + \overline{\omega} = -1,\ \ \omega\overline{\omega} = 1 \\ &\omega^2 = \overline{\omega} = \frac{1}{\omega}\end{aligned}'
formulas:
  - name: '$x^3 = 1$의 허근 ①'
    tex: '\omega^3 = 1, \quad \omega^2 + \omega + 1 = 0'
  - name: '$x^3 = 1$의 허근 ②'
    tex: '\omega + \overline{\omega} = -1, \quad \omega\overline{\omega} = 1'
  - name: '$x^3 = 1$의 허근 ③'
    tex: '\omega^2 = \overline{\omega} = \frac{1}{\omega}'
  - name: '$x^3 = -1$의 허근'
    tex: '\begin{aligned}&\omega^3 = -1,\ \ \omega^2 - \omega + 1 = 0 \\ &\omega + \overline{\omega} = 1,\ \ \omega\overline{\omega} = 1 \\ &\omega^2 = -\overline{\omega} = -\frac{1}{\omega}\end{aligned}'
points:
  - '$\omega$는 방정식의 한 허근, $\overline{\omega}$는 $\omega$의 켤레복소수 ($\omega$는 ''오메가''라고 읽음)'
  - '$x^3 = 1 \iff (x - 1)(x^2 + x + 1) = 0$이므로 $\omega$, $\overline{\omega}$는 $x^2 + x + 1 = 0$의 두 근 $\dfrac{-1 \pm \sqrt{3}i}{2}$'
  - '$x^3 = -1 \iff (x + 1)(x^2 - x + 1) = 0$이므로 $\omega$, $\overline{\omega}$는 $x^2 - x + 1 = 0$의 두 근 $\dfrac{1 \pm \sqrt{3}i}{2}$'
  - '$x^3 = 1$의 허근: $\omega^{3k} = 1$, $\omega^{3k+1} = \omega$, $\omega^{3k+2} = \omega^2$ ($k$는 자연수)이므로 거듭제곱은 $3$개마다 되풀이됨'
order: 1210
prerequisites: [high/cubic-conjugate-roots, high/vieta, high/complex-numbers]
---

## 유도 과정

**$x^3 = 1$.** $\omega$가 근이므로 $\omega^3 = 1$입니다. $x^3 - 1 = (x - 1)(x^2 + x + 1) = 0$에서 $\omega$는 허근이므로 $x^2 + x + 1 = 0$의 근입니다. 따라서

$$
\omega^2 + \omega + 1 = 0
$$

이 이차방정식은 계수가 실수이므로 다른 한 근은 $\overline{\omega}$이고, 근과 계수의 관계에서 $\omega + \overline{\omega} = -1$, $\omega\overline{\omega} = 1$입니다.

$\omega^2 = -\omega - 1$이고 $\overline{\omega} = -\omega - 1$이므로 $\omega^2 = \overline{\omega}$, 또 $\omega\overline{\omega} = 1$에서 $\overline{\omega} = \dfrac{1}{\omega}$입니다.

**$x^3 = -1$.** $x^3 + 1 = (x + 1)(x^2 - x + 1) = 0$이므로 $\omega$는 $x^2 - x + 1 = 0$의 근입니다. 같은 방법으로 $\omega^2 - \omega + 1 = 0$, $\omega + \overline{\omega} = 1$, $\omega\overline{\omega} = 1$이고

$$
\omega^2 = \omega - 1 = -\overline{\omega} = -\frac{1}{\omega}
$$

입니다.

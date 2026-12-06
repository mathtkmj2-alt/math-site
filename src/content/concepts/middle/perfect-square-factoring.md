---
title: 완전제곱식과 인수분해
level: middle
grade: 중3
category: 다항식의 곱셈과 인수분해
summary: 다항식의 제곱 또는 그 상수배인 식을 완전제곱식이라고 합니다. a²±2ab+b²=(a±b)²이고, x²+ax+b가 완전제곱식이 되려면 b=(a/2)²이어야 합니다.
formula: '\begin{aligned}&a^2 + 2ab + b^2 = (a+b)^2 \\ &a^2 - 2ab + b^2 = (a-b)^2\end{aligned}'
formulas:
  - name: 인수분해 공식 (완전제곱식)
    tex: '\begin{aligned}&a^2 + 2ab + b^2 = (a+b)^2 \\ &a^2 - 2ab + b^2 = (a-b)^2\end{aligned}'
  - name: x²+ax+b가 완전제곱식이 될 조건 (상수항)
    tex: 'b = \left(\frac{a}{2}\right)^2'
    note: '$x^2 + ax + \left(\frac{a}{2}\right)^2 = \left(x + \frac{a}{2}\right)^2$. 상수항 = ($x$의 계수의 $\frac{1}{2}$)$^2$'
  - name: x²+ax+b²이 완전제곱식이 될 조건 (x의 계수)
    tex: 'a = \pm 2b'
    note: '$x^2 \pm 2bx + b^2 = (x \pm b)^2$. 양수, 음수 두 경우 모두'
  - name: 근호 안이 완전제곱식일 때
    tex: '\sqrt{A^2} = |A| = \begin{cases} A & (A \ge 0) \\ -A & (A < 0) \end{cases}'
points:
  - '**완전제곱식**: 다항식의 제곱 또는 그 상수배인 식. 예) $(x+3)^2$, $2(a-b)^2$, $-3(2x-y)^2$'
  - '판별: 첫째 항과 끝 항이 각각 $(\square)^2$, $(\triangle)^2$ 꼴이고 가운데 항이 $\pm 2 \times \square \times \triangle$이면 완전제곱식'
  - '$x^2$의 계수가 1이 아니어도 같음. 예) $9x^2 + Ax + 4 = (3x)^2 + Ax + 2^2$이 완전제곱식이면 $A = \pm 2 \times 3 \times 2 = \pm 12$'
  - '근호 안의 식을 완전제곱식으로 인수분해하면 $\sqrt{(x+1)^2} = |x+1|$처럼 근호를 없앨 수 있음 (부호는 $x$의 범위로 판단)'
order: 342
figure: |
  caption a² + 2ab + b² = (a + b)²
  point P 0 0 -
  point Q 6 0 -
  point R 6 6 -
  point S 0 6 -
  point U 4 0 -
  point V 4 6 -
  point X 0 2 -
  point Y 6 2 -
  point M 4 2 -
  fill X-M-V-S 1
  fill U-Q-Y-M 2
  fill M-Y-R-V 3
  fill P-U-M-X 3
  poly P-Q-R-S
  seg U-V X-Y
  text 2 6.6 "a"
  text 5 6.6 "b"
  text -0.6 4 "a"
  text -0.6 1 "b"
  text 2 4 "a²"
  text 5 4 "ab"
  text 2 1 "ab"
  text 5 1 "b²"
prerequisites: [middle/factorization, middle/multiplication-formulas]
---

## 개념

곱셈 공식 $(a \pm b)^2 = a^2 \pm 2ab + b^2$의 좌변과 우변을 바꾸면 인수분해 공식이 됩니다.

$$
\begin{aligned}
a^2 + 2ab + b^2 &= (a+b)^2 \\
a^2 - 2ab + b^2 &= (a-b)^2
\end{aligned}
$$

이렇게 다항식의 제곱으로 나타나는 식(또는 그 상수배)을 **완전제곱식**이라고 합니다.

## 유도 과정

**완전제곱식으로 인수분해하기.** $x^2 - 14x + 49$에서 $x^2 = (x)^2$, $49 = 7^2$이고 가운데 항이 $-2 \times x \times 7$이므로

$$
x^2 - 14x + 49 = (x-7)^2
$$

**상수항의 조건.** $x^2 + ax + b = (x + k)^2 = x^2 + 2kx + k^2$이 되려면 $2k = a$, $k^2 = b$입니다. 따라서 $k = \frac{a}{2}$이고

$$
b = \left(\frac{a}{2}\right)^2
$$

예를 들어 $x^2 + 10x + \square$가 완전제곱식이면 $\square = 5^2 = 25$입니다.

**$x$의 계수의 조건.** $x^2 + ax + b^2 = (x \pm b)^2 = x^2 \pm 2bx + b^2$이므로

$$
a = \pm 2b
$$

예를 들어 $x^2 + ax + 36$이 완전제곱식이면 $a = 12$ 또는 $a = -12$입니다.

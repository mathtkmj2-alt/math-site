---
title: 인수분해 공식 (제곱의 차, 이차식)
level: middle
grade: 중3
category: 다항식의 곱셈과 인수분해
summary: 제곱의 차 a²−b²은 (a+b)(a−b)로, x²+(a+b)x+ab는 곱이 상수항이고 합이 x의 계수인 두 수를 찾아 (x+a)(x+b)로 인수분해합니다. x²의 계수가 1이 아니면 십자 모양으로 (ax+b)(cx+d)를 찾습니다.
formula: '\begin{aligned}&a^2 - b^2 = (a+b)(a-b) \\ &x^2 + (a+b)x + ab = (x+a)(x+b) \\ &acx^2 + (ad+bc)x + bd \\ &\quad = (ax+b)(cx+d)\end{aligned}'
formulas:
  - name: 제곱의 차
    tex: 'a^2 - b^2 = (a+b)(a-b)'
  - name: x²의 계수가 1인 이차식
    tex: 'x^2 + (a+b)x + ab = (x+a)(x+b)'
    note: '곱이 상수항, 합이 $x$의 계수인 두 정수 $a$, $b$를 찾음'
  - name: x²의 계수가 1이 아닌 이차식
    tex: '\begin{aligned}&acx^2 + (ad+bc)x + bd \\ &\quad = (ax+b)(cx+d)\end{aligned}'
    note: '곱이 $x^2$의 계수인 $a$, $c$와 곱이 상수항인 $b$, $d$를 세로로 쓰고, 엇갈려 곱한 $ad + bc$가 $x$의 계수가 되는 조합을 찾음 (십자 모양)'
points:
  - '모두 곱셈 공식의 좌변과 우변을 바꾼 것'
  - '$-x^2 + y^2 = y^2 - x^2 = (y+x)(y-x)$처럼 부호가 $+$인 항을 앞에 두고 제곱의 차로 봄'
  - '$x^2 + px + q$에서 $q > 0$이면 두 수의 부호가 같고($p$의 부호를 따름), $q < 0$이면 두 수의 부호가 다름'
  - '이차식 $ax^2 + bx + c$가 일차식 $mx + n$을 인수로 가지면 $ax^2 + bx + c = (mx+n)(\square x + \triangle)$로 놓고 계수를 비교'
  - '두 다항식에 공통인 인수는 각각 인수분해하여 찾음'
  - '인수분해한 결과는 다시 전개해서 검산'
order: 544
figure: |
  caption x² + (a + b)x + ab = (x + a)(x + b)
  point P 0 0 -
  point Q 6 0 -
  point R 6 5.5 -
  point S 0 5.5 -
  point U 4 0 -
  point V 4 5.5 -
  point X 0 1.5 -
  point Y 6 1.5 -
  point M 4 1.5 -
  fill X-M-V-S 1
  fill U-Q-Y-M 2
  fill M-Y-R-V 3
  fill P-U-M-X 3
  poly P-Q-R-S
  seg U-V X-Y
  text 2 6.1 "x"
  text 5 6.1 "a"
  text -0.6 3.5 "x"
  text -0.6 0.75 "b"
  text 2 3.5 "x²"
  text 5 3.5 "ax"
  text 2 0.75 "bx"
  text 5 0.75 "ab"
prerequisites: [middle/factorization, middle/sum-difference-product, middle/linear-product-formulas]
---

## 개념

곱셈 공식을 거꾸로 읽은 인수분해 공식입니다.

$$
\begin{aligned}
a^2 - b^2 &= (a+b)(a-b) \\
x^2 + (a+b)x + ab &= (x+a)(x+b)
\end{aligned}
$$

$$
\begin{aligned}
&acx^2 + (ad+bc)x + bd \\
&= (ax+b)(cx+d)
\end{aligned}
$$

## 유도 과정

**제곱의 차.** 두 항이 각각 무엇의 제곱인지 찾습니다.

$$
\begin{aligned}
9x^2 - 16y^2 &= (3x)^2 - (4y)^2 \\
&= (3x+4y)(3x-4y)
\end{aligned}
$$

**$x^2$의 계수가 1인 이차식.** $(x+a)(x+b) = x^2 + (a+b)x + ab$이므로 상수항은 두 수의 **곱**, $x$의 계수는 두 수의 **합**입니다. $x^2 - 7x + 10$이면 곱이 $10$인 정수 쌍 중 합이 $-7$인 것을 찾습니다.

| 곱이 10인 두 수 | 1, 10 | 2, 5 | −1, −10 | −2, −5 |
|---|---|---|---|---|
| 두 수의 합 | 11 | 7 | −11 | **−7** |

따라서 $x^2 - 7x + 10 = (x-2)(x-5)$입니다.

**$x^2$의 계수가 1이 아닌 이차식 (십자 모양).** $3x^2 + 10x + 8$에서 곱이 $3$인 $x$, $3x$를 왼쪽에, 곱이 $8$인 $2$, $4$를 오른쪽에 세로로 쓰고 엇갈려 곱해 더합니다.

```figure
caption 3x² + 10x + 8 = (x + 2)(3x + 4)
size 240 150
point A 0.4 2 -
point B 2.6 0 -
point C 0.4 0 -
point D 2.6 2 -
point E 4.2 -0.6 -
point F 6.2 -0.6 -
seg A-B C-D E-F
text 0 2 "x"
text 0 0 "3x"
text 3 2 "2"
text 3 0 "4"
text 4.2 2 "→"
text 4.2 0 "→"
text 5.4 2 "6x"
text 5.4 0 "4x"
text 5.4 -1.2 "10x"
```

윗줄의 $2$는 아랫줄의 $3x$와 곱해 $6x$, 아랫줄의 $4$는 윗줄의 $x$와 곱해 $4x$이고, 합이 $10x$로 $x$의 계수와 같습니다. 가로로 읽어 $(x+2)(3x+4)$입니다.

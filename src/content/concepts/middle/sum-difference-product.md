---
title: 곱셈 공식 (합과 차의 곱)
level: middle
grade: 중3
category: 다항식의 곱셈과 인수분해
summary: 두 수의 합과 차를 곱하면 제곱의 차가 됩니다. (a+b)(a−b)=a²−b²
formula: '(a+b)(a-b) = a^2 - b^2'
formulas:
  - name: 합과 차의 곱
    tex: '(a+b)(a-b) = a^2 - b^2'
  - name: 앞 항의 부호가 바뀐 경우
    tex: '(-a+b)(-a-b) = a^2 - b^2'
    note: '같은 부호인 항($-a$)이 제곱되어 앞에 옴'
  - name: 뒤 항의 부호가 바뀐 경우
    tex: '(a-b)(-a-b) = b^2 - a^2'
    note: '$(-b+a)(-b-a)$로 보면 같은 부호인 항은 $-b$'
points:
  - '두 괄호에서 **부호가 같은 항**의 제곱 − **부호가 다른 항**의 제곱'
  - '가운데 항 $-ab$와 $+ab$가 지워져 항이 두 개만 남음 (**제곱의 차**)'
  - '넓이로 보면 $a^2$에서 $b^2$을 뺀 도형을 잘라 붙이면 가로 $a+b$, 세로 $a-b$인 직사각형'
order: 530
figure: |
  size 320 200
  point P 0 0 -
  point Q 5 0 -
  point R 5 3 -
  point S 0 3 -
  point T 3 3 -
  point U 3 5 -
  point V 0 5 -
  point W 5 5 -
  fill P-Q-R-S 1
  fill S-T-U-V 2
  poly P-Q-R-T-U-V
  polydash T-R-W-U
  text 2.5 1.5 "①"
  text 1.5 4 "②"
  text 4 4 "b²"
  text 2.5 -0.6 "a"
  text -0.8 1.5 "a−b"
  text -0.6 4 "b"
  text 6 2 "⇒"
  point A 7 0 -
  point B 12 0 -
  point C 12 3 -
  point D 7 3 -
  point E 14 0 -
  point F 14 3 -
  fill A-B-C-D 1
  fill B-E-F-C 2
  poly A-E-F-D
  seg B-C
  text 9.5 1.5 "①"
  text 13 1.5 "②"
  text 9.5 -0.6 "a"
  text 13 -0.6 "b"
  text 14.9 1.5 "a−b"
prerequisites: [middle/multiplication-formulas]
---

## 개념

두 수의 합과 차의 곱은 두 수의 제곱의 차와 같습니다.

$$
(a+b)(a-b) = a^2 - b^2
$$

## 유도 과정

**전개로 보기.** 분배법칙으로 전개하면 가운데 두 항이 서로 지워집니다.

$$
\begin{aligned}
(a+b)(a-b) &= a^2 - ab + ba - b^2 \\
&= a^2 - b^2
\end{aligned}
$$

**넓이로 보기.** 위 그림에서 한 변이 $a$인 정사각형에서 한 변이 $b$인 정사각형(점선)을 떼어 낸 넓이는 $a^2 - b^2$입니다. 남은 부분을 ①(가로 $a$, 세로 $a-b$)과 ②(가로 $a-b$, 세로 $b$)로 나누고, ②를 돌려 ① 옆에 붙이면 가로 $a+b$, 세로 $a-b$인 직사각형이 됩니다. 따라서 넓이는 $(a+b)(a-b)$입니다.

**부호가 바뀐 경우.** 두 괄호에서 부호가 같은 항을 $A$, 부호가 다른 항을 $B$라 하면 항상 $A^2 - B^2$입니다.

$$
\begin{aligned}
(-a+b)(-a-b) &= (-a)^2 - b^2 = a^2 - b^2 \\
(a-b)(-a-b) &= (-b)^2 - a^2 = b^2 - a^2
\end{aligned}
$$

---
title: 곱셈 공식 (합·차의 제곱)
level: middle
grade: 중3
category: 다항식의 곱셈과 인수분해
summary: 두 수의 합의 제곱은 a²+2ab+b², 차의 제곱은 a²−2ab+b²입니다. 가운데 항 2ab를 빠뜨리지 않는 것이 핵심입니다.
formula: '\begin{aligned}&(a+b)^2 = a^2 + 2ab + b^2 \\ &(a-b)^2 = a^2 - 2ab + b^2\end{aligned}'
formulas:
  - name: 합의 제곱
    tex: '(a+b)^2 = a^2 + 2ab + b^2'
  - name: 차의 제곱
    tex: '(a-b)^2 = a^2 - 2ab + b^2'
  - name: 부호가 모두 바뀐 식의 제곱
    tex: '\begin{aligned}&(-a-b)^2 = (a+b)^2 \\ &(-a+b)^2 = (a-b)^2\end{aligned}'
    note: '괄호 안 전체에 $-1$을 묶어도 제곱하면 $(-1)^2 = 1$'
points:
  - '**곱셈 공식**: 자주 나오는 다항식의 곱을 전개한 결과를 공식으로 정리한 것'
  - '$(a \pm b)^2$의 가운데 항은 $\pm 2ab$ (두 항의 곱의 2배). $(a+b)^2 \neq a^2 + b^2$'
  - '끝 항 $b^2$의 부호는 합이든 차든 항상 $+$'
  - '넓이로 보면 한 변이 $a+b$인 정사각형 = $a^2$ + $b^2$ + 넓이 $ab$인 직사각형 2개'
order: 528
figure: |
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
prerequisites: [middle/polynomial-multiplication]
---

## 개념

$(a+b)^2$, $(a-b)^2$처럼 두 항으로 된 식의 제곱은 분배법칙으로 전개하지 않고 공식으로 바로 씁니다.

$$
\begin{aligned}
(a+b)^2 &= a^2 + 2ab + b^2 \\
(a-b)^2 &= a^2 - 2ab + b^2
\end{aligned}
$$

## 유도 과정

**합의 제곱.** $(a+b)^2 = (a+b)(a+b)$를 전개하면 $ab$와 $ba$가 같은 항이므로

$$
\begin{aligned}
(a+b)(a+b) &= a^2 + ab + ba + b^2 \\
&= a^2 + 2ab + b^2
\end{aligned}
$$

**차의 제곱.** 같은 방법으로

$$
\begin{aligned}
(a-b)(a-b) &= a^2 - ab - ba + b^2 \\
&= a^2 - 2ab + b^2
\end{aligned}
$$

**넓이로 보기 (차의 제곱).** 한 변이 $a$인 정사각형에서 폭이 $b$인 부분을 떼어 내면 한 변이 $a-b$인 정사각형(파랑)이 남습니다.

```figure
caption (a−b)² = a² − ① − ② − ③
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
poly P-Q-R-S
seg U-V X-Y
text 2 6.6 "a−b"
text 5 6.6 "b"
text -0.8 4 "a−b"
text -0.6 1 "b"
text 2 4 "(a−b)²"
text 5 4.4 "①"
text 5 3.6 "b(a−b)"
text 1.3 1 "②"
text 2.5 1 "b(a−b)"
text 5 1.4 "③"
text 5 0.6 "b²"
```

$$
\begin{aligned}
(a-b)^2 &= a^2 - 2b(a-b) - b^2 \\
&= a^2 - 2ab + 2b^2 - b^2 \\
&= a^2 - 2ab + b^2
\end{aligned}
$$

**부호가 바뀐 경우.** $-a-b = -(a+b)$이고 $(-1)^2 = 1$이므로 $(-a-b)^2 = (a+b)^2$입니다. 마찬가지로 $(-a+b)^2 = \{-(a-b)\}^2 = (a-b)^2$입니다.

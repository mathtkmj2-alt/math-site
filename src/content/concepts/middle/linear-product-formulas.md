---
title: 곱셈 공식 (두 일차식의 곱)
level: middle
grade: 중3
category: 다항식의 곱셈과 인수분해
summary: (x+a)(x+b)를 전개하면 x의 계수는 두 상수의 합, 상수항은 두 상수의 곱입니다. x의 계수가 1이 아니면 (ax+b)(cx+d)=acx²+(ad+bc)x+bd를 씁니다.
formula: '\begin{aligned}&(x+a)(x+b) = x^2 + (a+b)x + ab \\ &(ax+b)(cx+d) \\ &\quad = acx^2 + (ad+bc)x + bd\end{aligned}'
formulas:
  - name: x의 계수가 1인 두 일차식의 곱
    tex: '(x+a)(x+b) = x^2 + (a+b)x + ab'
    note: '$x$의 계수 = 두 상수의 **합**, 상수항 = 두 상수의 **곱**'
  - name: x의 계수가 1이 아닌 두 일차식의 곱
    tex: '\begin{aligned}&(ax+b)(cx+d) \\ &\quad = acx^2 + (ad+bc)x + bd\end{aligned}'
    note: '$x^2$의 계수 = $x$의 계수끼리의 곱, 상수항 = 상수항끼리의 곱, $x$의 계수 = 엇갈려 곱한 $ad$와 $bc$의 합'
points:
  - '$(x+a)(x+b)$ 공식은 $(ax+b)(cx+d)$ 공식에서 $x$의 계수가 모두 1인 경우'
  - '$x$ 대신 다른 문자나 $x$, $y$가 섞인 식에도 그대로 씀. 예) $(x+ay)(x+by) = x^2 + (a+b)xy + aby^2$'
  - '공식이 생각나지 않으면 분배법칙으로 전개한 뒤 동류항을 모아도 같은 결과'
order: 332
figure: |
  point P 0 0 -
  point Q 6.5 0 -
  point R 6.5 5 -
  point S 0 5 -
  point U 4 0 -
  point V 4 5 -
  point X 0 1.5 -
  point Y 6.5 1.5 -
  point M 4 1.5 -
  fill X-M-V-S 1
  fill U-Q-Y-M 2
  fill M-Y-R-V 3
  fill P-U-M-X 3
  poly P-Q-R-S
  seg U-V X-Y
  text 2 5.6 "ax"
  text 5.25 5.6 "b"
  text -0.7 3.25 "cx"
  text -0.6 0.75 "d"
  text 2 3.25 "acx²"
  text 5.25 3.25 "bcx"
  text 2 0.75 "adx"
  text 5.25 0.75 "bd"
prerequisites: [middle/polynomial-multiplication]
---

## 개념

일차식 두 개의 곱은 전개하면 이차식이 됩니다. 계수와 상수항이 어떻게 만들어지는지 정리한 것이 아래 두 공식입니다.

$$
(x+a)(x+b) = x^2 + (a+b)x + ab
$$

$$
\begin{aligned}
&(ax+b)(cx+d) \\
&= acx^2 + (ad+bc)x + bd
\end{aligned}
$$

## 유도 과정

**$(x+a)(x+b)$.** 각 항을 하나씩 곱한 뒤 $x$가 있는 항끼리 모읍니다.

$$
\begin{aligned}
(x+a)(x+b) &= x^2 + bx + ax + ab \\
&= x^2 + (a+b)x + ab
\end{aligned}
$$

```figure
caption (x+a)(x+b) = x² + ax + bx + ab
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
```

**$(ax+b)(cx+d)$.** 같은 방법으로 전개합니다. 위쪽 상자의 그림처럼 가로 $ax+b$, 세로 $cx+d$인 직사각형을 네 칸으로 나눈 넓이의 합과 같습니다.

$$
\begin{aligned}
&(ax+b)(cx+d) \\
&= acx^2 + adx + bcx + bd \\
&= acx^2 + (ad+bc)x + bd
\end{aligned}
$$

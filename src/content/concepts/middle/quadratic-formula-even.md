---
title: 짝수 공식
level: middle
grade: 중3
category: 이차방정식
summary: x의 계수가 짝수(b=2b′)인 이차방정식 ax²+2b′x+c=0의 근은 x=(−b′±√(b′²−ac))/a로 더 간단히 구할 수 있습니다.
formula: '\begin{aligned}&ax^2 + 2b''x + c = 0 \\ &\Rightarrow x = \frac{-b'' \pm \sqrt{b''^2 - ac}}{a}\end{aligned}'
formulas:
  - name: 짝수 공식 (x의 계수가 짝수일 때 근의 공식)
    tex: 'x = \frac{-b'' \pm \sqrt{b''^2 - ac}}{a}'
    note: '이차방정식 $ax^2 + 2b''x + c = 0$ ($a \ne 0$), 단 $b''^2 - ac \ge 0$'
points:
  - '$x$의 계수 $b$가 짝수이면 $b'' = \dfrac{b}{2}$로 놓음'
  - '근의 공식에서 분자·분모를 2로 약분한 것과 같음'
order: 562
prerequisites: [middle/quadratic-formula]
---

## 공식

$x$의 계수가 짝수, 즉 $b = 2b'$인 이차방정식 $ax^2 + 2b'x + c = 0$ ($a \ne 0$)의 근은

$$
x = \frac{-b' \pm \sqrt{b'^2 - ac}}{a} \quad (\text{단, } b'^2 - ac \ge 0)
$$

예를 들어 $3x^2 - 10x + 2 = 0$은 $a = 3$, $b' = -5$, $c = 2$이므로

$$
x = \frac{5 \pm \sqrt{25 - 6}}{3} = \frac{5 \pm \sqrt{19}}{3}
$$

## 유도 과정

근의 공식에 $b = 2b'$를 넣습니다.

$$
\begin{aligned}
x &= \frac{-2b' \pm \sqrt{(2b')^2 - 4ac}}{2a} \\
&= \frac{-2b' \pm \sqrt{4(b'^2 - ac)}}{2a} \\
&= \frac{-2b' \pm 2\sqrt{b'^2 - ac}}{2a} \\
&= \frac{-b' \pm \sqrt{b'^2 - ac}}{a}
\end{aligned}
$$

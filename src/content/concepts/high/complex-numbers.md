---
title: 복소수와 그 연산
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 제곱해서 −1이 되는 수 i를 도입하면 a+bi 꼴의 복소수를 만들 수 있습니다. 복소수의 사칙연산은 i를 문자처럼 계산하고 i²=−1로 바꾸며, 나눗셈은 켤레복소수를 곱해 분모를 실수로 만듭니다.
formula: '\begin{aligned}&i^2 = -1,\quad \sqrt{-a} = \sqrt{a}\,i\ (a > 0) \\ &z = a + bi,\quad \overline{z} = a - bi \\ &a + bi = c + di \iff a = c,\ b = d\end{aligned}'
formulas:
  - name: 허수단위
    tex: 'i^2 = -1'
  - name: 음수의 제곱근
    tex: '\sqrt{-a} = \sqrt{a}\,i'
    note: '$a > 0$'
  - name: 켤레복소수
    tex: 'z = a + bi,\quad \overline{z} = a - bi'
  - name: 복소수가 서로 같을 조건
    tex: 'a + bi = c + di \iff a = c,\ b = d'
    note: '$a, b, c, d$는 실수'
points:
  - '**복소수** $a + bi$ ($a, b$는 실수): $a$는 실수부분, $b$는 허수부분'
  - '$b = 0$이면 실수, $b \neq 0$이면 **허수**'
  - '$\overline{z}$는 $z$의 **켤레복소수**. 나눗셈은 분모의 켤레복소수를 분모·분자에 곱함'
  - '계산은 $i$를 문자처럼 다루고 $i^2$을 $-1$로 바꿈'
order: 1010
prerequisites: [middle/square-roots, high/polynomial-arithmetic]
---

## 개념

실수는 제곱하면 $0$ 이상이므로 $x^2 = -1$을 만족하는 실수는 없습니다. 그래서 제곱하여 $-1$이 되는 새로운 수를 생각하고, 이것을 **허수단위** $i$라고 합니다.

$$
i^2 = -1
$$

**복소수**: 실수 $a, b$에 대하여 $a + bi$ 꼴의 수를 복소수라 하고, $a$를 **실수부분**, $b$를 **허수부분**이라고 합니다.

- $b = 0$이면 $a + 0i = a$로 실수입니다.
- $b \neq 0$이면 **허수**라고 합니다. 특히 $a = 0$, $b \neq 0$인 $bi$를 순허수라고 부르기도 합니다.

**음수의 제곱근**: $a > 0$일 때 $\sqrt{-a} = \sqrt{a}\,i$로 정합니다. $(\sqrt{a}\,i)^2 = a \cdot i^2 = -a$이므로 $-a$의 제곱근은 $\pm\sqrt{a}\,i$입니다.

**복소수가 서로 같을 조건**: $a, b, c, d$가 실수일 때

$$
a + bi = c + di \iff a = c,\ b = d
$$

**켤레복소수**: $z = a + bi$에 대하여 허수부분의 부호만 바꾼 $a - bi$를 $z$의 켤레복소수라 하고 $\overline{z}$로 씁니다.

## 사칙연산

$i$를 문자처럼 다루어 계산하고, $i^2$이 나오면 $-1$로 바꿉니다. ($a, b, c, d$는 실수)

$$
\begin{aligned}
&(a+bi) + (c+di) \\
&= (a+c) + (b+d)i
\end{aligned}
$$

$$
\begin{aligned}
&(a+bi)(c+di) \\
&= ac + adi + bci + bdi^2 \\
&= (ac - bd) + (ad + bc)i
\end{aligned}
$$

뺄셈도 덧셈과 같이 실수부분끼리, 허수부분끼리 계산합니다.

## 나눗셈은 왜 켤레복소수를 곱할까?

**1단계.** 복소수와 그 켤레복소수를 곱하면 실수가 됩니다.

$$
\begin{aligned}
(c + di)(c - di) &= c^2 - d^2i^2 \\
&= c^2 + d^2
\end{aligned}
$$

$c + di \neq 0$이면 $c^2 + d^2 > 0$입니다.

**2단계.** 분모가 $c + di$인 분수의 분모와 분자에 $c - di$를 곱하면 분모가 양의 실수 $c^2 + d^2$이 되어, 결과를 $\square + \triangle i$ 꼴로 정리할 수 있습니다. 분수의 분모를 유리화하는 것과 같은 생각입니다.

## 예시

**예 1.** 곱셈

$$
\begin{aligned}
(2 + 3i)(1 - 2i) &= 2 - 4i + 3i - 6i^2 \\
&= 2 - i + 6 = 8 - i
\end{aligned}
$$

**예 2.** 나눗셈

$$
\begin{aligned}
\frac{1 + 2i}{3 - i} &= \frac{(1+2i)(3+i)}{(3-i)(3+i)} \\
&= \frac{3 + i + 6i + 2i^2}{9 + 1} \\
&= \frac{1 + 7i}{10}
\end{aligned}
$$

즉 $\dfrac{1}{10} + \dfrac{7}{10}i$입니다.

**예 3.** $i$의 거듭제곱은 네 번마다 반복됩니다.

$$
i^1 = i,\ i^2 = -1,\ i^3 = -i,\ i^4 = 1
$$

## 자주 하는 실수

- $\sqrt{a}\sqrt{b} = \sqrt{ab}$는 $a, b$가 **둘 다 음수**일 때 성립하지 않습니다. 반드시 먼저 $i$로 바꾼 뒤 계산합니다.

$$
\begin{aligned}
\sqrt{-2}\,\sqrt{-3} &= \sqrt{2}\,i \cdot \sqrt{3}\,i \\
&= \sqrt{6}\,i^2 = -\sqrt{6}
\end{aligned}
$$

- 복소수가 같을 조건은 $a, b, c, d$가 **실수**일 때만 쓸 수 있습니다.
- 허수에는 대소 관계가 없습니다. $2i > i$와 같은 식은 의미가 없습니다.

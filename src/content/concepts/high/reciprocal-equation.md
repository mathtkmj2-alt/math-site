---
title: 상반방정식
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: ax⁴+bx³+cx²+bx+a=0처럼 가운데 항을 중심으로 계수가 좌우 대칭인 사차방정식은 양변을 x²으로 나눈 뒤 x+1/x=X로 치환하여 풉니다.
formula: '\begin{aligned}&ax^4 + bx^3 + cx^2 + bx + a = 0 \\ &\Rightarrow aX^2 + bX + c - 2a = 0\ \left(X = x + \tfrac{1}{x}\right)\end{aligned}'
formulas:
  - name: 사차 상반방정식
    tex: 'ax^4 + bx^3 + cx^2 + bx + a = 0'
    note: '$a \neq 0$'
  - name: 양변을 $x^2$으로 나누기
    tex: 'a\left(x^2 + \frac{1}{x^2}\right) + b\left(x + \frac{1}{x}\right) + c = 0'
  - name: 제곱의 변형
    tex: 'x^2 + \frac{1}{x^2} = \left(x + \frac{1}{x}\right)^2 - 2'
  - name: 치환한 방정식
    tex: 'aX^2 + bX + c - 2a = 0'
    note: '$X = x + \dfrac{1}{x}$'
points:
  - '**상반방정식**: 가운데 항 $cx^2$을 중심으로 각 항의 계수가 좌우 대칭인 방정식 (교육과정 밖의 내용)'
  - '**풀이 순서**: (i) 양변을 $x^2$으로 나눔 (ii) $x^2 + \dfrac{1}{x^2} = \left(x + \dfrac{1}{x}\right)^2 - 2$로 정리한 뒤 $x + \dfrac{1}{x} = X$로 치환 (iii) $X$에 대한 이차방정식을 풂 (iv) 구한 $X$를 $x + \dfrac{1}{x} = X$에 대입하여 $x$를 구함'
  - '$a \neq 0$이므로 $x = 0$은 근이 아님. 따라서 양변을 $x^2$으로 나눌 수 있음'
  - '$x + \dfrac{1}{x} = X$의 양변에 $x$를 곱하면 $x^2 - Xx + 1 = 0$'
order: 1204
prerequisites: [high/quartic-substitution]
---

## 개념

계수가 $a, b, c, b, a$처럼 앞뒤로 대칭인 사차방정식을 **상반방정식**이라고 합니다. 가운데 항의 차수인 $x^2$으로 나누면 $x$와 $\dfrac{1}{x}$이 짝을 이루므로 $x + \dfrac{1}{x}$로 치환할 수 있습니다.

## 유도 과정

$ax^4 + bx^3 + cx^2 + bx + a = 0$에서 $x = 0$을 넣으면 $a = 0$이 되어 모순이므로 $x \neq 0$입니다. 양변을 $x^2$으로 나누면

$$
\begin{aligned}
&ax^2 + bx + c + \frac{b}{x} + \frac{a}{x^2} = 0 \\
&a\left(x^2 + \frac{1}{x^2}\right) + b\left(x + \frac{1}{x}\right) + c = 0
\end{aligned}
$$

$x^2 + \dfrac{1}{x^2} = \left(x + \dfrac{1}{x}\right)^2 - 2$이므로 $x + \dfrac{1}{x} = X$로 놓으면

$$
\begin{aligned}
&a(X^2 - 2) + bX + c = 0 \\
&aX^2 + bX + c - 2a = 0
\end{aligned}
$$

이 이차방정식의 각 근 $X$에 대하여 $x^2 - Xx + 1 = 0$을 풀면 네 근을 얻습니다.

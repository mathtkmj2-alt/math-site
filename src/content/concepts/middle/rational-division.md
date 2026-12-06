---
title: 유리수의 나눗셈과 역수
level: middle
grade: 중1
category: 정수와 유리수
summary: 부호가 같은 두 수의 나눗셈은 절댓값의 몫에 +를, 부호가 다른 두 수의 나눗셈은 −를 붙입니다. 곱이 1인 두 수를 서로의 역수라 하고, 나눗셈은 나누는 수의 역수를 곱하여 계산합니다.
formula: '\begin{aligned}&\dfrac{b}{a}\text{의 역수} = \dfrac{a}{b} \\ &x \div \dfrac{b}{a} = x \times \dfrac{a}{b}\end{aligned}'
formulas:
  - name: 부호가 같은 두 수의 나눗셈
    tex: '\begin{aligned}&(+a)\div(+b) = +(a\div b) \\ &(-a)\div(-b) = +(a\div b)\end{aligned}'
    note: '$a > 0$, $b > 0$. 절댓값의 몫에 $+$'
  - name: 부호가 다른 두 수의 나눗셈
    tex: '\begin{aligned}&(+a)\div(-b) = -(a\div b) \\ &(-a)\div(+b) = -(a\div b)\end{aligned}'
    note: '$a > 0$, $b > 0$. 절댓값의 몫에 $-$'
  - name: 0을 나누기
    tex: '0 \div a = 0'
    note: '$a \neq 0$. 0으로 나누는 것은 생각하지 않음'
  - name: 역수
    tex: '\dfrac{b}{a} \times \dfrac{a}{b} = 1'
    note: '$a \neq 0$, $b \neq 0$. $\frac{b}{a}$와 $\frac{a}{b}$는 서로의 역수'
  - name: 역수를 이용한 나눗셈
    tex: 'x \div \dfrac{b}{a} = x \times \dfrac{a}{b}'
    note: '나누는 수를 역수로 바꾸어 곱셈으로 계산'
  - name: 두 수의 부호
    tex: '\begin{aligned}&a\times b > 0 \Rightarrow \text{같은 부호} \\ &a\times b < 0 \Rightarrow \text{다른 부호}\end{aligned}'
    note: '같은 부호: $a>0, b>0$ 또는 $a<0, b<0$ / 다른 부호: $a>0, b<0$ 또는 $a<0, b>0$'
points:
  - '**역수**: 두 수의 곱이 1일 때, 한 수를 다른 수의 역수라 함'
  - '분수의 역수는 분모와 분자를 바꾼 수이고, **부호는 바뀌지 않음** ($-\frac{3}{5}$의 역수는 $-\frac{5}{3}$)'
  - '정수는 분모가 1인 분수로, 소수는 분수로, 대분수는 가분수로 고쳐서 역수를 구함'
  - '**0의 역수는 없음** (0에 어떤 수를 곱해도 1이 될 수 없음)'
  - '0을 0이 아닌 수로 나눈 몫은 항상 0'
  - '나눗셈에서는 교환법칙과 결합법칙이 성립하지 않음'
order: 128
prerequisites: [middle/signed-number-operations]
---

## 개념

$$
\begin{aligned}
(-36)\div(-4) &= +(36\div4) = +9 \\
(+36)\div(-4) &= -(36\div4) = -9
\end{aligned}
$$

분수로 나눌 때는 역수를 곱합니다.

$$
\begin{aligned}
\left(-\dfrac{4}{9}\right)\div\left(+\dfrac{2}{3}\right)
&= \left(-\dfrac{4}{9}\right)\times\left(+\dfrac{3}{2}\right) \\
&= -\left(\dfrac{4}{9}\times\dfrac{3}{2}\right) = -\dfrac{2}{3}
\end{aligned}
$$

## 왜 그럴까?

**나눗셈의 부호.** $a\div b = c$는 $b\times c = a$라는 뜻입니다. $(-36)\div(-4) = c$이면 $(-4)\times c = -36$이므로 $c = +9$입니다. 그래서 나눗셈의 부호 규칙은 곱셈과 같습니다.

**역수를 곱하는 까닭.** $x \div \dfrac{b}{a} = c$이면 $x = \dfrac{b}{a}\times c$입니다. 양변에 $\dfrac{a}{b}$를 곱하면 $\dfrac{a}{b}\times\dfrac{b}{a} = 1$이므로 $c = x\times\dfrac{a}{b}$입니다.

**두 수의 부호.** 곱이 양수이려면 부호가 같아야 하고, 음수이려면 부호가 달라야 합니다. 나눗셈도 부호 규칙이 같으므로 $a\div b$의 부호로 같은 판단을 할 수 있습니다.

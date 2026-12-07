---
title: 조립제법
level: high
grade: 공통수학1
category: 다항식
summary: 다항식을 일차식으로 나눌 때 직접 나눗셈을 하지 않고 계수만 이용해 몫과 나머지를 구하는 방법입니다. ax+b로 나눌 때는 x+b/a로 조립제법을 한 뒤 몫만 a로 나눕니다.
formula: '\begin{aligned}&P(x) = (x-k)Q(x) + R \\ &P(x) = (ax + b) \cdot \frac{1}{a}Q(x) + R\end{aligned}'
formulas:
  - name: '$x - k$로 나눌 때'
    tex: 'P(x) = (x-k)Q(x) + R'
    note: '조립제법의 맨 아래 줄: 마지막 수가 $R$, 그 앞의 수들이 $Q(x)$의 계수'
  - name: '$ax + b$로 나눌 때'
    tex: '\begin{aligned}P(x) &= \left(x + \frac{b}{a}\right)Q(x) + R \\ &= (ax + b) \cdot \frac{1}{a}Q(x) + R\end{aligned}'
    note: '$a \neq 0$. $ax + b$로 나눈 몫은 $\frac{1}{a}Q(x)$, 나머지는 $R$'
figure: |
  size 280 150
  text 0.35 2.0 "k"
  text 1.6 2.0 "a"
  text 3.0 2.0 "b"
  text 4.4 2.0 "c"
  text 5.8 2.0 "d"
  text 3.0 1.25 "kq₂"
  text 4.4 1.25 "kq₁"
  text 5.8 1.25 "kq₀"
  text 1.6 0.45 "q₂"
  text 3.0 0.45 "q₁"
  text 4.4 0.45 "q₀"
  text 5.8 0.45 "R"
  point V1 0.8 2.4 -
  point V2 0.8 0.85 -
  point H1 0.8 0.85 -
  point H2 6.5 0.85 -
  point B1 5.2 0.85 -
  point B2 5.2 0.1 -
  seg V1-V2 H1-H2 B1-B2
  caption 몫 q₂x² + q₁x + q₀, 나머지 R
points:
  - '**조립제법**: 다항식을 일차식으로 나눌 때 계수만 이용하여 몫과 나머지를 구하는 방법'
  - '왼쪽에 $x - k = 0$이 되는 값 $k$, 오른쪽 첫째 줄에 나누어지는 식의 계수를 내림차순으로 적음. **계수가 $0$인 항은 $0$을 적음**'
  - '최고차항의 계수를 셋째 줄로 내리고, 셋째 줄의 수에 $k$를 곱해 다음 계수 아래(둘째 줄)에 적은 뒤 위아래를 더해 셋째 줄에 적기를 반복'
  - '셋째 줄의 맨 오른쪽 수가 나머지, 그 앞의 수가 몫의 계수(몫은 차수가 하나 낮음)'
  - '$ax + b$로 나눈 몫은 $x + \frac{b}{a}$로 나눈 몫의 $\frac{1}{a}$배, 나머지는 같음'
order: 1016
prerequisites: [high/polynomial-division]
---

## 왜 그럴까?

$P(x) = ax^3 + bx^2 + cx + d$를 $x - k$로 나눈다고 합시다.

**1단계. 몫과 나머지를 미지수로 놓습니다.** 삼차식을 일차식으로 나누면 몫은 이차식, 나머지는 상수이므로

$$
\begin{aligned}
P(x) &= (x - k)Q(x) + R \\
Q(x) &= q_2x^2 + q_1x + q_0
\end{aligned}
$$

**2단계. 우변을 전개합니다.**

$$
\begin{aligned}
&(x-k)(q_2x^2 + q_1x + q_0) + R \\
&= q_2x^3 + (q_1 - kq_2)x^2 \\
&\quad + (q_0 - kq_1)x + (R - kq_0)
\end{aligned}
$$

**3단계. 계수를 비교합니다.** 양변은 같은 다항식이므로 같은 차수 항의 계수가 같습니다.

$$
\begin{aligned}
a &= q_2 \\
b &= q_1 - kq_2 \\
c &= q_0 - kq_1 \\
d &= R - kq_0
\end{aligned}
$$

**4단계. 몫의 계수에 대해 풉니다.**

$$
\begin{aligned}
q_2 &= a \\
q_1 &= b + kq_2 \\
q_0 &= c + kq_1 \\
R &= d + kq_0
\end{aligned}
$$

첫 계수는 그대로 내려오고, 그다음부터는 모두 "바로 앞에서 얻은 수에 $k$를 곱해 다음 계수에 더한다"는 같은 규칙입니다. 이것이 조립제법의 표가 하는 일입니다. 차수가 더 높은 다항식도 같은 방식으로 확인됩니다.

## 일차식 $ax + b$로 나눌 때

$ax + b = a\left(x + \dfrac{b}{a}\right)$이므로 먼저 $k = -\dfrac{b}{a}$로 조립제법을 하여 $P(x) = \left(x + \dfrac{b}{a}\right)Q(x) + R$을 얻습니다. 그러면

$$
P(x) = (ax + b) \cdot \frac{1}{a}Q(x) + R
$$

이므로 $ax + b$로 나눈 몫은 $\dfrac{1}{a}Q(x)$이고, 나머지는 $R$ 그대로입니다.

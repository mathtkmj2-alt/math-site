---
title: 치환적분법
level: high
grade: 미적분Ⅱ
category: 적분법
summary: 피적분함수의 일부를 t로 바꾸어 적분을 간단하게 만드는 방법입니다. 합성함수의 미분법(연쇄법칙)을 거꾸로 쓴 것입니다.
formula: '\begin{aligned}&\int f(g(x))g''(x)\,dx = \int f(t)\,dt \\ &\int_a^b f(g(x))g''(x)\,dx = \int_{g(a)}^{g(b)} f(t)\,dt \\ &\int\frac{f''(x)}{f(x)}\,dx = \ln|f(x)| + C\end{aligned}'
formulas:
  - name: 치환적분법
    tex: '\int f(g(x))g''(x)\,dx = \int f(t)\,dt'
  - name: 정적분의 치환적분법
    tex: '\int_a^b f(g(x))g''(x)\,dx = \int_{g(a)}^{g(b)} f(t)\,dt'
  - name: 분자가 분모의 도함수인 꼴
    tex: '\int\frac{f''(x)}{f(x)}\,dx = \ln|f(x)| + C'
points:
  - '$t = g(x)$는 미분가능한 함수'
  - '정적분에서는 적분 구간도 $g(a)$, $g(b)$로 바꿈'
order: 6028
prerequisites: [high/chain-rule, high/integrals-of-functions]
---

## 공식

미분가능한 함수 $t = g(x)$에 대하여

$$
\int f(g(x))\,g'(x)\,dx = \int f(t)\,dt
$$

정적분에서는 적분 구간도 함께 바꿉니다.

$$
\int_a^b f(g(x))\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(t)\,dt
$$

이 방법을 **치환적분법**이라고 합니다. 자주 쓰는 특별한 경우는 다음과 같습니다.

$$
\int\frac{f'(x)}{f(x)}\,dx = \ln|f(x)| + C
$$

## 유도 과정

**1단계. 부정적분 하나를 정합니다.** $f(t)$의 한 부정적분을 $F(t)$라 하면 $F'(t) = f(t)$이고

$$
\int f(t)\,dt = F(t) + C
$$

**2단계. 연쇄법칙을 씁니다.** 합성함수 $F(g(x))$를 $x$로 미분하면

$$
\{F(g(x))\}' = F'(g(x))\,g'(x) = f(g(x))\,g'(x)
$$

**3단계. 거꾸로 읽습니다.** 2단계는 "$F(g(x))$가 $f(g(x))g'(x)$의 부정적분"이라는 뜻입니다.

$$
\begin{aligned}
\int f(g(x))\,g'(x)\,dx &= F(g(x)) + C \\
&= F(t) + C = \int f(t)\,dt
\end{aligned}
$$

**4단계. 기호로 기억합니다.** $t = g(x)$에서 $\dfrac{dt}{dx} = g'(x)$이므로, 이를 형식적으로 $dt = g'(x)\,dx$로 쓰면 왼쪽 식의 $g(x)$는 $t$로, $g'(x)\,dx$는 $dt$로 그대로 바뀝니다.

**5단계. 정적분.** 미적분의 기본정리에 따라

$$
\begin{aligned}
\int_a^b f(g(x))g'(x)\,dx
&= F(g(b)) - F(g(a)) \\
&= \int_{g(a)}^{g(b)} f(t)\,dt
\end{aligned}
$$

$x$가 $a$에서 $b$까지 변할 때 $t$는 $g(a)$에서 $g(b)$까지 변하므로 구간을 그에 맞게 바꾸는 것입니다.

**6단계. $\dfrac{f'}{f}$ 꼴.** $t = f(x)$로 놓으면 $dt = f'(x)\,dx$이므로

$$
\int\frac{f'(x)}{f(x)}\,dx = \int\frac1t\,dt = \ln|f(x)| + C
$$

## 예시

**예 1.** $\displaystyle\int 2x(x^2+1)^3\,dx$

$t = x^2+1$로 놓으면 $dt = 2x\,dx$입니다.

$$
\int t^3\,dt = \frac14 t^4 + C = \frac14(x^2+1)^4 + C
$$

**예 2.** $\displaystyle\int\tan x\,dx$

$\tan x = \dfrac{\sin x}{\cos x}$이고 분자가 분모 $\cos x$의 도함수에 $-1$을 곱한 것이므로

$$
\int\tan x\,dx = -\ln|\cos x| + C
$$

**예 3.** $\displaystyle\int_0^1 xe^{x^2}\,dx$

$t = x^2$으로 놓으면 $dt = 2x\,dx$, 즉 $x\,dx = \dfrac12\,dt$입니다. $x = 0$이면 $t = 0$, $x = 1$이면 $t = 1$입니다.

$$
\frac12\int_0^1 e^t\,dt = \frac12\Big[e^t\Big]_0^1 = \frac{e-1}{2}
$$

**예 4.** $\displaystyle\int_0^{\frac\pi2}\sin^2 x\cos x\,dx$

$t = \sin x$로 놓으면 $dt = \cos x\,dx$이고, 구간은 $0$에서 $1$까지입니다.

$$
\int_0^1 t^2\,dt = \Big[\frac13 t^3\Big]_0^1 = \frac13
$$

## 자주 하는 실수

- 정적분에서 $t$로 바꾸고도 구간을 그대로 두는 실수. 예 4에서 $\displaystyle\int_0^{\frac\pi2}t^2\,dt$로 쓰면 틀립니다. 구간을 바꾸지 않으려면 $x$의 식으로 되돌린 뒤 원래 구간을 넣어야 합니다.
- $dx$를 $dt$로 바꾸지 않고 $t$만 바꾸는 실수. $\displaystyle\int(x^2+1)^3\,dx$는 $g'(x) = 2x$가 없으므로 $t = x^2+1$로 치환해도 간단해지지 않습니다.
- 부정적분의 결과를 $t$로 남겨 두는 실수. 마지막에 $t = g(x)$를 다시 대입합니다.

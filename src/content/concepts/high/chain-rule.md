---
title: 합성함수의 미분법 (연쇄법칙)
level: high
grade: 미적분Ⅱ
category: 미분법
summary: 합성함수 f(g(x))의 도함수는 바깥 함수의 도함수에 안쪽 함수의 도함수를 곱한 f′(g(x))g′(x)입니다. 변화율의 곱으로 이해할 수 있습니다.
formula: '\begin{aligned}&\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx} \\ &\{f(g(x))\}'' = f''(g(x))\,g''(x) \\ &[\{f(x)\}^n]'' = n\{f(x)\}^{n-1}f''(x) \\ &\{e^{f(x)}\}'' = e^{f(x)}f''(x) \\ &\{\ln|f(x)|\}'' = \frac{f''(x)}{f(x)} \\ &(x^r)'' = rx^{r-1}\end{aligned}'
formulas:
  - name: 합성함수의 미분법
    tex: '\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}'
  - name: 합성함수의 미분법 (함수 꼴)
    tex: '\{f(g(x))\}'' = f''(g(x))\,g''(x)'
  - name: 거듭제곱 꼴의 미분
    tex: '[\{f(x)\}^n]'' = n\{f(x)\}^{n-1}f''(x)'
  - name: 지수함수 꼴의 미분
    tex: '\{e^{f(x)}\}'' = e^{f(x)}f''(x)'
  - name: 로그함수 꼴의 미분
    tex: '\{\ln|f(x)|\}'' = \frac{f''(x)}{f(x)}'
    note: '$f(x) \neq 0$'
  - name: 실수 지수 거듭제곱의 미분
    tex: '(x^r)'' = rx^{r-1}'
    note: '$x > 0$, $r$는 실수'
points:
  - '$y = f(u)$, $u = g(x)$가 미분가능하면 합성함수 $y = f(g(x))$도 미분가능'
  - '바깥 함수를 미분하되 **안쪽은 그대로 두고**, 안쪽 함수의 도함수를 곱함'
  - '특히 $x \neq 0$에서 $(\ln|x|)'' = \frac{1}{x}$'
order: 6018
prerequisites: [high/composite-functions, high/derivative-definition, high/differentiability]
---

## 공식

두 함수 $y = f(u),\ u = g(x)$가 미분가능할 때 합성함수 $y = f(g(x))$도 미분가능하고

$$
\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}
$$

$$
\{f(g(x))\}' = f'(g(x))\,g'(x)
$$

바깥 함수 $f$를 미분하되 **안쪽은 그대로 두고**, 그 뒤에 안쪽 함수의 도함수를 곱합니다.

## 유도 과정

**1단계. 증분을 정합니다.** $x$의 증분을 $\Delta x$라 하고, 이에 따른 $u$의 증분을 $\Delta u = g(x+\Delta x) - g(x)$, $y$의 증분을 $\Delta y = f(u+\Delta u) - f(u)$라 합니다.

**2단계. 평균변화율을 두 비의 곱으로 나눕니다.** $\Delta u \neq 0$이면

$$
\frac{\Delta y}{\Delta x} = \frac{\Delta y}{\Delta u}\cdot\frac{\Delta u}{\Delta x}
$$

$x$가 변할 때 $y$가 변하는 비율은, $u$에 대한 $y$의 변화 비율과 $x$에 대한 $u$의 변화 비율을 곱한 것이라는 뜻입니다.

**3단계. $\Delta x \to 0$이면 $\Delta u \to 0$임을 확인합니다.** $g$는 미분가능하므로 연속이고, 따라서 $\Delta x \to 0$일 때 $\Delta u = g(x+\Delta x)-g(x) \to 0$입니다.

**4단계. 극한을 취합니다.**

$$
\begin{aligned}
\frac{dy}{dx}
&= \lim_{\Delta x\to0}\frac{\Delta y}{\Delta u}\cdot\lim_{\Delta x\to0}\frac{\Delta u}{\Delta x} \\
&= \lim_{\Delta u\to0}\frac{\Delta y}{\Delta u}\cdot\lim_{\Delta x\to0}\frac{\Delta u}{\Delta x} \\
&= f'(u)\,g'(x) = f'(g(x))\,g'(x)
\end{aligned}
$$

> 주의: 2단계에서 $\Delta u$로 나누었으므로 이 설명은 $x$ 근처에서 $\Delta u \neq 0$인 경우에 해당합니다. $\Delta x$가 0이 아닌데도 $\Delta u = 0$이 되는 경우가 있어도 공식은 그대로 성립한다는 것이 알려져 있으며, 고등학교에서는 그 증명을 다루지 않습니다.

## 연쇄법칙에서 나오는 공식

**함수의 거듭제곱.** $u = f(x)$, $y = u^n$이면

$$
[\{f(x)\}^n]' = n\{f(x)\}^{n-1}f'(x)
$$

**지수함수, 로그함수.**

$$
\begin{aligned}
\{e^{f(x)}\}' &= e^{f(x)}f'(x) \\
\{\ln|f(x)|\}' &= \frac{f'(x)}{f(x)}
\end{aligned}
$$

(로그함수의 식은 $f(x) \neq 0$인 범위에서 성립합니다.)

특히 $x < 0$일 때 $\ln|x| = \ln(-x)$이므로 $\{\ln(-x)\}' = \dfrac{-1}{-x} = \dfrac1x$입니다. 그래서 $x \neq 0$에서 $(\ln|x|)' = \dfrac1x$입니다.

**실수 지수의 거듭제곱.** $x > 0$이고 $r$이 실수일 때 $x^r = e^{r\ln x}$이므로

$$
(x^r)' = e^{r\ln x}\cdot\frac{r}{x} = x^r\cdot\frac rx = rx^{r-1}
$$

## 예시

**예 1.** $y = (2x+1)^5$

$$
y' = 5(2x+1)^4\cdot 2 = 10(2x+1)^4
$$

**예 2.** $y = \sin(x^2)$

바깥 $\sin u$의 도함수 $\cos u$에, 안쪽 $u = x^2$의 도함수 $2x$를 곱합니다.

$$
y' = \cos(x^2)\cdot 2x = 2x\cos(x^2)
$$

**예 3.** $y = \ln(x^2+1)$

$$
y' = \frac{2x}{x^2+1}
$$

**예 4.** $y = \sqrt{x} = x^{\frac12}$ ($x > 0$)

$$
y' = \frac12 x^{-\frac12} = \frac{1}{2\sqrt x}
$$

## 자주 하는 실수

- 안쪽 함수의 도함수를 곱하는 것을 빠뜨리는 실수. $\{(2x+1)^5\}' = 5(2x+1)^4$에서 멈추면 틀립니다.
- 바깥 함수를 미분하면서 안쪽까지 바꾸는 실수. $\{\sin(x^2)\}'$을 $\cos(2x)$로 쓰는 것이 그 예입니다. 바깥을 미분할 때 안쪽 $x^2$은 그대로 둡니다.
- $\sin^2 x$와 $\sin(x^2)$을 혼동하는 실수. $(\sin^2 x)' = 2\sin x\cos x$이고 $\{\sin(x^2)\}' = 2x\cos(x^2)$입니다.

---
title: 정적분과 도형의 넓이, 입체도형의 부피
level: high
grade: 미적분Ⅱ
category: 적분법
summary: 곡선으로 둘러싸인 넓이는 두 함수의 차를 적분해서 구하고, 입체도형의 부피는 단면의 넓이 S(x)를 적분해서 구합니다.
formula: '\begin{aligned}&S = \int_a^b |f(x) - g(x)|\,dx \\ &S = \int_c^d |g(y)|\,dy \\ &V = \int_a^b S(x)\,dx\end{aligned}'
formulas:
  - name: 두 곡선 사이의 넓이
    tex: 'S = \int_a^b |f(x) - g(x)|\,dx'
  - name: '$y$축 방향으로 구하는 넓이'
    tex: 'S = \int_c^d |g(y)|\,dy'
    note: '곡선 $x = g(y)$와 $y$축 사이'
  - name: 입체의 부피
    tex: 'V = \int_a^b S(x)\,dx'
    note: '$S(x)$는 $x$축에 수직인 평면으로 자른 단면의 넓이'
points:
  - '넓이: $f(x)$, $g(x)$가 $[a, b]$에서 연속. 곡선 $x = g(y)$이면 $y$에 대해 적분'
  - '부피: $x$축에 수직인 평면으로 자른 단면의 넓이가 $S(x)$이고 $[a, b]$에서 연속일 때'
order: 6034
prerequisites: [high/riemann-sums, high/area-between-curves, high/integrals-of-functions]
---

## 공식

### 도형의 넓이

두 함수 $f(x),\ g(x)$가 닫힌구간 $[a,\ b]$에서 연속일 때, 두 곡선 $y = f(x),\ y = g(x)$와 두 직선 $x = a,\ x = b$로 둘러싸인 도형의 넓이는

$$
S = \int_a^b |f(x) - g(x)|\,dx
$$

곡선이 $x = g(y)$ 꼴로 주어지면 $y$에 대해 적분합니다. 곡선 $x = g(y)$와 $y$축, 두 직선 $y = c,\ y = d$로 둘러싸인 넓이는

$$
S = \int_c^d |g(y)|\,dy
$$

### 입체도형의 부피

어떤 입체도형을 $x$축에 수직인 평면으로 자른 단면의 넓이가 $S(x)$이고 $S(x)$가 $[a,\ b]$에서 연속이면, $x = a$에서 $x = b$까지 부분의 부피는

$$
V = \int_a^b S(x)\,dx
$$

## 유도 과정 (부피)

**1단계. 입체를 얇게 썹니다.** 구간 $[a,\ b]$를 $n$등분하여 $\Delta x = \dfrac{b-a}{n}$, $x_k = a + k\Delta x$라 하고, 각 점 $x = x_k$에서 $x$축에 수직인 평면으로 입체를 자릅니다. 그러면 입체는 두께가 $\Delta x$인 $n$개의 얇은 조각으로 나뉩니다.

**2단계. 각 조각을 기둥으로 어림합니다.** $k$번째 조각은 두께가 아주 얇으므로, 밑면의 넓이가 $S(x_k)$이고 높이가 $\Delta x$인 기둥과 거의 같습니다. 기둥의 부피는 (밑넓이) × (높이)이므로 $S(x_k)\Delta x$입니다.

**3단계. 모두 더합니다.**

$$
V \approx \sum_{k=1}^{n} S(x_k)\,\Delta x
$$

**4단계. 극한을 취합니다.** $n$이 커질수록 조각이 얇아져 어림이 정확해집니다. 구분구적법에 따라 $S(x)$가 연속이면 이 합의 극한은 정적분이므로

$$
V = \lim_{n\to\infty}\sum_{k=1}^{n} S(x_k)\Delta x = \int_a^b S(x)\,dx
$$

넓이 공식도 같은 생각입니다. 폭 $\Delta x$, 높이 $|f(x_k) - g(x_k)|$인 가는 직사각형들의 합의 극한이 $\displaystyle\int_a^b|f(x)-g(x)|\,dx$입니다.

## 예시

**예 1. 넓이.** 곡선 $y = \ln x$와 $x$축, 직선 $x = e$로 둘러싸인 넓이

$y = \ln x$는 $x = 1$에서 $x$축과 만나고 $1 \le x \le e$에서 $\ln x \ge 0$입니다. 부분적분법의 결과 $\displaystyle\int\ln x\,dx = x\ln x - x + C$를 쓰면

$$
\begin{aligned}
\int_1^e\ln x\,dx &= \Big[x\ln x - x\Big]_1^e \\
&= (e - e) - (0 - 1) = 1
\end{aligned}
$$

같은 넓이를 $y$에 대해 구할 수도 있습니다. 직사각형 $0 \le x \le e,\ 0 \le y \le 1$의 넓이 $e$에서, 곡선 $x = e^y$와 $y$축 사이의 넓이 $\displaystyle\int_0^1 e^y\,dy = e - 1$을 빼면 $e - (e-1) = 1$입니다.

**예 2. 두 곡선 사이의 넓이.** $y = \sin x$와 $y = \cos x$로 둘러싸인 부분 $\left(\dfrac\pi4 \le x \le \dfrac{5\pi}{4}\right)$

이 구간에서 $\sin x \ge \cos x$이므로

$$
\begin{aligned}
&\int_{\frac\pi4}^{\frac{5\pi}{4}}(\sin x - \cos x)\,dx \\
&= \Big[-\cos x - \sin x\Big]_{\frac\pi4}^{\frac{5\pi}{4}} \\
&= \sqrt2 - (-\sqrt2) = 2\sqrt2
\end{aligned}
$$

**예 3. 원뿔의 부피.** 밑면의 반지름이 $r$, 높이가 $h$인 원뿔에서 꼭짓점을 원점, 높이 방향을 $x$축으로 잡습니다. 꼭짓점에서 거리 $x$인 곳의 단면은 반지름이 $\dfrac{r}{h}x$인 원이므로(닮음)

$$
S(x) = \pi\left(\frac rh x\right)^2 = \frac{\pi r^2}{h^2}x^2
$$

$$
V = \frac{\pi r^2}{h^2}\int_0^h x^2\,dx
= \frac{\pi r^2}{h^2}\cdot\frac{h^3}{3} = \frac13\pi r^2h
$$

중학교에서 배운 원뿔의 부피 공식과 같습니다.

**예 4. 단면이 정사각형인 입체.** $0 \le x \le \pi$에서 $x$축에 수직인 평면으로 자른 단면이 한 변의 길이가 $\sqrt{\sin x}$인 정사각형이면 $S(x) = \sin x$이므로

$$
V = \int_0^\pi\sin x\,dx = \Big[-\cos x\Big]_0^\pi = 2
$$

## 자주 하는 실수

- 넓이를 구할 때 절댓값을 무시하고 $\displaystyle\int_a^b\{f(x)-g(x)\}\,dx$를 바로 계산하는 실수. 구간 안에서 두 곡선의 위아래가 바뀌면 교점에서 구간을 나누어야 합니다.
- 부피에서 단면의 **길이**를 적분하는 실수. 적분하는 것은 단면의 **넓이** $S(x)$입니다. 예 4에서 한 변 $\sqrt{\sin x}$를 적분하면 안 됩니다.
- 단면을 자르는 방향과 적분 변수를 맞추지 않는 실수. $x$축에 수직으로 잘랐으면 $S$는 $x$의 함수이고 $dx$로 적분합니다.

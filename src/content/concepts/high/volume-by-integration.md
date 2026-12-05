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

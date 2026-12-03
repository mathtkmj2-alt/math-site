---
title: 정적분과 급수의 합 (구분구적법)
level: high
grade: 미적분Ⅱ
category: 적분법
summary: 넓이를 잘게 나눈 직사각형 넓이의 합으로 근사하고 그 극한을 구하면 정적분이 됩니다. 반대로 어떤 급수의 극한은 정적분으로 계산할 수 있습니다.
formula: '\begin{aligned}&\Delta x = \frac{b-a}{n},\quad x_k = a + k\Delta x \\ &\lim_{n\to\infty}\sum_{k=1}^{n} f(x_k)\Delta x = \int_a^b f(x)\,dx \\ &\lim_{n\to\infty}\frac1n\sum_{k=1}^{n} f\!\left(\frac kn\right) = \int_0^1 f(x)\,dx\end{aligned}'
formulas:
  - name: 구간의 분할
    tex: '\Delta x = \frac{b-a}{n},\quad x_k = a + k\Delta x'
  - name: 정적분과 급수의 관계
    tex: '\lim_{n\to\infty}\sum_{k=1}^{n} f(x_k)\Delta x = \int_a^b f(x)\,dx'
  - name: 정적분과 급수의 관계 (구간이 0부터 1까지)
    tex: '\lim_{n\to\infty}\frac1n\sum_{k=1}^{n} f\!\left(\frac kn\right) = \int_0^1 f(x)\,dx'
points:
  - '**구분구적법**: 잘게 나눈 기본 도형의 합의 극한으로 넓이(부피)를 구하는 방법'
  - '$f(x)$는 $[a, b]$에서 연속, 구간을 $n$등분'
order: 6032
prerequisites: [high/definite-integral, high/fundamental-theorem, high/sigma-notation, high/power-sums]
---

## 개념

### 구분구적법

도형을 잘게 나누어 넓이(또는 부피)가 쉬운 기본 도형들의 합으로 어림하고, 나누는 개수를 한없이 늘렸을 때의 극한으로 넓이를 구하는 방법을 **구분구적법**이라고 합니다.

### 정적분과 급수의 합

함수 $f(x)$가 닫힌구간 $[a,\ b]$에서 연속일 때, 구간을 $n$등분하여

$$
\Delta x = \frac{b-a}{n}, \quad x_k = a + k\Delta x
$$

라 하면

$$
\lim_{n\to\infty}\sum_{k=1}^{n} f(x_k)\,\Delta x = \int_a^b f(x)\,dx
$$

가 성립합니다. 특히 $a = 0,\ b = 1$이면 다음 꼴을 자주 씁니다.

$$
\lim_{n\to\infty}\frac1n\sum_{k=1}^{n} f\!\left(\frac kn\right) = \int_0^1 f(x)\,dx
$$

## 유도 과정

**1단계. 구체적인 넓이로 시작합니다.** 곡선 $y = x^2$과 $x$축, 직선 $x = 1$로 둘러싸인 넓이를 $S$라 합니다. 구간 $[0,\ 1]$을 $n$등분하면 나눈 점은 $0, \dfrac1n, \dfrac2n, \cdots, \dfrac nn = 1$이고, 작은 구간의 폭은 $\dfrac1n$입니다.

**2단계. 큰 직사각형들의 합.** $k$번째 작은 구간 $\left[\dfrac{k-1}{n},\ \dfrac kn\right]$ 위에 오른쪽 끝의 함숫값 $\left(\dfrac kn\right)^2$을 높이로 하는 직사각형을 세웁니다. $y = x^2$은 이 구간에서 증가하므로 직사각형이 곡선을 덮습니다. 넓이의 합은

$$
\begin{aligned}
S_n &= \sum_{k=1}^{n}\left(\frac kn\right)^2\cdot\frac1n
= \frac{1}{n^3}\sum_{k=1}^{n}k^2 \\
&= \frac{n(n+1)(2n+1)}{6n^3}
\end{aligned}
$$

**3단계. 작은 직사각형들의 합.** 왼쪽 끝의 함숫값 $\left(\dfrac{k-1}{n}\right)^2$을 높이로 하면 직사각형이 곡선 아래에 들어갑니다.

$$
\begin{aligned}
s_n &= \frac{1}{n^3}\sum_{k=1}^{n}(k-1)^2 \\
&= \frac{(n-1)n(2n-1)}{6n^3}
\end{aligned}
$$

**4단계. 넓이를 양쪽에서 조입니다.** 모든 $n$에 대해 $s_n \le S \le S_n$이고, 두 수열의 극한은

$$
\lim_{n\to\infty}S_n = \lim_{n\to\infty}\frac{\left(1+\frac1n\right)\left(2+\frac1n\right)}{6} = \frac{2}{6} = \frac13
$$

$s_n$도 같은 방법으로 $\dfrac13$에 수렴합니다. 따라서 $S = \dfrac13$입니다. 이 값은 $\displaystyle\int_0^1 x^2\,dx = \frac13$과 같습니다.

**5단계. 일반적인 경우.** $f$가 $[a,\ b]$에서 증가하는 함수라면 2~4단계와 똑같이

$$
\sum_{k=1}^{n} f(x_{k-1})\Delta x \le S \le \sum_{k=1}^{n} f(x_k)\Delta x
$$

이고, 두 합의 차는 가운데 항들이 지워져서

$$
\{f(b)-f(a)\}\Delta x
$$

입니다. $\Delta x = \dfrac{b-a}{n} \to 0$이므로 차가 0으로 가고, 두 합 모두 넓이 $S$로 수렴합니다. 넓이 $S$는 정적분 $\displaystyle\int_a^b f(x)\,dx$이므로 공식이 성립합니다. 감소하는 함수도 부등호 방향만 바꾸면 같습니다. ($f(x) < 0$인 부분은 넓이 대신 부호가 붙은 넓이로 생각합니다.)

> 참고: $f$가 연속이기만 하면 증가, 감소가 섞여 있어도 같은 결론이 성립한다는 것이 알려져 있습니다.

## 급수의 극한을 정적분으로 바꾸기

**1단계.** $\dfrac1n$ 또는 $\dfrac{b-a}{n}$을 $\Delta x$로 봅니다.

**2단계.** $\dfrac kn$을 포함한 부분을 $x_k$로 보고 함수 $f$와 구간을 정합니다.

**3단계.** $\displaystyle\sum$을 $\displaystyle\int$로, $\Delta x$를 $dx$로 바꾸어 계산합니다.

## 예시

**예 1.** $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}\frac{1}{n+k}$

분모를 $n$으로 묶으면 $\dfrac{1}{n+k} = \dfrac1n\cdot\dfrac{1}{1+\frac kn}$입니다. $f(x) = \dfrac{1}{1+x}$, 구간 $[0,\ 1]$이므로

$$
\int_0^1\frac{1}{1+x}\,dx = \Big[\ln(1+x)\Big]_0^1 = \ln 2
$$

**예 2.** $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}\frac2n\left(1+\frac{2k}{n}\right)^2$

$\Delta x = \dfrac2n$, $x_k = 1 + \dfrac{2k}{n}$으로 보면 $a = 1,\ b = 3,\ f(x) = x^2$입니다.

$$
\int_1^3 x^2\,dx = \Big[\frac13 x^3\Big]_1^3 = 9 - \frac13 = \frac{26}{3}
$$

## 자주 하는 실수

- 함수와 구간을 따로따로 정하는 실수. 예 2에서 $f(x) = (1+x)^2$으로 보았다면 $x_k = \dfrac{2k}{n}$이므로 구간은 $[1,\ 3]$이 아니라 $[0,\ 2]$입니다. 이렇게 맞추면 $\displaystyle\int_0^2(1+x)^2\,dx = \frac{26}{3}$으로 같은 답이 나옵니다. $x_k$와 $\Delta x$를 함께 보고 정해야 합니다.
- $\dfrac1n$을 $dx$로 바꾸는 것을 잊고 $\Delta x$의 계수를 빠뜨리는 실수. 예 2에서 $\dfrac2n$의 2를 버리면 답이 절반이 됩니다.

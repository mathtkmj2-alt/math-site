---
title: 부정적분
level: high
grade: 미적분Ⅰ
category: 적분
summary: 미분해서 f(x)가 되는 함수를 f(x)의 부정적분이라고 합니다. 부정적분은 상수 차이만큼 무수히 많으므로 적분상수 C를 붙여 나타냅니다.
formula: '\begin{aligned}&\int x^n\,dx = \frac{1}{n+1}x^{n+1} + C \\ &\int k\,dx = kx + C \\ &\int kf(x)\,dx = k\int f(x)\,dx \\ &\int \{f(x) \pm g(x)\}\,dx \\ &\quad = \int f(x)\,dx \pm \int g(x)\,dx\end{aligned}'
formulas:
  - name: '$x^n$의 부정적분'
    tex: '\int x^n\,dx = \frac{1}{n+1}x^{n+1} + C'
    note: '$n$은 0 또는 양의 정수'
  - name: 상수의 부정적분
    tex: '\int k\,dx = kx + C'
  - name: 상수배의 부정적분
    tex: '\int kf(x)\,dx = k\int f(x)\,dx'
  - name: 합과 차의 부정적분
    tex: '\begin{aligned}&\int \{f(x) \pm g(x)\}\,dx \\ &\quad = \int f(x)\,dx \pm \int g(x)\,dx\end{aligned}'
points:
  - '**부정적분**: $F''(x) = f(x)$인 $F(x)$. 모든 부정적분은 $F(x) + C$ ($C$는 적분상수)'
  - '$k$는 상수'
  - '$\frac{d}{dx}\int f(x)\,dx = f(x)$, $\int \left\{\frac{d}{dx}f(x)\right\}dx = f(x) + C$'
order: 4026
prerequisites: [high/polynomial-derivatives, high/mean-value-theorem]
---

## 개념

### 부정적분의 뜻

함수 $f(x)$에 대하여 $F'(x) = f(x)$인 함수 $F(x)$를 $f(x)$의 **부정적분**(원시함수)이라고 합니다. $F(x)$가 $f(x)$의 부정적분 중 하나이면, 모든 부정적분은

$$
\int f(x)\,dx = F(x) + C \quad (C\text{는 상수})
$$

로 나타냅니다. $C$를 **적분상수**, $f(x)$를 피적분함수라고 하며, 부정적분을 구하는 것을 **적분한다**고 합니다. 적분은 미분을 거꾸로 하는 계산입니다.

### 다항함수의 부정적분 공식

$n$이 $0$ 또는 양의 정수이고 $k$가 상수일 때

$$
\begin{aligned}
&\int x^n\,dx = \frac{1}{n+1}x^{n+1} + C \\
&\int k\,dx = kx + C \\
&\int kf(x)\,dx = k\int f(x)\,dx \\
&\int \{f(x) \pm g(x)\}\,dx \\
&\quad = \int f(x)\,dx \pm \int g(x)\,dx
\end{aligned}
$$

## 왜 그럴까?

### 1. 왜 $+C$를 붙일까?

**1단계.** 상수의 도함수는 $0$이므로, $F'(x) = f(x)$이면 $\{F(x) + C\}' = f(x)$입니다. 즉 $F(x) + C$도 모두 $f(x)$의 부정적분입니다.

**2단계.** 거꾸로, $f(x)$의 부정적분이 이것들뿐인지 확인합니다. $G(x)$도 $f(x)$의 부정적분이라고 하면

$$
\{G(x) - F(x)\}' = f(x) - f(x) = 0
$$

**3단계.** 도함수가 항상 $0$인 함수는 상수함수입니다. (평균값 정리에서 나온 결과입니다.) 따라서 $G(x) - F(x) = C$, 즉 $G(x) = F(x) + C$입니다.

**4단계.** 그래서 $f(x)$의 부정적분은 "하나를 찾은 뒤 $+C$"로 빠짐없이 나타낼 수 있습니다.

### 2. $x^n$의 부정적분

미분해서 확인하면 됩니다. $n + 1 \neq 0$이므로

$$
\left(\frac{1}{n+1}x^{n+1}\right)' = \frac{n+1}{n+1}x^n = x^n
$$

미분할 때는 지수가 내려오고 하나 줄었으므로, 적분할 때는 지수를 하나 올리고 그 수로 나눕니다.

### 3. 실수배, 합, 차

$F'(x) = f(x)$, $G'(x) = g(x)$이면 미분법에서 $\{kF(x)\}' = kf(x)$, $\{F(x) \pm G(x)\}' = f(x) \pm g(x)$이므로 성립합니다.

### 4. 미분과 적분의 관계

$$
\begin{aligned}
\frac{d}{dx}\int f(x)\,dx &= f(x) \\
\int \left\{\frac{d}{dx}f(x)\right\}dx &= f(x) + C
\end{aligned}
$$

적분한 뒤 미분하면 원래대로 돌아오지만, 미분한 뒤 적분하면 상수가 사라졌던 만큼 $C$가 붙습니다.

## 예시

**예시 1.**

$$
\begin{aligned}
&\int (3x^2 - 4x + 5)\,dx \\
&= 3 \cdot \frac{x^3}{3} - 4 \cdot \frac{x^2}{2} + 5x + C \\
&= x^3 - 2x^2 + 5x + C
\end{aligned}
$$

검산: $(x^3 - 2x^2 + 5x + C)' = 3x^2 - 4x + 5$

**예시 2.** $f'(x) = 2x + 1$이고 $f(0) = 3$인 함수 $f(x)$를 구합니다.

$f(x) = \displaystyle\int (2x + 1)\,dx = x^2 + x + C$이고, $f(0) = C = 3$이므로 $f(x) = x^2 + x + 3$입니다. 조건이 하나 주어지면 적분상수가 하나로 정해집니다.

## 자주 하는 실수

- 적분상수 $C$를 빠뜨리는 것.
- 곱을 각각 적분하는 것. $\displaystyle\int x(x+1)\,dx$는 먼저 $x^2 + x$로 전개한 뒤 적분합니다.
- 지수를 올리고 나누는 것을 잊는 것. $\displaystyle\int x^2\,dx = \frac{x^3}{3} + C$이지 $x^3 + C$가 아닙니다.

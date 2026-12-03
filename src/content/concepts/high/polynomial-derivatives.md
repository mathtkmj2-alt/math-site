---
title: 도함수와 다항함수의 미분법
level: high
grade: 미적분Ⅰ
category: 미분
summary: 각 x에 미분계수 f'(x)를 대응시킨 함수가 도함수입니다. xⁿ의 도함수는 nxⁿ⁻¹이고, 실수배·합·차의 미분법과 함께 쓰면 모든 다항함수를 미분할 수 있습니다.
formula: '\begin{aligned}&f''(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h} \\ &(x^n)'' = nx^{n-1},\quad (c)'' = 0 \\ &\{cf(x)\}'' = cf''(x) \\ &\{f(x) \pm g(x)\}'' = f''(x) \pm g''(x)\end{aligned}'
formulas:
  - name: 도함수의 정의
    tex: 'f''(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}'
  - name: 거듭제곱과 상수의 미분
    tex: '(x^n)'' = nx^{n-1},\quad (c)'' = 0'
    note: '$n$은 양의 정수, $c$는 상수'
  - name: 상수배의 미분
    tex: '\{cf(x)\}'' = cf''(x)'
  - name: 합과 차의 미분
    tex: '\{f(x) \pm g(x)\}'' = f''(x) \pm g''(x)'
points:
  - '**도함수**: 각 $x$에 미분계수 $f''(x)$를 대응시킨 함수. $y''$, $\frac{dy}{dx}$, $\frac{d}{dx}f(x)$로도 씀'
order: 4010
prerequisites: [high/derivative-definition, high/polynomial-arithmetic]
---

## 개념

### 도함수

함수 $f(x)$가 정의역의 모든 $x$에서 미분가능할 때, 각 $x$에 미분계수 $f'(x)$를 대응시키는 새로운 함수를 $f(x)$의 **도함수**라고 합니다.

$$
f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}
$$

도함수는 $f'(x)$, $y'$, $\dfrac{dy}{dx}$, $\dfrac{d}{dx}f(x)$로 나타냅니다. 도함수를 구하는 것을 **미분한다**고 합니다.

### 미분법 공식

$n$이 양의 정수이고 $c$가 상수일 때

$$
\begin{aligned}
&(x^n)' = nx^{n-1}, \quad (c)' = 0 \\
&\{cf(x)\}' = cf'(x) \\
&\{f(x) \pm g(x)\}' = f'(x) \pm g'(x)
\end{aligned}
$$

($n = 1$이면 $(x)' = 1$입니다.)

## 유도 과정

### $(x^n)' = nx^{n-1}$

**1단계.** 도함수의 정의에 $f(x) = x^n$을 넣습니다.

$$
f'(x) = \lim_{h \to 0} \frac{(x + h)^n - x^n}{h}
$$

**2단계.** 분자를 인수분해합니다. 곱셈 공식

$$
\begin{aligned}
&a^n - b^n \\
&= (a - b)(a^{n-1} + a^{n-2}b + \cdots + b^{n-1})
\end{aligned}
$$

에 $a = x + h$, $b = x$를 넣으면 $a - b = h$입니다. (오른쪽 괄호를 전개하면 가운데 항이 모두 지워져서 $a^n - b^n$만 남으므로 이 공식이 성립합니다.)

**3단계.** 분모의 $h$와 약분합니다. $h \neq 0$이므로 약분할 수 있습니다.

$$
\begin{aligned}
&\frac{(x + h)^n - x^n}{h} \\
&= (x+h)^{n-1} + (x+h)^{n-2}x + \cdots + x^{n-1}
\end{aligned}
$$

**4단계.** 이제 $h \to 0$이면 오른쪽 각 항은 모두 $x^{n-1}$로 갑니다. 항이 $a^{n-1}$부터 $b^{n-1}$까지 모두 $n$개이므로

$$
f'(x) = \underbrace{x^{n-1} + \cdots + x^{n-1}}_{n\text{개}} = nx^{n-1}
$$

### 상수함수

$f(x) = c$이면 $f(x + h) - f(x) = c - c = 0$이므로 $f'(x) = \displaystyle\lim_{h \to 0} \frac{0}{h} = 0$입니다. 그래프가 수평선이므로 접선의 기울기가 $0$인 것과 같습니다.

### 실수배, 합, 차

$f(x)$와 $g(x)$가 미분가능하면, 합의 평균변화율을 두 개로 나누어 쓸 수 있습니다.

$$
\begin{aligned}
&\frac{\{f(x+h) + g(x+h)\} - \{f(x) + g(x)\}}{h} \\
&= \frac{f(x+h) - f(x)}{h} + \frac{g(x+h) - g(x)}{h}
\end{aligned}
$$

$h \to 0$이면 두 항이 각각 $f'(x)$, $g'(x)$로 수렴하므로 극한의 성질에서 $\{f(x) + g(x)\}' = f'(x) + g'(x)$입니다. 차와 실수배도 같은 방법으로 보입니다.

## 예시

**예시 1.** $f(x) = 2x^3 - 5x^2 + 4x - 7$을 미분합니다. 각 항을 따로 미분하고 계수는 그대로 곱합니다.

$$
\begin{aligned}
f'(x) &= 2 \cdot 3x^2 - 5 \cdot 2x + 4 \cdot 1 - 0 \\
&= 6x^2 - 10x + 4
\end{aligned}
$$

**예시 2.** 위 함수의 $x = 1$에서의 미분계수는 도함수에 $x = 1$을 넣어 $f'(1) = 6 - 10 + 4 = 0$입니다. 정의대로 극한을 계산할 필요가 없습니다.

## 자주 하는 실수

- 상수항을 미분해서 그대로 남기는 것. 상수의 도함수는 $0$입니다.
- $(x^3)' = 3x^3$처럼 지수를 낮추지 않는 것. 지수는 앞으로 내려오고 하나 줄어듭니다.
- 곱을 각각 미분해서 곱하는 것. $\{f(x)g(x)\}' \neq f'(x)g'(x)$이며, 곱은 곱의 미분법을 따로 씁니다.

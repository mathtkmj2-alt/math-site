---
title: 곱의 미분법
level: high
grade: 미적분Ⅰ
category: 미분
summary: 두 함수의 곱을 미분하면 '앞을 미분한 것×뒤'와 '앞×뒤를 미분한 것'의 합이 됩니다. 각각 미분해서 곱하면 안 됩니다.
formula: '\begin{aligned}&\{f(x)g(x)\}'' = f''(x)g(x) + f(x)g''(x) \\ &(fgh)'' = f''gh + fg''h + fgh'' \\ &[\{f(x)\}^n]'' = n\{f(x)\}^{n-1}f''(x)\end{aligned}'
formulas:
  - name: 곱의 미분법
    tex: '\{f(x)g(x)\}'' = f''(x)g(x) + f(x)g''(x)'
  - name: 세 함수의 곱의 미분법
    tex: '(fgh)'' = f''gh + fg''h + fgh'''
  - name: 거듭제곱 꼴의 미분
    tex: '[\{f(x)\}^n]'' = n\{f(x)\}^{n-1}f''(x)'
    note: '$n$은 양의 정수'
points:
  - '$f(x)$, $g(x)$가 미분가능할 때'
order: 4012
prerequisites: [high/polynomial-derivatives, high/differentiability]
---

## 공식

두 함수 $f(x)$, $g(x)$가 미분가능할 때

$$
\{f(x)g(x)\}' = f'(x)g(x) + f(x)g'(x)
$$

세 함수의 곱과 거듭제곱으로 넓히면

$$
\begin{aligned}
(fgh)' &= f'gh + fg'h + fgh' \\
[\{f(x)\}^n]' &= n\{f(x)\}^{n-1}f'(x)
\end{aligned}
$$

입니다. (마지막 식에서 $n$은 양의 정수입니다.)

## 유도 과정

**1단계.** $p(x) = f(x)g(x)$로 놓고 도함수의 정의를 씁니다.

$$
p'(x) = \lim_{h \to 0} \frac{f(x+h)g(x+h) - f(x)g(x)}{h}
$$

**2단계.** 분자를 $f$의 변화량과 $g$의 변화량으로 나누기 위해 $f(x)g(x+h)$를 **빼고 더합니다.** 값은 그대로입니다.

$$
\begin{aligned}
&f(x+h)g(x+h) - f(x)g(x) \\
&= f(x+h)g(x+h) - f(x)g(x+h) \\
&\quad + f(x)g(x+h) - f(x)g(x) \\
&= \{f(x+h) - f(x)\}g(x+h) \\
&\quad + f(x)\{g(x+h) - g(x)\}
\end{aligned}
$$

**3단계.** 양변을 $h$로 나눕니다.

$$
\begin{aligned}
&\frac{p(x+h) - p(x)}{h} \\
&= \frac{f(x+h) - f(x)}{h} \cdot g(x+h) \\
&\quad + f(x) \cdot \frac{g(x+h) - g(x)}{h}
\end{aligned}
$$

**4단계.** $h \to 0$일 때 각 부분의 극한을 구합니다.
- $\dfrac{f(x+h) - f(x)}{h} \to f'(x)$, $\dfrac{g(x+h) - g(x)}{h} \to g'(x)$ (미분가능하므로)
- $g(x+h) \to g(x)$: $g(x)$는 미분가능하므로 **연속**이기 때문입니다.

모두 실수로 수렴하므로 극한의 성질에서

$$
p'(x) = f'(x)g(x) + f(x)g'(x)
$$

**5단계. 세 개 이상의 곱.** $fgh = (fg) \cdot h$로 보고 공식을 두 번 쓰면

$$
\begin{aligned}
(fgh)' &= (fg)'h + (fg)h' \\
&= f'gh + fg'h + fgh'
\end{aligned}
$$

같은 함수 $f$를 $n$번 곱하면 "한 개만 미분하고 나머지는 그대로"인 항이 $n$개 생기고 모두 $\{f(x)\}^{n-1}f'(x)$이므로 $[\{f(x)\}^n]' = n\{f(x)\}^{n-1}f'(x)$입니다.

## 예시

**예시 1.** $y = (2x + 1)(x^2 - 3)$을 미분합니다.

$$
\begin{aligned}
y' &= 2(x^2 - 3) + (2x + 1) \cdot 2x \\
&= 2x^2 - 6 + 4x^2 + 2x \\
&= 6x^2 + 2x - 6
\end{aligned}
$$

검산: 먼저 전개하면 $y = 2x^3 + x^2 - 6x - 3$이고, 미분하면 $6x^2 + 2x - 6$으로 같습니다.

**예시 2.** $y = (x^2 + 1)^3$을 미분합니다. 거듭제곱 공식에서 $f(x) = x^2 + 1$, $f'(x) = 2x$이므로

$$
y' = 3(x^2 + 1)^2 \cdot 2x = 6x(x^2 + 1)^2
$$

## 자주 하는 실수

- $\{f(x)g(x)\}' = f'(x)g'(x)$로 계산하는 것. 예시 1에서 이렇게 하면 $2 \cdot 2x = 4x$가 나와 틀립니다.
- $\{(x^2 + 1)^3\}' = 3(x^2 + 1)^2$으로 끝내는 것. 괄호 안을 미분한 $2x$를 곱해야 합니다.

---
title: 부분적분법
level: high
grade: 미적분Ⅱ
category: 적분법
summary: 두 함수의 곱을 적분할 때, 곱의 미분법을 거꾸로 써서 적분하기 쉬운 꼴로 바꾸는 방법입니다.
formula: '\begin{aligned}&\int f g''\,dx = fg - \int f'' g\,dx \\ &\int_a^b f g''\,dx = \Big[fg\Big]_a^b - \int_a^b f'' g\,dx\end{aligned}'
formulas:
  - name: 부분적분법
    tex: '\int f g''\,dx = fg - \int f'' g\,dx'
  - name: 정적분의 부분적분법
    tex: '\int_a^b f g''\,dx = \Big[fg\Big]_a^b - \int_a^b f'' g\,dx'
points:
  - '$f(x)$, $g(x)$가 미분가능하고 $f''(x)$, $g''(x)$가 연속일 때'
  - '$f$는 미분해서 간단해지는 함수(다항함수, $\ln x$), $g''$은 적분하기 쉬운 함수($e^x$, $\sin x$, $\cos x$)'
  - '로그함수 → 다항함수 → 삼각함수 → 지수함수 순서로 앞쪽을 $f$로 고름'
order: 6030
prerequisites: [high/product-rule, high/integrals-of-functions]
---

## 공식

두 함수 $f(x),\ g(x)$가 미분가능하고 $f'(x),\ g'(x)$가 연속일 때

$$
\begin{aligned}
&\int f(x)g'(x)\,dx \\
&= f(x)g(x) - \int f'(x)g(x)\,dx
\end{aligned}
$$

정적분에서는

$$
\begin{aligned}
&\int_a^b f(x)g'(x)\,dx \\
&= \Big[f(x)g(x)\Big]_a^b - \int_a^b f'(x)g(x)\,dx
\end{aligned}
$$

이 방법을 **부분적분법**이라고 합니다. 곱해진 두 함수 중 하나($f$)는 **미분하고**, 다른 하나($g'$)는 **적분해서** $g$로 바꾸는 것입니다.

## 유도 과정

**1단계. 곱의 미분법을 씁니다.**

$$
\{f(x)g(x)\}' = f'(x)g(x) + f(x)g'(x)
$$

**2단계. 양변을 적분합니다.** 좌변은 어떤 함수의 도함수이므로, 그 부정적분은 원래 함수 $f(x)g(x)$입니다. (적분상수는 마지막에 한꺼번에 붙입니다.)

$$
f(x)g(x) = \int f'(x)g(x)\,dx + \int f(x)g'(x)\,dx
$$

**3단계. 구하려는 적분만 남기고 이항합니다.**

$$
\int f(x)g'(x)\,dx = f(x)g(x) - \int f'(x)g(x)\,dx
$$

**4단계. 정적분.** 1단계의 양변을 $a$에서 $b$까지 적분하면, 미적분의 기본정리에 따라 좌변은 $\Big[f(x)g(x)\Big]_a^b$가 됩니다. 이항하면 정적분 공식이 나옵니다.

## 어떤 것을 $f$로 둘까?

부분적분이 성공하려면 오른쪽의 새 적분 $\displaystyle\int f'g\,dx$가 원래보다 쉬워야 합니다. 그래서

- **미분하면 간단해지는 함수**를 $f$로 둡니다. 다항함수는 미분할수록 차수가 낮아지고, $\ln x$는 미분하면 $\dfrac1x$이 됩니다.
- **적분해도 복잡해지지 않는 함수**를 $g'$으로 둡니다. $e^x,\ \sin x,\ \cos x$가 대표적입니다.

흔히 로그함수 → 다항함수 → 삼각함수 → 지수함수 순서로 앞쪽을 $f$로 고르면 대부분 잘 됩니다.

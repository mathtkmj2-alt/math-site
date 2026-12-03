---
title: 무리수 e와 자연로그
level: high
grade: 미적분Ⅱ
category: 미분법
summary: (1 + x)^(1/x)은 x가 0에 가까워질 때 2.718…인 무리수 e에 가까워집니다. e를 밑으로 하는 로그를 자연로그 ln x라고 합니다.
formula: '\begin{aligned}&e = \lim_{x\to 0}(1+x)^{\frac{1}{x}} \\ &e = \lim_{n\to\infty}\left(1+\frac{1}{n}\right)^n \\ &\ln x = \log_e x\end{aligned}'
formulas:
  - name: '$e$의 정의'
    tex: 'e = \lim_{x\to 0}(1+x)^{\frac{1}{x}}'
  - name: '$e$의 정의 (수열 꼴)'
    tex: 'e = \lim_{n\to\infty}\left(1+\frac{1}{n}\right)^n'
  - name: 자연로그
    tex: '\ln x = \log_e x'
points:
  - '$e$는 무리수, $e = 2.718281828\cdots$'
  - '**자연로그**: $e$를 밑으로 하는 로그 $\log_e x$를 $\ln x$로 씀 ($x > 0$)'
  - '$\ln e = 1$, $\ln 1 = 0$. $y = e^x$와 $y = \ln x$는 역함수'
  - '$e$의 정의를 쓸 때는 괄호 안의 더해지는 부분과 지수가 서로 역수가 되게 맞춤'
order: 6006
prerequisites: [high/function-limits, high/logarithm-definition, high/exponential-function]
---

## 개념

### 무리수 e

$x$가 0에 한없이 가까워질 때 $(1+x)^{\frac1x}$은 일정한 값에 수렴하는 것이 알려져 있습니다. 이 극한값을 $e$로 나타냅니다.

$$
e = \lim_{x\to 0}(1+x)^{\frac{1}{x}}
$$

$e$는 무리수이고, 그 값은 $e = 2.718281828\cdots$입니다.

### 같은 극한의 다른 모양

위 식에서 $x = \dfrac{1}{n}$로 놓으면 $x \to 0+$일 때 $n \to \infty$이므로

$$
e = \lim_{n\to\infty}\left(1+\frac{1}{n}\right)^n
$$

으로도 나타낼 수 있습니다.

### 자연로그

$e$를 밑으로 하는 로그 $\log_e x$를 **자연로그**라 하고 $\ln x$로 씁니다.

$$
\ln x = \log_e x \quad (x > 0)
$$

로그의 정의에 따라 $y = \ln x \iff x = e^y$이고, $\ln e = 1,\ \ln 1 = 0$입니다. 지수함수 $y = e^x$와 로그함수 $y = \ln x$는 서로 역함수이므로 그래프가 직선 $y = x$에 대하여 대칭입니다.

## 왜 그럴까?

**1단계. 어떤 값에 가까워지는지 수치로 확인합니다.** $\left(1+\dfrac1n\right)^n$을 계산하면 다음과 같습니다.

| $n$ | $\left(1+\frac1n\right)^n$ |
|---|---|
| 1 | 2 |
| 10 | 2.5937… |
| 100 | 2.7048… |
| 1000 | 2.7169… |
| 10000 | 2.7181… |
| 100000 | 2.71826… |

$n$이 커질수록 값은 조금씩 커지지만, 증가 폭이 점점 작아져서 $2.71828\cdots$ 근처에 모입니다.

**2단계. $x$가 음수 쪽에서 다가갈 때도 확인합니다.** $x = -0.1$이면 $(0.9)^{-10} = 2.8679\cdots$, $x = -0.01$이면 $2.7319\cdots$, $x = -0.001$이면 $2.7196\cdots$입니다. 위에서 내려오며 같은 값에 가까워지므로, 좌극한과 우극한이 같은 값 $e$입니다.

**3단계. 왜 '1의 무한 제곱'이 1이 아닐까요?** 밑 $1 + x$는 1에 가까워지지만 지수 $\dfrac1x$는 한없이 커집니다. 밑이 1보다 아주 조금 크면 많이 거듭제곱할수록 커지려 하고, 밑이 1에 가까워질수록 커지는 힘이 약해집니다. 두 효과가 균형을 이루는 값이 $e$입니다. 그래서 $1^\infty$ 꼴은 1이라고 단정할 수 없습니다.

> 참고: $\left(1+\frac1n\right)^n$이 증가하면서 3보다 작다는 사실을 이항정리로 보이면 수렴한다는 것을 엄밀히 증명할 수 있지만, 교과서 수준에서는 수렴한다는 사실을 받아들이고 사용합니다.

## e가 들어간 극한 계산

$e$의 정의를 쓰려면 **괄호 안의 더해지는 부분과 지수가 서로 역수**가 되도록 맞춥니다.

## 예시

**예 1.** $\displaystyle\lim_{x\to0}(1+2x)^{\frac1x}$

$2x = t$로 놓으면 $x \to 0$일 때 $t \to 0$이고 $\dfrac1x = \dfrac2t$입니다.

$$
\begin{aligned}
\lim_{x\to0}(1+2x)^{\frac1x}
&= \lim_{t\to0}\left\{(1+t)^{\frac1t}\right\}^2 \\
&= e^2
\end{aligned}
$$

**예 2.** $\displaystyle\lim_{n\to\infty}\left(1+\frac{1}{n}\right)^{3n}$

$$
\lim_{n\to\infty}\left\{\left(1+\frac1n\right)^n\right\}^3 = e^3
$$

**예 3.** 자연로그 값 계산: $\ln e^5 = 5$, $\ln\dfrac{1}{e} = -1$, $e^{\ln 3} = 3$.

## 자주 하는 실수

- $\displaystyle\lim_{x\to0}(1+x)^{\frac1x} = 1^\infty = 1$로 계산하는 실수.
- $\displaystyle\lim_{x\to0}(1+2x)^{\frac1x}$을 바로 $e$라고 쓰는 실수. 괄호 안($2x$)과 지수($\frac1x$)가 역수가 아니므로 맞춰 주어야 하고, 답은 $e^2$입니다.
- $\ln x$를 상용로그 $\log_{10} x$와 혼동하는 실수. $\ln 10 = 2.302\cdots$이고 $\log_{10} 10 = 1$입니다.

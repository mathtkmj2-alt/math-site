---
title: 여러 가지 함수의 부정적분
level: high
grade: 미적분Ⅱ
category: 적분법
summary: 미분 공식을 거꾸로 읽으면 xⁿ(n은 실수), 지수함수, 삼각함수의 부정적분을 얻습니다. 특히 1/x의 부정적분은 ln|x| + C입니다.
formula: '\begin{aligned}&\int x^n\,dx = \frac{1}{n+1}x^{n+1} + C\ \ (n \neq -1) \\ &\int \frac{1}{x}\,dx = \ln|x| + C \\ &\int e^x\,dx = e^x + C,\ \int a^x\,dx = \frac{a^x}{\ln a} + C \\ &\int \sin x\,dx = -\cos x + C \\ &\int \cos x\,dx = \sin x + C \\ &\int \sec^2 x\,dx = \tan x + C \\ &\int \csc^2 x\,dx = -\cot x + C\end{aligned}'
formulas:
  - name: '$x^n$의 부정적분'
    tex: '\int x^n\,dx = \frac{1}{n+1}x^{n+1} + C'
    note: '$n$은 $-1$이 아닌 실수'
  - name: '$1/x$의 부정적분'
    tex: '\int \frac{1}{x}\,dx = \ln|x| + C'
  - name: '지수함수의 부정적분 (밑이 $e$)'
    tex: '\int e^x\,dx = e^x + C'
  - name: 지수함수의 부정적분
    tex: '\int a^x\,dx = \frac{a^x}{\ln a} + C'
    note: '$a > 0$, $a \neq 1$'
  - name: 사인함수의 부정적분
    tex: '\int \sin x\,dx = -\cos x + C'
  - name: 코사인함수의 부정적분
    tex: '\int \cos x\,dx = \sin x + C'
  - name: 시컨트 제곱의 부정적분
    tex: '\int \sec^2 x\,dx = \tan x + C'
  - name: 코시컨트 제곱의 부정적분
    tex: '\int \csc^2 x\,dx = -\cot x + C'
points:
  - '$C$는 적분상수'
order: 6026
prerequisites: [high/indefinite-integral, high/fundamental-theorem, high/exp-log-derivatives, high/trig-derivatives, high/chain-rule]
---

## 공식

$C$는 적분상수입니다.

### $y = x^n$ ($n$은 실수)

$$
\int x^n\,dx = \frac{1}{n+1}x^{n+1} + C \quad (n \neq -1)
$$

$$
\int \frac{1}{x}\,dx = \ln|x| + C
$$

($n$이 정수가 아니면 $x > 0$에서 생각합니다.)

### 지수함수

$$
\int e^x\,dx = e^x + C,
\qquad
\int a^x\,dx = \frac{a^x}{\ln a} + C
$$

($a > 0,\ a \neq 1$)

### 삼각함수

$$
\begin{aligned}
\int \sin x\,dx &= -\cos x + C \\
\int \cos x\,dx &= \sin x + C \\
\int \sec^2 x\,dx &= \tan x + C \\
\int \csc^2 x\,dx &= -\cot x + C
\end{aligned}
$$

## 유도 과정

부정적분은 "미분해서 이 함수가 되는 함수"를 찾는 것이므로, 오른쪽을 미분해서 왼쪽 피적분함수가 나오는지 확인하면 됩니다.

**1단계. $x^n$ ($n \neq -1$).** 실수 지수에 대해서도 $(x^r)' = rx^{r-1}$이 성립합니다. $r = n+1$로 놓으면 $n+1 \neq 0$이므로 양변을 나눌 수 있습니다.

$$
\left(\frac{x^{n+1}}{n+1}\right)' = \frac{(n+1)x^n}{n+1} = x^n
$$

**2단계. 왜 $n = -1$은 따로일까?** $n = -1$이면 1단계의 분모 $n + 1$이 0이 되어 공식을 쓸 수 없습니다. 그런데 $x^{-1} = \dfrac1x$의 부정적분은 존재해야 하고, 그 자리를 채우는 것이 로그함수입니다.

**3단계. $\dfrac1x$.** $x > 0$이면 $(\ln x)' = \dfrac1x$입니다. $x < 0$이면 연쇄법칙으로

$$
\{\ln(-x)\}' = \frac{1}{-x}\cdot(-1) = \frac1x
$$

두 경우를 합치면 $x \neq 0$에서 $(\ln|x|)' = \dfrac1x$이므로 $\displaystyle\int\frac1x\,dx = \ln|x| + C$입니다. 절댓값 덕분에 $x < 0$인 구간에서도 쓸 수 있습니다.

**4단계. 지수함수.** $(e^x)' = e^x$이므로 $\displaystyle\int e^x\,dx = e^x + C$입니다. 또 $(a^x)' = a^x\ln a$이고 $\ln a \neq 0$이므로

$$
\left(\frac{a^x}{\ln a}\right)' = \frac{a^x\ln a}{\ln a} = a^x
$$

**5단계. 삼각함수.** $(\cos x)' = -\sin x$이므로 $(-\cos x)' = \sin x$이고, $(\sin x)' = \cos x$입니다. 또 몫의 미분법에서 $(\tan x)' = \sec^2 x$, $(\cot x)' = -\csc^2 x$였으므로 나머지 두 공식이 나옵니다.

## 예시

**예 1.** $\displaystyle\int\left(\sqrt x + \frac{2}{x}\right)dx$ ($x > 0$)

$\sqrt x = x^{\frac12}$이므로

$$
\begin{aligned}
&\int x^{\frac12}\,dx + 2\int\frac1x\,dx \\
&= \frac23 x^{\frac32} + 2\ln x + C
\end{aligned}
$$

($x > 0$이므로 $\ln|x| = \ln x$입니다.)

**예 2.** $\displaystyle\int_1^e \frac1x\,dx$

$$
\Big[\ln x\Big]_1^e = \ln e - \ln 1 = 1 - 0 = 1
$$

**예 3.** $\displaystyle\int_0^\pi \sin x\,dx$

$$
\begin{aligned}
\Big[-\cos x\Big]_0^\pi
&= -\cos\pi - (-\cos 0) \\
&= 1 + 1 = 2
\end{aligned}
$$

**예 4.** $\displaystyle\int_0^1 (e^x + 2^x)\,dx$

$$
\begin{aligned}
\left[e^x + \frac{2^x}{\ln 2}\right]_0^1
&= (e - 1) + \frac{2-1}{\ln 2} \\
&= e - 1 + \frac{1}{\ln 2}
\end{aligned}
$$

## 자주 하는 실수

- $\displaystyle\int\frac1x\,dx = \frac{x^0}{0}$처럼 $x^n$ 공식에 $n = -1$을 넣는 실수.
- $\displaystyle\int\sin x\,dx = \cos x + C$로 부호를 틀리는 실수. 미분해서 확인하면 $(\cos x)' = -\sin x$이므로 앞에 $-$가 필요합니다.
- $\ln|x|$의 절댓값을 빼먹는 실수. $x < 0$인 구간(예: $\displaystyle\int_{-3}^{-1}\frac1x\,dx = \ln 1 - \ln 3 = -\ln 3$)에서 문제가 됩니다.
- 구간 안에 $x = 0$이 들어 있는데 $\dfrac1x$을 적분하는 실수. $\dfrac1x$은 $x = 0$에서 정의되지 않으므로 이 공식을 쓸 수 없습니다.

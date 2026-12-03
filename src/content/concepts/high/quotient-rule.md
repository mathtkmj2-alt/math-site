---
title: 몫의 미분법
level: high
grade: 미적분Ⅱ
category: 미분법
summary: 분수 꼴 함수 f/g의 도함수는 (f′g − fg′)/g²입니다. 먼저 1/g의 도함수를 정의로 구한 뒤 곱의 미분법을 쓰면 얻어집니다.
formula: '\begin{aligned}&\left(\frac{1}{g}\right)'' = -\frac{g''}{g^2} \\ &\left(\frac{f}{g}\right)'' = \frac{f''g - fg''}{g^2} \\ &(x^n)'' = nx^{n-1}\ (n\text{은 음의 정수}) \\ &(\tan x)'' = \sec^2 x,\quad (\cot x)'' = -\csc^2 x \\ &(\sec x)'' = \sec x\tan x \\ &(\csc x)'' = -\csc x\cot x\end{aligned}'
formulas:
  - name: 역수의 미분법
    tex: '\left(\frac{1}{g}\right)'' = -\frac{g''}{g^2}'
  - name: 몫의 미분법
    tex: '\left(\frac{f}{g}\right)'' = \frac{f''g - fg''}{g^2}'
  - name: 음의 정수 지수의 미분
    tex: '(x^n)'' = nx^{n-1}'
    note: '$n$은 음의 정수'
  - name: 탄젠트함수의 도함수
    tex: '(\tan x)'' = \sec^2 x'
  - name: 코탄젠트함수의 도함수
    tex: '(\cot x)'' = -\csc^2 x'
  - name: 시컨트함수의 도함수
    tex: '(\sec x)'' = \sec x\tan x'
  - name: 코시컨트함수의 도함수
    tex: '(\csc x)'' = -\csc x\cot x'
points:
  - '$f(x)$, $g(x)$가 미분가능하고 $g(x) \neq 0$일 때'
  - '분자 순서: (분자를 미분한 것) × 분모 − 분자 × (분모를 미분한 것)'
  - '$\sec x = \frac{1}{\cos x}$, $\csc x = \frac{1}{\sin x}$, $\cot x = \frac{1}{\tan x}$'
order: 6016
prerequisites: [high/product-rule, high/derivative-definition, high/differentiability]
---

## 공식

두 함수 $f(x),\ g(x)$가 미분가능하고 $g(x) \neq 0$일 때

$$
\left\{\frac{1}{g(x)}\right\}' = -\frac{g'(x)}{\{g(x)\}^2}
$$

$$
\left\{\frac{f(x)}{g(x)}\right\}'
= \frac{f'(x)g(x)-f(x)g'(x)}{\{g(x)\}^2}
$$

분자의 순서가 중요합니다. **"분자를 미분한 것 × 분모 − 분자 × 분모를 미분한 것"** 순서로 씁니다.

## 유도 과정

**1단계. $\dfrac{1}{g(x)}$의 도함수를 정의로 씁니다.**

$$
\left\{\frac{1}{g(x)}\right\}'
= \lim_{h\to0}\frac{1}{h}\left\{\frac{1}{g(x+h)}-\frac{1}{g(x)}\right\}
$$

**2단계. 괄호 안을 통분합니다.**

$$
\frac{1}{g(x+h)}-\frac{1}{g(x)}
= \frac{g(x)-g(x+h)}{g(x+h)g(x)}
$$

**3단계. 미분계수의 꼴이 보이도록 정리합니다.** 부호를 앞으로 빼면

$$
\begin{aligned}
&\frac{1}{h}\left\{\frac{1}{g(x+h)}-\frac{1}{g(x)}\right\} \\
&= -\frac{g(x+h)-g(x)}{h}\cdot\frac{1}{g(x+h)g(x)}
\end{aligned}
$$

**4단계. 극한을 취합니다.** 앞의 분수는 $g'(x)$로 수렴합니다. 또 $g$가 미분가능하면 연속이므로 $h \to 0$일 때 $g(x+h) \to g(x)$입니다. 따라서

$$
\left\{\frac{1}{g(x)}\right\}' = -g'(x)\cdot\frac{1}{\{g(x)\}^2}
$$

**5단계. 곱의 미분법으로 일반화합니다.** $\dfrac{f}{g} = f\cdot\dfrac1g$이므로

$$
\begin{aligned}
\left(\frac{f}{g}\right)'
&= f'\cdot\frac1g + f\cdot\left(-\frac{g'}{g^2}\right) \\
&= \frac{f'g}{g^2} - \frac{fg'}{g^2}
= \frac{f'g-fg'}{g^2}
\end{aligned}
$$

## 따름 공식

### $x^n$ ($n$이 음의 정수)

$n = -m$ ($m$은 자연수)이라 하면 $x \neq 0$에서

$$
(x^{-m})' = \left(\frac{1}{x^m}\right)'
= -\frac{mx^{m-1}}{x^{2m}} = -mx^{-m-1}
$$

즉 $(x^n)' = nx^{n-1}$이 음의 정수 $n$에도 성립합니다.

### 여러 가지 삼각함수

$\sec x = \dfrac{1}{\cos x},\ \csc x = \dfrac{1}{\sin x},\ \cot x = \dfrac{1}{\tan x}$로 정의합니다. 몫의 미분법과 $\sin^2 x + \cos^2 x = 1$을 쓰면

$$
\begin{aligned}
(\tan x)' &= \frac{\cos x\cos x - \sin x(-\sin x)}{\cos^2 x} \\
&= \frac{1}{\cos^2 x} = \sec^2 x
\end{aligned}
$$

같은 방법으로 다음을 얻습니다.

$$
\begin{aligned}
(\sec x)' &= \sec x\tan x \\
(\csc x)' &= -\csc x\cot x \\
(\cot x)' &= -\csc^2 x
\end{aligned}
$$

예를 들어 $(\sec x)' = -\dfrac{-\sin x}{\cos^2 x} = \dfrac{1}{\cos x}\cdot\dfrac{\sin x}{\cos x}$입니다.

## 예시

**예 1.** $y = \dfrac{x+1}{x-1}$ ($x \neq 1$)

$$
\begin{aligned}
y' &= \frac{1\cdot(x-1)-(x+1)\cdot 1}{(x-1)^2} \\
&= \frac{-2}{(x-1)^2}
\end{aligned}
$$

**예 2.** $y = \dfrac{e^x}{x}$ ($x \neq 0$)

$$
y' = \frac{e^x\cdot x - e^x\cdot1}{x^2}
= \frac{(x-1)e^x}{x^2}
$$

**예 3.** $y = \dfrac{3}{x^2}$은 $3x^{-2}$로 보면 몫의 미분법 없이 $y' = -6x^{-3} = -\dfrac{6}{x^3}$입니다.

## 자주 하는 실수

- 분자의 순서를 바꾸어 $\dfrac{fg'-f'g}{g^2}$로 쓰는 실수. 부호가 반대가 됩니다.
- $\left(\dfrac fg\right)' = \dfrac{f'}{g'}$으로 계산하는 실수. 예를 들어 $\left(\dfrac{x}{x}\right)' = 0$이지만 $\dfrac{1}{1} = 1$입니다.
- 분모를 제곱하는 것을 빠뜨리는 실수.

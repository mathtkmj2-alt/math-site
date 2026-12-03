---
title: 지수함수·로그함수의 극한과 미분
level: high
grade: 미적분Ⅱ
category: 미분법
summary: e의 정의에서 두 극한 ln(1+x)/x → 1, (eˣ-1)/x → 1을 얻고, 이를 이용해 (eˣ)' = eˣ, (ln x)' = 1/x를 유도합니다.
formula: '\begin{aligned}&(e^x)'' = e^x,\quad (a^x)'' = a^x \ln a \\ &(\ln x)'' = \frac{1}{x},\quad (\log_a x)'' = \frac{1}{x\ln a} \\ &\lim_{x\to0}\frac{\ln(1+x)}{x} = 1,\quad \lim_{x\to0}\frac{e^x-1}{x} = 1\end{aligned}'
formulas:
  - name: '지수함수의 도함수 (밑이 $e$)'
    tex: '(e^x)'' = e^x'
  - name: 지수함수의 도함수
    tex: '(a^x)'' = a^x \ln a'
  - name: 자연로그의 도함수
    tex: '(\ln x)'' = \frac{1}{x}'
  - name: 로그함수의 도함수
    tex: '(\log_a x)'' = \frac{1}{x\ln a}'
  - name: 로그함수의 극한
    tex: '\lim_{x\to0}\frac{\ln(1+x)}{x} = 1'
  - name: 지수함수의 극한
    tex: '\lim_{x\to0}\frac{e^x-1}{x} = 1'
points:
  - '$a > 0,\ a \neq 1$. 로그함수의 도함수는 $x > 0$에서 성립'
order: 6008
prerequisites: [high/number-e, high/derivative-definition]
---

## 공식

### 기본 극한

$$
\lim_{x\to0}\frac{\ln(1+x)}{x} = 1,
\qquad
\lim_{x\to0}\frac{e^x-1}{x} = 1
$$

### 도함수

$a > 0,\ a \neq 1$일 때

$$
\begin{aligned}
(e^x)' &= e^x & (a^x)' &= a^x \ln a \\
(\ln x)' &= \frac{1}{x} & (\log_a x)' &= \frac{1}{x\ln a}
\end{aligned}
$$

로그함수의 도함수는 $x > 0$에서 성립합니다.

## 유도 과정

**1단계. $\displaystyle\lim_{x\to0}\frac{\ln(1+x)}{x} = 1$.** 로그의 성질 $k\log M = \log M^k$를 써서 계수 $\dfrac1x$을 지수로 올립니다.

$$
\frac{\ln(1+x)}{x} = \ln(1+x)^{\frac1x}
$$

$x \to 0$일 때 $(1+x)^{\frac1x} \to e$이고 $\ln$은 연속함수이므로, 극한값은 $\ln e = 1$입니다.

**2단계. $\displaystyle\lim_{x\to0}\frac{e^x-1}{x} = 1$.** $e^x - 1 = t$로 놓으면 $x = \ln(1+t)$이고, $x \to 0$일 때 $t \to 0$입니다.

$$
\lim_{x\to0}\frac{e^x-1}{x}
= \lim_{t\to0}\frac{t}{\ln(1+t)} = \frac{1}{1} = 1
$$

마지막은 1단계 식의 역수입니다.

**3단계. $(e^x)' = e^x$.** 도함수의 정의에 지수법칙 $e^{x+h} = e^x e^h$를 씁니다.

$$
\begin{aligned}
(e^x)' &= \lim_{h\to0}\frac{e^{x+h}-e^x}{h} \\
&= e^x \lim_{h\to0}\frac{e^h-1}{h} = e^x
\end{aligned}
$$

$e^x$는 $h$와 상관없으므로 극한 기호 밖으로 나올 수 있고, 남은 극한은 2단계에 따라 1입니다.

**4단계. $(a^x)' = a^x\ln a$.** $a = e^{\ln a}$이므로 $a^h = e^{h\ln a}$입니다. $h\ln a = t$로 놓으면 ($\ln a \neq 0$)

$$
\begin{aligned}
\lim_{h\to0}\frac{a^h-1}{h}
&= \lim_{t\to0}\frac{e^t-1}{t}\cdot\ln a \\
&= \ln a
\end{aligned}
$$

따라서 3단계와 같은 방법으로 $(a^x)' = a^x \ln a$입니다.

**5단계. $(\ln x)' = \dfrac1x$.** 로그의 성질로 차를 몫으로 바꿉니다.

$$
\begin{aligned}
(\ln x)' &= \lim_{h\to0}\frac{\ln(x+h)-\ln x}{h} \\
&= \lim_{h\to0}\frac{1}{h}\ln\left(1+\frac{h}{x}\right)
\end{aligned}
$$

$\dfrac{h}{x} = t$로 놓으면 $h = xt$이고, $h \to 0$일 때 $t \to 0$입니다.

$$
\lim_{t\to0}\frac{1}{x}\cdot\frac{\ln(1+t)}{t}
= \frac1x\cdot 1 = \frac1x
$$

**6단계. $(\log_a x)' = \dfrac{1}{x\ln a}$.** 밑변환 공식으로 $\log_a x = \dfrac{\ln x}{\ln a}$이고 $\dfrac{1}{\ln a}$은 상수이므로 5단계에서 바로 나옵니다.

## 예시

**예 1.** $\displaystyle\lim_{x\to0}\frac{e^{3x}-1}{x}$

$3x = t$로 놓으면

$$
\lim_{x\to0}\frac{e^{3x}-1}{3x}\cdot 3
= 1\cdot 3 = 3
$$

**예 2.** $\displaystyle\lim_{x\to0}\frac{\ln(1+2x)}{x}$

$$
\lim_{x\to0}\frac{\ln(1+2x)}{2x}\cdot 2 = 2
$$

**예 3.** $y = xe^x$의 도함수 (곱의 미분법)

$$
y' = 1\cdot e^x + x\cdot e^x = (x+1)e^x
$$

**예 4.** $y = 2^x + \log_3 x$의 도함수

$$
y' = 2^x\ln 2 + \frac{1}{x\ln 3}
$$

## 자주 하는 실수

- $(a^x)' = xa^{x-1}$로 쓰는 실수. 이것은 지수가 변수인 함수에 다항함수의 공식을 잘못 쓴 것입니다. $(a^x)' = a^x\ln a$입니다.
- $(\ln x)' = \dfrac1x$을 $x \le 0$에서도 쓰는 실수. $\ln x$는 $x > 0$에서만 정의됩니다.
- $\ln a$를 빠뜨리는 실수. 밑이 $e$일 때만 $\ln e = 1$이라 생략되는 것입니다.

---
title: 유리함수
level: high
grade: 공통수학2
category: 함수와 그래프
summary: 유리함수 y=k/(x-p)+q의 그래프는 y=k/x를 평행이동한 것으로, 점근선은 x=p와 y=q입니다. y=(ax+b)/(cx+d)는 분자를 분모로 나누어 이 꼴로 바꿉니다.
formula: '\begin{aligned}&y = \frac{k}{x - p} + q \ \ (k \neq 0)\end{aligned}'
formulas:
  - name: 유리함수의 표준형
    tex: 'y = \frac{k}{x - p} + q'
    note: '$k \neq 0$'
points:
  - '**유리함수**: $f(x)$가 유리식인 함수. 정의역이 없으면 분모를 0으로 만들지 않는 실수 전체'
  - '$y = \frac{k}{x}$: $k > 0$이면 제1, 3사분면, $k < 0$이면 제2, 4사분면. 점근선은 $x$축, $y$축'
  - '$y = \frac{k}{x-p} + q$는 $y = \frac{k}{x}$를 $x$축 방향 $p$, $y$축 방향 $q$만큼 평행이동'
  - '점근선 $x = p$, $y = q$, 정의역 $x \neq p$, 치역 $y \neq q$, 점 $(p, q)$에 대하여 대칭'
  - '$y = \frac{ax + b}{cx + d}$는 분자를 분모로 나눠 위 꼴로 바꿈'
order: 2036
prerequisites: [high/translation, middle/direct-inverse-proportion, high/functions]
---

## 개념

두 다항식 $A$, $B$ ($B \neq 0$)에 대하여 $\dfrac{A}{B}$ 꼴의 식을 **유리식**이라 하고, $y = f(x)$에서 $f(x)$가 $x$에 대한 유리식인 함수를 **유리함수**라고 합니다. 특히 $f(x)$가 다항식이면 **다항함수**입니다.

유리함수에서 정의역이 따로 주어지지 않으면 **분모를 0으로 만들지 않는 실수 전체**를 정의역으로 합니다.

## 기본형 $y = \dfrac{k}{x}$ ($k \neq 0$)

중학교에서 배운 반비례의 그래프입니다.

- 정의역은 $\{x \mid x \neq 0\}$, 치역은 $\{y \mid y \neq 0\}$
- $k > 0$이면 제1, 3사분면, $k < 0$이면 제2, 4사분면에 그려집니다.
- 원점에 대하여 대칭이고, 직선 $y = x$, $y = -x$에 대하여도 대칭입니다.
- $|k|$가 클수록 원점에서 멀어집니다.

$x$의 절댓값이 커지면 $\dfrac{k}{x}$는 0에 한없이 가까워지지만 0이 되지는 않고, $x$가 0에 가까워지면 $\left|\dfrac{k}{x}\right|$는 한없이 커집니다. 그래서 그래프는 $x$축과 $y$축에 한없이 가까워집니다. 이런 직선을 **점근선**이라고 합니다.

## 평행이동한 꼴 $y = \dfrac{k}{x - p} + q$

$y = \dfrac{k}{x}$를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동한 그래프입니다. 따라서

- 점근선: $x = p$, $y = q$
- 정의역 $\{x \mid x \neq p\}$, 치역 $\{y \mid y \neq q\}$
- 두 점근선의 교점 $(p, q)$에 대하여 대칭

## 유도 과정 ($y = \dfrac{ax + b}{cx + d}$를 바꾸기)

$c \neq 0$, $ad - bc \neq 0$이라고 합시다.

**1단계. 분자를 분모로 나눕니다.** 분자를 분모의 상수배와 나머지로 쪼갭니다.

$$
ax + b = \frac{a}{c}(cx + d) + \left(b - \frac{ad}{c}\right)
$$

**2단계. 나누어 정리합니다.**

$$
\begin{aligned}
y &= \frac{a}{c} + \frac{b - \frac{ad}{c}}{cx + d} \\
&= \frac{bc - ad}{c(cx + d)} + \frac{a}{c}
\end{aligned}
$$

**3단계. 분모를 $x - p$ 꼴로 만듭니다.** $c(cx + d) = c^2\left(x + \dfrac{d}{c}\right)$이므로

$$
y = \frac{k}{x + \frac{d}{c}} + \frac{a}{c}, \quad k = \frac{bc - ad}{c^2}
$$

**4단계. 결론.** 점근선은 $x = -\dfrac{d}{c}$, $y = \dfrac{a}{c}$입니다. $ad - bc = 0$이면 $k = 0$이 되어 그래프가 직선의 일부가 되므로 처음에 이 경우를 뺐습니다.

실제 문제에서는 공식을 외우기보다 1~2단계처럼 직접 나누는 것이 편합니다.

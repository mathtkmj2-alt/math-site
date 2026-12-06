---
title: 이차방정식의 중근
level: middle
grade: 중3
category: 이차방정식
summary: 이차방정식의 두 근이 겹칠 때 그 근을 중근이라고 합니다. (완전제곱식)=0 꼴이면 중근을 갖고, x²+ax+b=0은 b=(a/2)²일 때 중근을 갖습니다.
formula: '\begin{aligned}&a(x-p)^2 = 0 \Rightarrow x = p\ (\text{중근}) \\ &x^2 + ax + b = 0 \text{이 중근} \iff b = \left(\frac{a}{2}\right)^2\end{aligned}'
formulas:
  - name: 중근
    tex: 'a(x-p)^2 = 0 \Rightarrow x = p'
    note: '$a \ne 0$, 두 근이 $p$로 겹침'
  - name: 중근을 가질 조건
    tex: 'x^2 + ax + b = 0 \text{이 중근} \iff b = \left(\frac{a}{2}\right)^2'
    note: '$x^2$의 계수가 1일 때: 상수항 $= \left(\dfrac{x\text{의 계수}}{2}\right)^2$'
  - name: 그때의 중근
    tex: 'x = -\frac{a}{2}'
points:
  - '**중근**: 이차방정식의 두 근이 중복될 때, 이 근 (중복될 重, 뿌리 根)'
  - '이차방정식이 $(\text{완전제곱식}) = 0$ 꼴로 나타내어지면 중근을 가짐'
  - '**완전제곱식**: 다항식의 제곱 또는 그것에 상수를 곱한 식. 예: $(x+3)^2$, $2(a-b)^2$'
  - '중근 조건을 쓸 때는 먼저 양변을 나누어 **$x^2$의 계수를 1로** 만듦'
order: 354
prerequisites: [middle/quadratic-factoring-solution]
---

## 개념

이차방정식의 두 근이 중복될 때 이 근을 **중근**이라고 합니다. 예를 들어

$$
x^2 - 10x + 25 = 0 \Rightarrow (x - 5)^2 = 0
$$

에서 $x - 5 = 0$ 또는 $x - 5 = 0$이므로 두 근이 모두 $x = 5$, 즉 중근 $x = 5$를 갖습니다. 이처럼 이차방정식이 $a(x-p)^2 = 0$ 꼴(완전제곱식 $= 0$)로 나타내어지면 중근 $x = p$를 갖습니다.

## 유도 과정 (중근을 가질 조건)

$x^2 + ax + b = 0$이 중근을 가지려면 좌변이 완전제곱식이어야 합니다. 곱셈 공식으로

$$
\left(x + \frac{a}{2}\right)^2 = x^2 + ax + \left(\frac{a}{2}\right)^2
$$

이므로 상수항 $b$가 $\left(\dfrac{a}{2}\right)^2$이면 좌변이 $\left(x + \dfrac{a}{2}\right)^2$이 되어 중근 $x = -\dfrac{a}{2}$를 갖습니다.

- $x^2 - 8x + k = 0$이 중근을 가지려면 $k = \left(\dfrac{-8}{2}\right)^2 = 16$
- $x^2 + kx + 9 = 0$이 중근을 가지려면 $9 = \left(\dfrac{k}{2}\right)^2$, $k^2 = 36$이므로 $k = \pm 6$

$x^2$의 계수가 1이 아니면, 예를 들어 $3x^2 + 6x + k = 0$은 양변을 3으로 나눈 $x^2 + 2x + \dfrac{k}{3} = 0$에 조건을 적용합니다. ($\dfrac{k}{3} = 1$이므로 $k = 3$)

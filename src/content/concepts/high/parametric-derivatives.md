---
title: 매개변수로 나타낸 함수의 미분
level: high
grade: 미적분Ⅱ
category: 미분법
summary: x와 y가 모두 t의 식으로 주어지면 dy/dx는 dy/dt를 dx/dt로 나누어 구합니다. x, y를 각각 t로 미분하면 됩니다.
formula: '\frac{dy}{dx} = \frac{dy/dt}{dx/dt} \quad \left(\frac{dx}{dt} \neq 0\right)'
formulas:
  - name: 매개변수로 나타낸 함수의 미분법
    tex: '\frac{dy}{dx} = \frac{dy/dt}{dx/dt}'
    note: '$\frac{dx}{dt} \neq 0$'
points:
  - '$x = f(t)$, $y = g(t)$일 때 $t$를 **매개변수**라 함'
  - '$f(t)$, $g(t)$가 미분가능하고 $f''(t) \neq 0$이면 $\frac{dy}{dx} = \frac{g''(t)}{f''(t)}$'
order: 6020
prerequisites: [high/chain-rule]
---

## 개념

두 변수 $x,\ y$ 사이의 관계가 다른 변수 $t$를 써서

$$
x = f(t), \quad y = g(t)
$$

로 주어질 때, $t$를 **매개변수**라 하고 점 $(x,\ y)$가 그리는 곡선을 **매개변수로 나타낸 곡선**이라고 합니다. 예를 들어 $x = \cos t,\ y = \sin t\ (0 \le t < 2\pi)$는 단위원을 나타냅니다. $t$를 시각으로 보면, 점 $(x,\ y)$가 시간에 따라 움직이며 그리는 자취로 이해할 수 있습니다.

## 공식

$f(t),\ g(t)$가 미분가능하고 $f'(t) \neq 0$이면

$$
\frac{dy}{dx} = \frac{\dfrac{dy}{dt}}{\dfrac{dx}{dt}} = \frac{g'(t)}{f'(t)}
$$

## 유도 과정

**1단계. 증분을 잡습니다.** $t$의 증분 $\Delta t$에 대한 $x,\ y$의 증분을 각각 $\Delta x = f(t+\Delta t)-f(t)$, $\Delta y = g(t+\Delta t)-g(t)$라 합니다.

**2단계. 분자와 분모를 $\Delta t$로 나눕니다.** $\Delta x \neq 0$일 때

$$
\frac{\Delta y}{\Delta x} = \frac{\dfrac{\Delta y}{\Delta t}}{\dfrac{\Delta x}{\Delta t}}
$$

**3단계. $\Delta t \to 0$의 극한을 생각합니다.** $f$는 연속이므로 $\Delta t \to 0$이면 $\Delta x \to 0$입니다. 분자는 $g'(t)$, 분모는 $f'(t)$로 수렴하고 $f'(t) \neq 0$이므로

$$
\frac{dy}{dx} = \lim_{\Delta t\to0}\frac{\Delta y/\Delta t}{\Delta x/\Delta t}
= \frac{g'(t)}{f'(t)}
$$

**4단계. 의미를 확인합니다.** $t$가 조금 변할 때 $x$는 $f'(t)$의 비율로, $y$는 $g'(t)$의 비율로 변합니다. 그러므로 $x$의 변화에 대한 $y$의 변화 비율은 그 둘의 비입니다. 연쇄법칙 $\dfrac{dy}{dt} = \dfrac{dy}{dx}\cdot\dfrac{dx}{dt}$를 $\dfrac{dy}{dx}$에 대해 푼 것과 같습니다.

> 참고: $f'(t) \neq 0$이면 $t$ 근처에서 $x = f(t)$가 증가하거나 감소하므로, 그 부분에서는 $y$를 $x$의 함수로 볼 수 있습니다.

## 예시

**예 1.** $x = t^2,\ y = t^3$일 때 $\dfrac{dy}{dx}$와 $t = 1$인 점에서의 접선

$$
\frac{dy}{dx} = \frac{3t^2}{2t} = \frac{3}{2}t \quad (t \neq 0)
$$

$t = 1$일 때 점은 $(1,\ 1)$, 기울기는 $\dfrac32$이므로 접선은

$$
y - 1 = \frac32(x-1), \quad y = \frac32 x - \frac12
$$

**예 2.** 단위원 $x = \cos t,\ y = \sin t$

$$
\frac{dy}{dx} = \frac{\cos t}{-\sin t} \quad (\sin t \neq 0)
$$

$t = \dfrac\pi4$인 점 $\left(\dfrac{\sqrt2}{2},\ \dfrac{\sqrt2}{2}\right)$에서 기울기는 $-1$이므로 접선은 $y = -x + \sqrt2$입니다. 반지름 방향(기울기 1)과 수직이므로 원의 접선의 성질과도 맞습니다.

## 자주 하는 실수

- 분자와 분모를 거꾸로 써서 $\dfrac{dx/dt}{dy/dt}$로 계산하는 실수. 구하려는 것이 $\dfrac{dy}{dx}$이므로 $y$를 미분한 것이 분자입니다.
- 결과를 $t$로 나타낸 뒤 접점의 $x$좌표를 그대로 $t$에 대입하는 실수. 예 1에서 $x = 4$인 점은 $t = 2$ 또는 $t = -2$에 해당하므로 먼저 $t$를 구해야 합니다.

---
title: 이차곡선의 접선
level: high
grade: 기하
category: 이차곡선
summary: 직선의 식을 이차곡선의 방정식에 대입하여 얻은 이차방정식의 판별식이 0이 되는 조건으로 접선을 구합니다. 기울기가 주어진 접선과 곡선 위의 점에서의 접선 공식을 정리합니다.
formula: '\begin{aligned}&y_1y = 2p(x + x_1)\ (\text{포물선}) \\ &\frac{x_1x}{a^2} + \frac{y_1y}{b^2} = 1\ (\text{타원}) \\ &\frac{x_1x}{a^2} - \frac{y_1y}{b^2} = 1\ (\text{쌍곡선}) \\ &y = mx + \frac{p}{m}\ (\text{포물선}) \\ &y = mx \pm \sqrt{a^2m^2 + b^2}\ (\text{타원}) \\ &y = mx \pm \sqrt{a^2m^2 - b^2}\ (\text{쌍곡선})\end{aligned}'
formulas:
  - name: 포물선 위의 점에서의 접선
    tex: 'y_1y = 2p(x + x_1)'
    note: '포물선 $y^2 = 4px$ 위의 점 $(x_1, y_1)$'
  - name: 타원 위의 점에서의 접선
    tex: '\frac{x_1x}{a^2} + \frac{y_1y}{b^2} = 1'
    note: '타원 $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ 위의 점 $(x_1, y_1)$'
  - name: 쌍곡선 위의 점에서의 접선
    tex: '\frac{x_1x}{a^2} - \frac{y_1y}{b^2} = 1'
    note: '쌍곡선 $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ 위의 점 $(x_1, y_1)$'
  - name: '기울기가 $m$인 포물선의 접선'
    tex: 'y = mx + \frac{p}{m}'
    note: '$m \neq 0$'
  - name: '기울기가 $m$인 타원의 접선'
    tex: 'y = mx \pm \sqrt{a^2m^2 + b^2}'
  - name: '기울기가 $m$인 쌍곡선의 접선'
    tex: 'y = mx \pm \sqrt{a^2m^2 - b^2}'
    note: '$a^2m^2 > b^2$'
points:
  - '점에서의 접선: $x^2 \to x_1x$, $y^2 \to y_1y$, $x \to \frac{x + x_1}{2}$로 바꿈'
  - '직선을 대입한 이차방정식의 판별식 $D = 0$이 접할 조건'
order: 7006
prerequisites: [high/parabola, high/ellipse, high/hyperbola, high/discriminant, high/circle-line]
---

## 개념

이차곡선과 직선이 **한 점에서 만나면서 곡선을 뚫고 지나가지 않을 때** 그 직선을 접선이라고 합니다. 직선의 식을 곡선의 방정식에 대입하여 이차방정식을 만들면 **판별식 $D = 0$** (중근)이 접하는 조건이 됩니다. 원의 접선을 구할 때와 같은 방법입니다.

> 참고: 포물선의 축에 평행한 직선이나 쌍곡선의 점근선에 평행한 직선은 곡선과 한 점에서만 만나지만 접선이 아닙니다. 이런 직선은 대입하면 이차방정식이 아니라 일차방정식이 됩니다.

## 공식

**기울기가 $m$인 접선**

| 곡선 | 접선 |
|---|---|
| $y^2 = 4px$ | $y = mx + \dfrac{p}{m}$ ($m \neq 0$) |
| $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ | $y = mx \pm \sqrt{a^2m^2 + b^2}$ |
| $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ | $y = mx \pm \sqrt{a^2m^2 - b^2}$ ($a^2m^2 > b^2$) |

**곡선 위의 점 $(x_1, y_1)$에서의 접선**

| 곡선 | 접선 |
|---|---|
| $y^2 = 4px$ | $y_1y = 2p(x + x_1)$ |
| $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ | $\dfrac{x_1x}{a^2} + \dfrac{y_1y}{b^2} = 1$ |
| $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ | $\dfrac{x_1x}{a^2} - \dfrac{y_1y}{b^2} = 1$ |

곡선의 방정식에서 $x^2 \to x_1x$, $y^2 \to y_1y$, $x \to \dfrac{x + x_1}{2}$로 바꾸면 된다고 기억하면 편합니다.

## 유도 과정 1: 기울기가 주어진 접선

**1단계 (포물선).** 접선을 $y = mx + n$으로 놓고 $y^2 = 4px$에 대입합니다.

$$
\begin{aligned}
(mx + n)^2 &= 4px \\
m^2x^2 + (2mn - 4p)x + n^2 &= 0
\end{aligned}
$$

$m \neq 0$이면 이차방정식이고, 접할 조건은

$$
\begin{aligned}
\frac{D}{4} &= (mn - 2p)^2 - m^2n^2 \\
&= 4p(p - mn) = 0
\end{aligned}
$$

$p \neq 0$이므로 $mn = p$, 즉 $n = \dfrac{p}{m}$입니다.

**2단계 (타원).** $y = mx + n$을 $b^2x^2 + a^2y^2 = a^2b^2$에 대입하면

$$
\begin{aligned}
(b^2 + a^2m^2)x^2 + 2a^2mnx \\
+ a^2(n^2 - b^2) = 0
\end{aligned}
$$

$x^2$의 계수는 양수이므로 항상 이차방정식입니다. 판별식을 계산하면

$$
\begin{aligned}
\frac{D}{4} &= a^4m^2n^2 \\
&\quad - a^2(b^2 + a^2m^2)(n^2 - b^2) \\
&= a^2b^2(a^2m^2 + b^2 - n^2)
\end{aligned}
$$

$D = 0$에서 $n^2 = a^2m^2 + b^2$, 즉 $n = \pm\sqrt{a^2m^2 + b^2}$입니다. 기울기가 같은 접선이 타원의 양쪽에 하나씩, 두 개 있습니다.

**3단계 (쌍곡선).** 같은 방법으로 $b^2x^2 - a^2y^2 = a^2b^2$에 대입하면

$$
\begin{aligned}
(b^2 - a^2m^2)x^2 - 2a^2mnx \\
- a^2(n^2 + b^2) = 0
\end{aligned}
$$

이차방정식이려면 $b^2 - a^2m^2 \neq 0$이어야 합니다. 판별식은

$$
\frac{D}{4} = a^2b^2(n^2 + b^2 - a^2m^2)
$$

이므로 $n^2 = a^2m^2 - b^2$입니다. $n^2 \ge 0$이고 $a^2m^2 \neq b^2$이어야 하므로 $a^2m^2 > b^2$, 즉 기울기의 절댓값이 점근선의 기울기 $\dfrac{b}{a}$보다 클 때만 접선이 있습니다.

## 유도 과정 2: 곡선 위의 점에서의 접선 (타원)

**1단계.** 점 $P(x_1, y_1)$이 타원 위에 있고 $y_1 \neq 0$이라 합니다. 이 점을 지나는 접선의 기울기를 $m$이라 하면 접선은 $y = mx + n$, $n = y_1 - mx_1$입니다. 유도 과정 1에서 $n^2 = a^2m^2 + b^2$이므로

$$
(y_1 - mx_1)^2 = a^2m^2 + b^2
$$

**2단계.** $m$에 대해 정리합니다.

$$
\begin{aligned}
(x_1^2 - a^2)m^2 - 2x_1y_1m \\
+ (y_1^2 - b^2) = 0
\end{aligned}
$$

**3단계.** 점 $P$가 타원 위에 있으므로 $\dfrac{x_1^2}{a^2} + \dfrac{y_1^2}{b^2} = 1$이고, 여기서

$$
\begin{aligned}
x_1^2 - a^2 &= -\frac{a^2y_1^2}{b^2} \\
y_1^2 - b^2 &= -\frac{b^2x_1^2}{a^2}
\end{aligned}
$$

를 2단계 식에 넣고 양변에 $-1$을 곱하면 완전제곱식이 됩니다.

$$
\left(\frac{ay_1}{b}m + \frac{bx_1}{a}\right)^2 = 0
$$

따라서 $m = -\dfrac{b^2x_1}{a^2y_1}$ 하나뿐입니다. 타원 위의 한 점에서 그을 수 있는 접선은 하나입니다.

**4단계.** 접선 $y - y_1 = m(x - x_1)$에 $m$을 넣고 양변에 $a^2y_1$을 곱합니다.

$$
\begin{aligned}
a^2y_1y - a^2y_1^2 &= -b^2x_1x + b^2x_1^2 \\
b^2x_1x + a^2y_1y &= b^2x_1^2 + a^2y_1^2
\end{aligned}
$$

**5단계.** 우변은 타원의 방정식에 의해 $a^2b^2$입니다. 양변을 $a^2b^2$으로 나누면

$$
\frac{x_1x}{a^2} + \frac{y_1y}{b^2} = 1
$$

$y_1 = 0$인 꼭짓점 $(\pm a, 0)$에서는 접선이 $x = \pm a$인데, 공식에 넣어도 $\pm\dfrac{x}{a} = 1$로 같은 결과가 나옵니다.

쌍곡선은 위 계산에서 $b^2$을 $-b^2$으로 바꾼 것과 같아 $\dfrac{x_1x}{a^2} - \dfrac{y_1y}{b^2} = 1$이 됩니다. 포물선은 $y = mx + \dfrac{p}{m}$이 점 $(x_1, y_1)$을 지나는 조건 $x_1m^2 - y_1m + p = 0$에서 같은 방법으로 $m = \dfrac{2p}{y_1}$을 얻고, 정리하면 $y_1y = 2p(x + x_1)$입니다.

> 참고: 미적분Ⅱ의 음함수의 미분법을 이용하면 접선의 기울기 $-\dfrac{b^2x_1}{a^2y_1}$을 바로 구할 수 있습니다. 교육과정에서는 평행이동한 이차곡선의 접선은 다루지 않습니다.

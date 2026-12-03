---
title: 선분의 내분점
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 선분을 m:n으로 내분하는 점의 좌표는 양 끝점의 좌표에 비의 반대쪽 수를 곱해 더한 뒤 m+n으로 나누어 구합니다.
formula: '\begin{aligned}&P\left(\frac{mx_2 + nx_1}{m+n},\ \frac{my_2 + ny_1}{m+n}\right) \\ &\text{중점: } \left(\frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2}\right)\end{aligned}'
formulas:
  - name: 내분점의 좌표
    tex: 'P\left(\frac{mx_2 + nx_1}{m+n},\ \frac{my_2 + ny_1}{m+n}\right)'
  - name: 중점의 좌표
    tex: '\left(\frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2}\right)'
points:
  - '선분 $AB$를 $m : n$ ($m > 0,\ n > 0$)으로 **내분**하는 점 $P$. $m$은 $A$ 쪽, $n$은 $B$ 쪽'
  - '수직선 위에서는 $P\left(\frac{mx_2 + nx_1}{m+n}\right)$'
order: 2002
prerequisites: [high/distance-formula, middle/triangle-similarity]
---

## 개념

선분 $AB$ 위의 점 $P$가

$$
\overline{AP} : \overline{PB} = m : n \quad (m > 0,\ n > 0)
$$

을 만족할 때, 점 $P$는 선분 $AB$를 $m : n$으로 **내분**한다고 하고, $P$를 **내분점**이라고 합니다. 비의 순서가 중요합니다. $m$은 $A$ 쪽 조각, $n$은 $B$ 쪽 조각입니다.

## 공식

**수직선 위**에서 $A(x_1)$, $B(x_2)$를 잇는 선분을 $m : n$으로 내분하는 점은

$$
P\left(\frac{mx_2 + nx_1}{m+n}\right)
$$

**좌표평면 위**에서 $A(x_1, y_1)$, $B(x_2, y_2)$를 잇는 선분을 $m : n$으로 내분하는 점은

$$
P\left(\frac{mx_2 + nx_1}{m+n},\ \frac{my_2 + ny_1}{m+n}\right)
$$

$m = n$이면 **중점**이 되어 $\left(\dfrac{x_1 + x_2}{2}, \dfrac{y_1 + y_2}{2}\right)$입니다.

## 유도 과정 1 (수직선)

**1단계.** $x_1 < x_2$라고 합시다. 선분의 길이는 $x_2 - x_1$이고, 이것을 $m : n$으로 나누면 $A$ 쪽 조각은 전체의 $\dfrac{m}{m+n}$입니다.

$$
\overline{AP} = \frac{m}{m+n}(x_2 - x_1)
$$

**2단계.** $P$는 $A$에서 오른쪽으로 $\overline{AP}$만큼 간 점이므로

$$
\begin{aligned}
P &= x_1 + \frac{m(x_2 - x_1)}{m+n} \\
&= \frac{(m+n)x_1 + mx_2 - mx_1}{m+n} \\
&= \frac{mx_2 + nx_1}{m+n}
\end{aligned}
$$

**3단계.** $x_1 > x_2$이면 $P$는 $A$에서 왼쪽으로 $\dfrac{m}{m+n}(x_1 - x_2)$만큼 간 점입니다. $x_1 - \dfrac{m(x_1 - x_2)}{m+n}$을 정리해도 같은 식이 나오므로, 공식은 두 점의 위치와 관계없이 성립합니다.

## 유도 과정 2 (좌표평면, 닮은 삼각형)

내분점 $P$의 좌표를 $(x, y)$라 합니다. $x_1 < x_2$, $y_1 < y_2$인 경우로 설명합니다(다른 경우도 길이를 쓰는 방향만 바뀔 뿐 같은 결과가 나옵니다).

**1단계. 닮은 두 삼각형을 만듭니다.** 점 $A$를 지나고 $x$축에 평행한 직선을 긋습니다. 점 $P$, $B$에서 이 직선에 내린 수선의 발을 각각 $C$, $D$라 하면 $C(x, y_1)$, $D(x_2, y_1)$입니다.

**2단계. 닮음을 확인합니다.** $\triangle APC$와 $\triangle ABD$는 $\angle A$를 공유하고 $\angle ACP = \angle ADB = 90^\circ$이므로 AA 닮음입니다. 닮은 도형에서 대응하는 변의 길이의 비는 같으므로

$$
\overline{AC} : \overline{AD} = \overline{AP} : \overline{AB} = m : (m+n)
$$

**3단계. $x$좌표를 구합니다.** $\overline{AC} = x - x_1$, $\overline{AD} = x_2 - x_1$이므로

$$
x - x_1 = \frac{m}{m+n}(x_2 - x_1)
$$

이 식은 수직선의 1~2단계와 똑같은 식이므로 $x = \dfrac{mx_2 + nx_1}{m+n}$입니다. 즉 **$x$좌표만 보면 $x_1$과 $x_2$를 $m : n$으로 내분한 값**입니다.

**4단계. $y$좌표를 구합니다.** 같은 닮음에서 세로 변의 비도 $\overline{PC} : \overline{BD} = m : (m+n)$이고, $\overline{PC} = y - y_1$, $\overline{BD} = y_2 - y_1$이므로 같은 계산으로 $y = \dfrac{my_2 + ny_1}{m+n}$입니다.

(만약 $x_1 = x_2$이면 삼각형이 생기지 않지만, 이때는 선분이 세로로 서 있어 $x = x_1$이고 공식도 $\dfrac{(m+n)x_1}{m+n} = x_1$을 줍니다.)

## 예시

**예시 1.** $A(1, -2)$, $B(6, 8)$을 잇는 선분을 $2 : 3$으로 내분하는 점 $P$는

$$
\begin{aligned}
x &= \frac{2 \times 6 + 3 \times 1}{2 + 3} = \frac{15}{5} = 3 \\
y &= \frac{2 \times 8 + 3 \times (-2)}{2 + 3} = \frac{10}{5} = 2
\end{aligned}
$$

이므로 $P(3, 2)$입니다. 거리로 검산하면 $\overline{AP} = \sqrt{4 + 16} = 2\sqrt{5}$, $\overline{PB} = \sqrt{9 + 36} = 3\sqrt{5}$로 비가 $2 : 3$입니다.

**예시 2.** $A(-3, 4)$, $B(5, 0)$의 중점은 $\left(\dfrac{-3 + 5}{2}, \dfrac{4 + 0}{2}\right) = (1, 2)$입니다.

> 참고: 세 꼭짓점이 $(x_1, y_1)$, $(x_2, y_2)$, $(x_3, y_3)$인 삼각형의 무게중심은 중선을 꼭짓점에서부터 $2 : 1$로 내분하는 점이므로, 내분점 공식으로 계산하면 $\left(\dfrac{x_1 + x_2 + x_3}{3}, \dfrac{y_1 + y_2 + y_3}{3}\right)$입니다.

## 자주 하는 실수

- $m$을 $x_1$에 곱하는 실수가 가장 많습니다. $m$은 $A$ 쪽 조각이지만, **$B$의 좌표**에 곱합니다. $m < n$이면 $P$는 $A$에 더 가까우므로, 가까운 쪽인 $A$의 좌표에 더 큰 수 $n$이 곱해져야 한다고 기억하면 됩니다.
- 분모 $m + n$을 빠뜨리지 않습니다.

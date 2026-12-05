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

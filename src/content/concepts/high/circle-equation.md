---
title: 원의 방정식
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 원은 중심에서 거리가 일정한 점들의 모임이므로, 두 점 사이의 거리 공식으로 원의 방정식을 세웁니다.
formula: '\begin{aligned}&(x - a)^2 + (y - b)^2 = r^2 \\ &x^2 + y^2 + Ax + By + C = 0\end{aligned}'
formulas:
  - name: 원의 방정식 (표준형)
    tex: '(x - a)^2 + (y - b)^2 = r^2'
    note: '중심 $(a, b)$, 반지름 $r$ ($r > 0$)'
  - name: 원의 방정식 (일반형)
    tex: 'x^2 + y^2 + Ax + By + C = 0'
    note: '$A^2 + B^2 - 4C > 0$일 때 원'
points:
  - '중심이 원점이면 $x^2 + y^2 = r^2$'
  - '일반형의 중심은 $\left(-\frac{A}{2}, -\frac{B}{2}\right)$, 반지름은 $\frac{\sqrt{A^2 + B^2 - 4C}}{2}$'
order: 2010
prerequisites: [high/distance-formula, high/section-formula]
---

## 공식

중심이 $C(a, b)$이고 반지름의 길이가 $r$ ($r > 0$)인 원의 방정식은

$$
(x - a)^2 + (y - b)^2 = r^2
$$

특히 중심이 원점이면 $x^2 + y^2 = r^2$입니다.

전개한 꼴(일반형)은

$$
x^2 + y^2 + Ax + By + C = 0
$$

이고, 이 방정식은 $A^2 + B^2 - 4C > 0$일 때 원을 나타냅니다.

## 유도 과정

**1단계. 원의 정의를 식으로 씁니다.** 원은 한 점(중심)에서 같은 거리 $r$만큼 떨어진 점들의 모임입니다. 원 위의 점을 $P(x, y)$라 하면

$$
\overline{CP} = r
$$

**2단계. 거리 공식을 씁니다.**

$$
\sqrt{(x - a)^2 + (y - b)^2} = r
$$

**3단계. 양변을 제곱합니다.** 양변이 모두 0 이상이므로 제곱해도 같은 조건입니다.

$$
(x - a)^2 + (y - b)^2 = r^2
$$

거꾸로 이 식을 만족하는 점은 중심까지의 거리가 $r$이므로 원 위에 있습니다. 따라서 이 식이 원의 방정식입니다.

## 일반형을 표준형으로 바꾸기

**1단계.** $x$항끼리, $y$항끼리 모아 각각 완전제곱식을 만듭니다.

$$
\begin{aligned}
&x^2 + Ax = \left(x + \tfrac{A}{2}\right)^2 - \tfrac{A^2}{4} \\
&y^2 + By = \left(y + \tfrac{B}{2}\right)^2 - \tfrac{B^2}{4}
\end{aligned}
$$

**2단계.** 원래 식에 넣고 상수를 우변으로 옮기면

$$
\left(x + \frac{A}{2}\right)^2 + \left(y + \frac{B}{2}\right)^2 = \frac{A^2 + B^2 - 4C}{4}
$$

**3단계.** 좌변은 점 $\left(-\dfrac{A}{2}, -\dfrac{B}{2}\right)$까지의 거리의 제곱이므로 0 이상입니다.

- 우변 $> 0$이면 중심이 $\left(-\dfrac{A}{2}, -\dfrac{B}{2}\right)$, 반지름이 $\dfrac{\sqrt{A^2 + B^2 - 4C}}{2}$인 원
- 우변 $= 0$이면 점 하나, 우변 $< 0$이면 만족하는 점이 없습니다.

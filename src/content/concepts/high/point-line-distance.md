---
title: 점과 직선 사이의 거리
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 점에서 직선에 내린 수선의 길이가 점과 직선 사이의 거리입니다. 직선의 식에 점의 좌표를 넣은 값의 절댓값을 계수의 크기로 나누어 구합니다.
formula: 'd = \frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}'
formulas:
  - name: 점과 직선 사이의 거리
    tex: 'd = \frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}'
    note: '점 $(x_1, y_1)$과 직선 $ax + by + c = 0$'
points:
  - '점 $P(x_1, y_1)$과 직선 $ax + by + c = 0$ 사이의 거리 = $P$에서 내린 수선의 길이(가장 짧은 거리)'
  - '원점과 직선 사이의 거리는 $\frac{|c|}{\sqrt{a^2 + b^2}}$'
order: 2008
prerequisites: [high/parallel-perpendicular-lines, high/distance-formula]
---

## 공식

점 $P(x_1, y_1)$에서 직선 $l : ax + by + c = 0$에 내린 수선의 발을 $H$라 할 때, 선분 $PH$의 길이 $d$를 점 $P$와 직선 $l$ 사이의 **거리**라고 합니다. $PH$는 $P$에서 $l$ 위의 점까지의 거리 중 가장 짧습니다.

$$
d = \frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}
$$

특히 원점과 직선 $ax + by + c = 0$ 사이의 거리는 $\dfrac{|c|}{\sqrt{a^2 + b^2}}$입니다.

## 유도 과정

$a$, $b$ 중 적어도 하나는 0이 아니므로 $a^2 + b^2 > 0$입니다. 수선의 발을 $H(x_2, y_2)$라 합니다.

**1단계. 수직 조건을 씁니다.** 직선 $PH$는 $l$과 수직입니다. 점 $P$를 지나고 $l$에 수직인 직선은

$$
b(x - x_1) - a(y - y_1) = 0
$$

입니다. (일반형의 수직 조건 $aa' + bb' = 0$을 확인하면 $a \cdot b + b \cdot (-a) = 0$입니다.) $H$는 이 직선 위에 있으므로 $b(x_2 - x_1) = a(y_2 - y_1)$입니다.

**2단계. 좌표의 차를 한 문자로 나타냅니다.** 1단계의 식은 $x_2 - x_1$과 $y_2 - y_1$이 $a$와 $b$에 비례한다는 뜻입니다. 즉 어떤 실수 $t$가 있어서

$$
x_2 - x_1 = at, \quad y_2 - y_1 = bt
$$

로 쓸 수 있습니다. ($a \neq 0$이면 $t = \dfrac{x_2 - x_1}{a}$로 두면 $y_2 - y_1 = \dfrac{b(x_2 - x_1)}{a} = bt$가 되고, $a = 0$이면 $b \neq 0$이므로 $t = \dfrac{y_2 - y_1}{b}$로 두면 1단계에서 $x_2 - x_1 = 0 = at$가 됩니다.)

**3단계. $H$가 $l$ 위에 있다는 조건으로 $t$를 구합니다.** $x_2 = x_1 + at$, $y_2 = y_1 + bt$를 $ax + by + c = 0$에 넣으면

$$
\begin{aligned}
&a(x_1 + at) + b(y_1 + bt) + c = 0 \\
&(a^2 + b^2)t = -(ax_1 + by_1 + c)
\end{aligned}
$$

$$
t = -\frac{ax_1 + by_1 + c}{a^2 + b^2}
$$

**4단계. 거리를 계산합니다.** 두 점 사이의 거리 공식으로

$$
\begin{aligned}
\overline{PH} &= \sqrt{(at)^2 + (bt)^2} \\
&= |t|\sqrt{a^2 + b^2}
\end{aligned}
$$

여기에 3단계의 $t$를 넣으면

$$
\overline{PH} = \frac{|ax_1 + by_1 + c|}{a^2 + b^2} \cdot \sqrt{a^2 + b^2}
$$

이고, $a^2 + b^2 = \left(\sqrt{a^2 + b^2}\right)^2$이므로 약분하면 공식이 나옵니다.

**확인.** 점 $P$가 $l$ 위에 있으면 $ax_1 + by_1 + c = 0$이므로 $d = 0$입니다. 공식이 상식과 맞습니다.

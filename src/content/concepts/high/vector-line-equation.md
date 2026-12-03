---
title: 벡터를 이용한 직선의 방정식
level: high
grade: 기하
category: 벡터
summary: 한 점과 방향벡터가 주어지면 직선 위의 점을 p = a + tu로 나타낼 수 있습니다. 성분으로 풀어 t를 없애면 평면과 공간에서의 직선의 방정식이 됩니다.
formula: '\begin{aligned}&\vec{p} = \vec{a} + t\vec{u}\quad (t\text{는 실수}) \\ &\frac{x - x_1}{u_1} = \frac{y - y_1}{u_2} = \frac{z - z_1}{u_3} \\ &\cos\theta = \frac{|\vec{u} \cdot \vec{v}|}{|\vec{u}||\vec{v}|}\end{aligned}'
formulas:
  - name: 직선의 벡터방정식
    tex: '\vec{p} = \vec{a} + t\vec{u}'
    note: '$t$는 실수'
  - name: 직선의 방정식 (좌표)
    tex: '\frac{x - x_1}{u_1} = \frac{y - y_1}{u_2} = \frac{z - z_1}{u_3}'
    note: '$u_1u_2u_3 \neq 0$'
  - name: 두 직선이 이루는 각
    tex: '\cos\theta = \frac{|\vec{u} \cdot \vec{v}|}{|\vec{u}||\vec{v}|}'
    note: '$0 \le \theta \le \frac{\pi}{2}$'
points:
  - '**방향벡터** $\vec{u} = (u_1, u_2, u_3)$: 직선의 방향을 나타내는, 영벡터가 아닌 벡터. 직선은 점 $A(x_1, y_1, z_1)$을 지남'
  - '평면에서는 $\frac{x - x_1}{u_1} = \frac{y - y_1}{u_2}$'
  - '평면에서 법선벡터 $(a, b)$인 직선: $a(x - x_1) + b(y - y_1) = 0$'
  - '$\vec{u} \cdot \vec{v} = 0$이면 두 직선은 수직, $\vec{v} = k\vec{u}$이면 평행'
order: 7024
prerequisites: [high/position-vectors, high/dot-product, high/line-equation]
---

## 개념

직선의 방향을 나타내는, 영벡터가 아닌 벡터 $\vec{u}$를 그 직선의 **방향벡터**라고 합니다. 점 $A$를 지나고 $\vec{u}$에 평행한 직선은 오직 하나 정해집니다.

## 공식

점 $A$(위치벡터 $\vec{a}$)를 지나고 방향벡터가 $\vec{u}$인 직선 위의 점 $P$의 위치벡터 $\vec{p}$는

$$
\vec{p} = \vec{a} + t\vec{u}\quad (t\text{는 실수})
$$

좌표공간에서 $A(x_1, y_1, z_1)$, $\vec{u} = (u_1, u_2, u_3)$이면 ($u_1u_2u_3 \neq 0$)

$$
\frac{x - x_1}{u_1} = \frac{y - y_1}{u_2} = \frac{z - z_1}{u_3}
$$

좌표평면에서는 $z$ 부분이 없는 $\dfrac{x - x_1}{u_1} = \dfrac{y - y_1}{u_2}$ ($u_1u_2 \neq 0$)입니다.

## 유도 과정

**1단계.** 점 $P$가 직선 위에 있을 조건을 벡터로 씁니다. $P$가 직선 위에 있으면 $\overrightarrow{AP}$는 영벡터이거나 $\vec{u}$에 평행합니다. 어느 경우든 어떤 실수 $t$에 대하여

$$
\overrightarrow{AP} = t\vec{u}
$$

입니다. 거꾸로 이 식을 만족하는 점 $P$는 $A$를 지나고 $\vec{u}$에 평행한 직선 위에 있습니다.

**2단계.** $\overrightarrow{AP} = \vec{p} - \vec{a}$이므로 $\vec{p} - \vec{a} = t\vec{u}$, 즉 $\vec{p} = \vec{a} + t\vec{u}$입니다. $t$가 모든 실수 값을 가지면 $P$가 직선 전체를 움직입니다.

**3단계.** $P(x, y, z)$로 놓고 성분을 비교합니다.

$$
\begin{aligned}
x &= x_1 + tu_1 \\
y &= y_1 + tu_2 \\
z &= z_1 + tu_3
\end{aligned}
$$

**4단계.** $u_1u_2u_3 \neq 0$이면 세 식을 각각 $t$에 대해 풀 수 있고, 모두 같은 $t$이므로

$$
t = \frac{x - x_1}{u_1} = \frac{y - y_1}{u_2} = \frac{z - z_1}{u_3}
$$

방향벡터의 성분 중 0이 있으면 그 성분의 식은 그대로 둡니다. 예를 들어 $u_1 = 0$이면 $x = x_1$, $\dfrac{y - y_1}{u_2} = \dfrac{z - z_1}{u_3}$입니다.

**두 점을 지나는 직선.** 두 점 $A$, $B$를 지나는 직선은 $\overrightarrow{AB} = \vec{b} - \vec{a}$를 방향벡터로 쓰면 됩니다.

## 좌표평면에서 법선벡터 이용하기

좌표평면에서 점 $A(x_1, y_1)$을 지나고 영벡터가 아닌 벡터 $\vec{n} = (a, b)$에 **수직인** 직선 위의 점 $P$는 $\vec{n} \cdot \overrightarrow{AP} = 0$을 만족합니다. 이런 $\vec{n}$을 직선의 **법선벡터**라고 합니다.

$$
a(x - x_1) + b(y - y_1) = 0
$$

따라서 직선 $ax + by + c = 0$의 법선벡터는 $(a, b)$입니다.

## 두 직선이 이루는 각

두 직선의 방향벡터가 $\vec{u}$, $\vec{v}$일 때 두 직선이 이루는 각 $\theta$ ($0 \le \theta \le \dfrac{\pi}{2}$)는

$$
\cos\theta = \frac{|\vec{u} \cdot \vec{v}|}{|\vec{u}||\vec{v}|}
$$

직선이 이루는 각은 $90^\circ$ 이하로 잡으므로 분자에 절댓값을 씌웁니다. 두 직선은 $\vec{u} \cdot \vec{v} = 0$이면 수직이고, $\vec{v} = k\vec{u}$이면 평행(또는 일치)합니다.

## 예시

**예 1.** 두 점 $A(1, -2, 3)$, $B(3, 0, 2)$를 지나는 직선을 구해 봅시다. 방향벡터는 $\overrightarrow{AB} = (2, 2, -1)$이므로

$$
\frac{x - 1}{2} = \frac{y + 2}{2} = \frac{z - 3}{-1}
$$

검산: 점 $B$를 넣으면 세 값이 모두 $1$로 같습니다.

**예 2.** 좌표평면에서 점 $(1, 3)$을 지나고 법선벡터가 $(2, -1)$인 직선은

$$
2(x - 1) - (y - 3) = 0 \ \Rightarrow\ 2x - y + 1 = 0
$$

**예 3.** 방향벡터가 $\vec{u} = (1, 1, 0)$, $\vec{v} = (1, 0, 1)$인 두 직선이 이루는 각은

$$
\cos\theta = \frac{|1 + 0 + 0|}{\sqrt{2}\sqrt{2}} = \frac{1}{2}
$$

이므로 $\theta = \dfrac{\pi}{3}$입니다.

## 자주 하는 실수

- $\dfrac{x - 1}{2} = \dfrac{y + 2}{3}$이 지나는 점을 $(-1, 2)$로 읽습니다. 분자가 $x - x_1$ 꼴이므로 지나는 점은 $(1, -2)$입니다.
- 방향벡터의 성분이 0일 때 분모에 0을 씁니다. 그 좌표는 $x = x_1$처럼 따로 씁니다.
- 직선 $ax + by + c = 0$의 $(a, b)$를 방향벡터로 착각합니다. $(a, b)$는 법선벡터이고, 방향벡터는 예를 들어 $(b, -a)$입니다.

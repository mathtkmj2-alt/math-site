---
title: 벡터를 이용한 평면의 방정식
level: high
grade: 기하
category: 벡터
summary: 한 점과 법선벡터가 주어지면 평면이 하나로 정해집니다. 평면 위의 모든 점 P에 대해 법선벡터와 AP의 내적이 0이라는 조건에서 ax + by + cz + d = 0을 얻습니다.
formula: '\begin{aligned}&\vec{n} \cdot (\vec{p} - \vec{a}) = 0 \\ &a(x-x_1) + b(y-y_1) + c(z-z_1) = 0 \\ &\cos\theta = \frac{|\vec{n_1} \cdot \vec{n_2}|}{|\vec{n_1}||\vec{n_2}|}\end{aligned}'
formulas:
  - name: 평면의 방정식 (벡터)
    tex: '\vec{n} \cdot (\vec{p} - \vec{a}) = 0'
  - name: 평면의 방정식 (좌표)
    tex: 'a(x-x_1) + b(y-y_1) + c(z-z_1) = 0'
    note: '점 $A(x_1, y_1, z_1)$을 지나고 법선벡터가 $(a, b, c)$'
  - name: 두 평면이 이루는 각
    tex: '\cos\theta = \frac{|\vec{n_1} \cdot \vec{n_2}|}{|\vec{n_1}||\vec{n_2}|}'
    note: '$0 \le \theta \le \frac{\pi}{2}$'
points:
  - '**법선벡터** $\vec{n} = (a, b, c)$: 평면에 수직인, 영벡터가 아닌 벡터. 평면은 점 $A(x_1, y_1, z_1)$을 지남'
  - '전개하면 $ax + by + cz + d = 0$. 이 꼴은 법선벡터가 $(a, b, c)$인 평면'
  - '두 평면이 수직 $\iff \vec{n_1} \cdot \vec{n_2} = 0$, 평행 $\iff \vec{n_2} = k\vec{n_1}$'
  - '점과 평면 사이의 거리: $\frac{|ax_1 + by_1 + cz_1 + d|}{\sqrt{a^2 + b^2 + c^2}}$'
order: 7026
prerequisites: [high/dot-product, high/vector-line-equation, high/lines-planes-space]
---

## 개념

평면 $\alpha$에 수직인, 영벡터가 아닌 벡터 $\vec{n}$을 평면 $\alpha$의 **법선벡터**라고 합니다. 한 점 $A$를 지나고 $\vec{n}$에 수직인 평면은 오직 하나 정해집니다.

## 공식

점 $A$(위치벡터 $\vec{a}$)를 지나고 법선벡터가 $\vec{n}$인 평면 위의 점 $P$(위치벡터 $\vec{p}$)는

$$
\vec{n} \cdot (\vec{p} - \vec{a}) = 0
$$

을 만족합니다. $A(x_1, y_1, z_1)$, $\vec{n} = (a, b, c)$이면

$$
\begin{aligned}
&a(x - x_1) + b(y - y_1) \\
&\quad + c(z - z_1) = 0
\end{aligned}
$$

이고, 전개하면 $ax + by + cz + d = 0$ 꼴이 됩니다. 거꾸로 $(a, b, c) \neq (0, 0, 0)$일 때 $ax + by + cz + d = 0$은 법선벡터가 $(a, b, c)$인 평면입니다.

## 유도 과정

**1단계.** 평면 위의 점 $P$를 잡습니다. $P \neq A$이면 직선 $AP$는 평면 위에 있습니다. 법선벡터 $\vec{n}$은 평면에 수직이므로 평면 위의 모든 직선과 수직이고, 따라서 $\vec{n} \perp \overrightarrow{AP}$입니다. $P = A$이면 $\overrightarrow{AP} = \vec{0}$입니다. 어느 경우든

$$
\vec{n} \cdot \overrightarrow{AP} = 0
$$

**2단계.** 거꾸로 $\vec{n} \cdot \overrightarrow{AP} = 0$인 점 $P$는, $A$를 지나고 $\vec{n}$에 수직인 직선 $AP$ 위에 있습니다. 점 $A$를 지나고 $\vec{n}$에 수직인 직선들은 모두 그 평면 위에 있으므로 $P$도 평면 위에 있습니다. 즉 1단계의 식은 평면을 정확히 나타냅니다.

**3단계.** $\overrightarrow{AP} = \vec{p} - \vec{a}$이므로 $\vec{n} \cdot (\vec{p} - \vec{a}) = 0$입니다.

**4단계.** $P(x, y, z)$로 놓으면 $\overrightarrow{AP} = (x - x_1,\ y - y_1,\ z - z_1)$이고, 내적의 성분 공식으로 계산하면

$$
\begin{aligned}
&a(x - x_1) + b(y - y_1) \\
&\quad + c(z - z_1) = 0
\end{aligned}
$$

**5단계.** 전개하고 상수항을 $d = -(ax_1 + by_1 + cz_1)$로 놓으면 $ax + by + cz + d = 0$입니다.

**역의 확인.** $(a, b, c) \neq (0, 0, 0)$이면, 예를 들어 $a \neq 0$일 때 점 $\left(-\dfrac{d}{a}, 0, 0\right)$이 식을 만족합니다. 이 점을 $A$로 잡으면 식은 4단계의 꼴로 바뀌므로, $A$를 지나고 법선벡터가 $(a, b, c)$인 평면입니다.

## 두 평면이 이루는 각

두 평면의 법선벡터가 $\vec{n_1}$, $\vec{n_2}$일 때, 두 평면이 이루는 각 $\theta$ ($0 \le \theta \le \dfrac{\pi}{2}$)는 두 법선벡터가 이루는 각으로 구합니다.

$$
\cos\theta = \frac{|\vec{n_1} \cdot \vec{n_2}|}{|\vec{n_1}||\vec{n_2}|}
$$

- 두 평면이 수직 $\iff \vec{n_1} \cdot \vec{n_2} = 0$
- 두 평면이 평행(또는 일치) $\iff \vec{n_2} = k\vec{n_1}$
- 직선과 평면이 수직 $\iff$ 직선의 방향벡터가 평면의 법선벡터에 평행

> 참고: 점 $(x_1, y_1, z_1)$과 평면 $ax + by + cz + d = 0$ 사이의 거리는 $\dfrac{|ax_1 + by_1 + cz_1 + d|}{\sqrt{a^2 + b^2 + c^2}}$로, 평면에서 점과 직선 사이의 거리 공식과 같은 꼴입니다.

## 예시

**예 1.** 점 $(1, -2, 3)$을 지나고 법선벡터가 $(2, 1, -1)$인 평면은

$$
\begin{aligned}
2(x - 1) + (y + 2) - (z - 3) &= 0 \\
2x + y - z + 3 &= 0
\end{aligned}
$$

검산: $(1, -2, 3)$을 넣으면 $2 - 2 - 3 + 3 = 0$입니다.

**예 2.** 세 점 $A(1, 0, 0)$, $B(0, 2, 0)$, $C(0, 0, 3)$을 지나는 평면을 구해 봅시다. 법선벡터를 $\vec{n} = (a, b, c)$라 하면 $\vec{n}$은 $\overrightarrow{AB} = (-1, 2, 0)$, $\overrightarrow{AC} = (-1, 0, 3)$과 모두 수직입니다.

$$
\begin{aligned}
-a + 2b &= 0 \\
-a + 3c &= 0
\end{aligned}
$$

$a = 6$으로 놓으면 $b = 3$, $c = 2$입니다. 점 $A$를 지나므로

$$
6(x - 1) + 3y + 2z = 0 \ \Rightarrow\ 6x + 3y + 2z = 6
$$

검산: $B$를 넣으면 $6$, $C$를 넣으면 $6$으로 맞습니다.

**예 3.** 두 평면 $x + y = 1$, $x + z = 2$가 이루는 각은 법선벡터 $(1, 1, 0)$, $(1, 0, 1)$로 구합니다.

$$
\cos\theta = \frac{|1|}{\sqrt{2}\sqrt{2}} = \frac{1}{2}
$$

이므로 $\theta = \dfrac{\pi}{3}$입니다.

## 자주 하는 실수

- 평면 $ax + by + cz + d = 0$의 $(a, b, c)$를 평면 위의 방향으로 착각합니다. $(a, b, c)$는 평면에 **수직**인 벡터입니다.
- 두 평면이 이루는 각을 구할 때 절댓값을 빼먹어 둔각을 답으로 씁니다. 두 평면이 이루는 각은 $90^\circ$ 이하입니다.

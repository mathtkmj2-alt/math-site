---
title: 위치벡터와 벡터의 성분
level: high
grade: 기하
category: 벡터
summary: 시점을 원점 O로 고정한 벡터가 위치벡터입니다. 위치벡터로 내분점을 나타내고, 벡터를 좌표처럼 성분으로 써서 계산합니다.
formula: '\begin{aligned}&\overrightarrow{AB} = \vec{b} - \vec{a} \\ &\vec{p} = \frac{m\vec{b} + n\vec{a}}{m+n} \\ &|\vec{a}| = \sqrt{a_1^2 + a_2^2 + a_3^2}\end{aligned}'
formulas:
  - name: 위치벡터로 나타낸 벡터
    tex: '\overrightarrow{AB} = \vec{b} - \vec{a}'
  - name: 내분점의 위치벡터
    tex: '\vec{p} = \frac{m\vec{b} + n\vec{a}}{m+n}'
    note: '선분 $AB$를 $m : n$ ($m > 0,\ n > 0$)으로 내분하는 점'
  - name: 벡터의 크기 (성분)
    tex: '|\vec{a}| = \sqrt{a_1^2 + a_2^2 + a_3^2}'
points:
  - '**위치벡터**: 고정한 점 $O$에 대하여 $\vec{a} = \overrightarrow{OA}$'
  - '중점의 위치벡터는 $\frac{\vec{a} + \vec{b}}{2}$'
  - '성분: $\vec{a} = (a_1, a_2, a_3)$. 같을 조건, 합·차·실수배는 성분끼리 계산'
  - '$A(a_1, a_2, a_3)$, $B(b_1, b_2, b_3)$이면 $\overrightarrow{AB} = (b_1 - a_1,\ b_2 - a_2,\ b_3 - a_3)$'
order: 7020
prerequisites: [high/vectors, high/space-coordinates]
---

## 개념

평면이나 공간에서 한 점 $O$를 고정하면, 임의의 점 $A$에 대하여 벡터 $\vec{a} = \overrightarrow{OA}$가 하나로 정해집니다. 거꾸로 벡터 $\vec{a}$가 주어지면 점 $A$도 하나로 정해집니다. 이 $\vec{a}$를 점 $O$에 대한 점 $A$의 **위치벡터**라고 합니다. 보통 $O$는 원점으로 잡습니다.

두 점 $A$, $B$의 위치벡터가 $\vec{a}$, $\vec{b}$이면

$$
\overrightarrow{AB} = \vec{b} - \vec{a}
$$

## 공식: 내분점의 위치벡터

선분 $AB$를 $m : n$ ($m > 0$, $n > 0$)으로 내분하는 점 $P$의 위치벡터 $\vec{p}$는

$$
\vec{p} = \frac{m\vec{b} + n\vec{a}}{m+n}
$$

특히 중점의 위치벡터는 $\dfrac{\vec{a} + \vec{b}}{2}$입니다.

## 유도 과정

**1단계.** 점 $P$는 선분 $AB$ 위에 있고 $\overline{AP} : \overline{AB} = m : (m+n)$입니다. $\overrightarrow{AP}$와 $\overrightarrow{AB}$는 방향이 같으므로

$$
\overrightarrow{AP} = \frac{m}{m+n}\overrightarrow{AB}
$$

**2단계.** 두 벡터를 위치벡터로 바꿉니다.

$$
\vec{p} - \vec{a} = \frac{m}{m+n}(\vec{b} - \vec{a})
$$

**3단계.** $\vec{p}$에 대해 풀고 통분합니다.

$$
\begin{aligned}
\vec{p} &= \frac{(m+n)\vec{a} + m\vec{b} - m\vec{a}}{m+n} \\
&= \frac{m\vec{b} + n\vec{a}}{m+n}
\end{aligned}
$$

## 벡터의 성분

**평면벡터.** 좌표평면에서 원점 $O$와 두 점 $E_1(1, 0)$, $E_2(0, 1)$에 대하여 $\vec{e_1} = \overrightarrow{OE_1}$, $\vec{e_2} = \overrightarrow{OE_2}$라 합니다. 점 $A(a_1, a_2)$의 위치벡터는

$$
\vec{a} = a_1\vec{e_1} + a_2\vec{e_2} = (a_1, a_2)
$$

로 나타낼 수 있고, $a_1$, $a_2$를 $\vec{a}$의 $x$**성분**, $y$**성분**이라고 합니다. 크기는 원점과 점 $A$ 사이의 거리이므로 $|\vec{a}| = \sqrt{a_1^2 + a_2^2}$입니다.

**공간벡터.** 좌표공간에서는 $\vec{e_1} = (1, 0, 0)$, $\vec{e_2} = (0, 1, 0)$, $\vec{e_3} = (0, 0, 1)$을 써서

$$
\begin{aligned}
\vec{a} &= a_1\vec{e_1} + a_2\vec{e_2} + a_3\vec{e_3} \\
&= (a_1, a_2, a_3)
\end{aligned}
$$

이고 $|\vec{a}| = \sqrt{a_1^2 + a_2^2 + a_3^2}$입니다.

**성분으로 하는 연산.** 벡터의 연산 법칙에 따라 성분끼리 계산하면 됩니다. 공간벡터 $\vec{a} = (a_1, a_2, a_3)$, $\vec{b} = (b_1, b_2, b_3)$에 대하여

$$
\begin{aligned}
\vec{a} = \vec{b} &\iff a_i = b_i\ (i = 1, 2, 3) \\
\vec{a} \pm \vec{b} &= (a_1 \pm b_1,\ a_2 \pm b_2,\ a_3 \pm b_3) \\
k\vec{a} &= (ka_1,\ ka_2,\ ka_3)
\end{aligned}
$$

두 점 $A(a_1, a_2, a_3)$, $B(b_1, b_2, b_3)$에 대하여 $\overrightarrow{AB} = (b_1 - a_1,\ b_2 - a_2,\ b_3 - a_3)$입니다. 평면벡터도 성분이 두 개일 뿐 같습니다.

## 예시

**예 1.** 삼각형 $ABC$의 무게중심 $G$의 위치벡터를 구해 봅시다. $BC$의 중점 $M$의 위치벡터는 $\dfrac{\vec{b} + \vec{c}}{2}$이고, $G$는 중선 $AM$을 $2 : 1$로 내분하므로 ($2 \times \dfrac{\vec{b} + \vec{c}}{2} = \vec{b} + \vec{c}$)

$$
\begin{aligned}
\vec{g} &= \frac{(\vec{b} + \vec{c}) + \vec{a}}{2 + 1} \\
&= \frac{\vec{a} + \vec{b} + \vec{c}}{3}
\end{aligned}
$$

**예 2.** 두 점 $A(1, 2, -1)$, $B(3, -2, 3)$에 대하여

$$
\begin{aligned}
\overrightarrow{AB} &= (2, -4, 4) \\
|\overrightarrow{AB}| &= \sqrt{4 + 16 + 16} = 6
\end{aligned}
$$

$\overrightarrow{AB}$와 같은 방향의 단위벡터는 크기로 나누어 $\left(\dfrac{1}{3}, -\dfrac{2}{3}, \dfrac{2}{3}\right)$입니다.

**예 3.** $\vec{a} = (2, 1)$, $\vec{b} = (-1, 3)$이면 $2\vec{a} - \vec{b} = (5, -1)$이고 $|2\vec{a} - \vec{b}| = \sqrt{26}$입니다.

## 자주 하는 실수

- $\overrightarrow{AB}$의 성분을 $A - B$로 계산합니다. **종점 $-$ 시점**, 즉 $\vec{b} - \vec{a}$입니다.
- 내분점 공식에서 $m$을 $\vec{a}$에 곱합니다. $A$에서 먼 쪽 비율 $m$이 $\vec{b}$에 곱해집니다.

---
title: 벡터의 뜻과 연산
level: high
grade: 기하
category: 벡터
summary: 벡터는 크기와 방향을 함께 가진 양입니다. 화살표로 나타내어 덧셈, 뺄셈, 실수배를 하며, 평면과 공간에서 같은 규칙이 성립합니다.
formula: '\begin{aligned}&\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC} \\ &\overrightarrow{OB} - \overrightarrow{OA} = \overrightarrow{AB} \\ &|k\vec{a}| = |k||\vec{a}| \\ &\vec{a} \parallel \vec{b} \iff \vec{b} = k\vec{a}\ (k \neq 0)\end{aligned}'
formulas:
  - name: 벡터의 덧셈
    tex: '\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}'
  - name: 벡터의 뺄셈
    tex: '\overrightarrow{OB} - \overrightarrow{OA} = \overrightarrow{AB}'
  - name: 실수배의 크기
    tex: '|k\vec{a}| = |k||\vec{a}|'
  - name: 두 벡터의 평행 조건
    tex: '\vec{a} \parallel \vec{b} \iff \vec{b} = k\vec{a}'
    note: '$k \neq 0$'
points:
  - '**벡터**: 크기와 방향을 함께 가진 양. 크기 $|\vec{a}|$, 크기가 1이면 **단위벡터**'
  - '크기와 방향이 같으면 위치가 달라도 같은 벡터. $\overrightarrow{BA} = -\overrightarrow{AB}$'
  - '$k\vec{a}$: 크기 $|k||\vec{a}|$, $k > 0$이면 같은 방향, $k < 0$이면 반대 방향'
  - '세 점 $A, B, C$가 한 직선 위 $\iff \overrightarrow{AC} = k\overrightarrow{AB}$'
  - '교환법칙, 결합법칙, 분배법칙이 성립'
order: 7018
prerequisites: []
---

## 개념

길이, 넓이처럼 크기만으로 정해지는 양을 **스칼라**, 힘이나 속도처럼 **크기와 방향을 함께 가진 양**을 **벡터**라고 합니다.

- 점 $A$에서 점 $B$로 향하는 방향과 선분 $AB$의 길이를 가진 벡터를 $\overrightarrow{AB}$로 씁니다. $A$를 **시점**, $B$를 **종점**이라고 합니다. 한 문자로 $\vec{a}$처럼 쓰기도 합니다.
- 벡터의 **크기**: 선분의 길이, $|\overrightarrow{AB}|$ 또는 $|\vec{a}|$
- **단위벡터**: 크기가 1인 벡터
- **영벡터** $\vec{0}$: 시점과 종점이 같은 벡터. 크기는 0이고 방향은 생각하지 않습니다.
- **서로 같은 벡터**: 크기와 방향이 모두 같으면 위치가 달라도 $\vec{a} = \vec{b}$입니다.
- $-\vec{a}$: $\vec{a}$와 크기는 같고 방향이 반대인 벡터. $\overrightarrow{BA} = -\overrightarrow{AB}$

평면에서 다루는 벡터를 **평면벡터**, 공간에서 다루는 벡터를 **공간벡터**라고 합니다. 아래의 연산 규칙은 둘 다에서 똑같이 성립합니다.

## 연산

**덧셈.** $\vec{a} = \overrightarrow{AB}$일 때 $\vec{b} = \overrightarrow{BC}$가 되도록 점 $C$를 잡으면 $\vec{a} + \vec{b} = \overrightarrow{AC}$입니다(삼각형법). 시점을 같게 놓고 두 벡터로 평행사변형을 만들면 그 대각선이 합이 됩니다(평행사변형법).

$$
\begin{aligned}
\vec{a} + \vec{b} &= \vec{b} + \vec{a} \\
(\vec{a} + \vec{b}) + \vec{c} &= \vec{a} + (\vec{b} + \vec{c}) \\
\vec{a} + \vec{0} &= \vec{a},\quad \vec{a} + (-\vec{a}) = \vec{0}
\end{aligned}
$$

**뺄셈.** $\vec{a} - \vec{b} = \vec{a} + (-\vec{b})$로 정합니다. 시점을 같게 놓으면 $\vec{b}$의 종점에서 $\vec{a}$의 종점으로 향하는 벡터입니다.

$$
\overrightarrow{OB} - \overrightarrow{OA} = \overrightarrow{AB}
$$

**실수배.** 실수 $k$와 $\vec{a}$에 대하여 $k\vec{a}$는

- 크기: $|k||\vec{a}|$
- 방향: $k > 0$이면 $\vec{a}$와 같은 방향, $k < 0$이면 반대 방향
- $k = 0$이거나 $\vec{a} = \vec{0}$이면 $k\vec{a} = \vec{0}$

$$
\begin{aligned}
k(l\vec{a}) &= (kl)\vec{a} \\
(k + l)\vec{a} &= k\vec{a} + l\vec{a} \\
k(\vec{a} + \vec{b}) &= k\vec{a} + k\vec{b}
\end{aligned}
$$

## 왜 그럴까?

**$\overrightarrow{OB} - \overrightarrow{OA} = \overrightarrow{AB}$인 이유**

**1단계.** 삼각형법에 의해 $\overrightarrow{OA} + \overrightarrow{AB} = \overrightarrow{OB}$입니다. ($O$에서 $A$로 갔다가 $A$에서 $B$로 가면 $O$에서 $B$로 간 것과 같습니다.)

**2단계.** 양변에 $-\overrightarrow{OA}$를 더하면 $\overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA}$입니다. 이 식은 "종점 쪽 $-$ 시점 쪽"으로 기억하면 좋고, 위치벡터에서 계속 쓰입니다.

## 벡터의 평행

영벡터가 아닌 두 벡터 $\vec{a}$, $\vec{b}$의 방향이 같거나 반대이면 평행하다고 하고 $\vec{a} \parallel \vec{b}$로 씁니다.

$$
\vec{a} \parallel \vec{b} \iff \vec{b} = k\vec{a}\ (k \neq 0)
$$

이를 이용하면 서로 다른 세 점 $A$, $B$, $C$가 한 직선 위에 있을 조건은 $\overrightarrow{AC} = k\overrightarrow{AB}$를 만족하는 실수 $k$가 있는 것입니다.

> 참고: 영벡터가 아니고 서로 평행하지 않은 두 벡터 $\vec{a}$, $\vec{b}$에 대하여 $m\vec{a} + n\vec{b} = m'\vec{a} + n'\vec{b}$이면 $m = m'$, $n = n'$입니다.

## 예시

**예 1.** 평행사변형 $ABCD$에서 $\overrightarrow{AB} = \vec{a}$, $\overrightarrow{AD} = \vec{b}$라 하면

$$
\begin{aligned}
\overrightarrow{AC} &= \overrightarrow{AB} + \overrightarrow{BC} = \vec{a} + \vec{b} \\
\overrightarrow{BD} &= \overrightarrow{AD} - \overrightarrow{AB} = \vec{b} - \vec{a}
\end{aligned}
$$

($\overrightarrow{BC} = \overrightarrow{AD}$는 평행사변형의 마주 보는 변이므로 크기와 방향이 같습니다.)

**예 2.** 다항식처럼 계산합니다.

$$
\begin{aligned}
&2(\vec{a} - 3\vec{b}) - (\vec{a} - 4\vec{b}) \\
&= 2\vec{a} - 6\vec{b} - \vec{a} + 4\vec{b} \\
&= \vec{a} - 2\vec{b}
\end{aligned}
$$

## 자주 하는 실수

- 크기가 같으면 같은 벡터라고 생각합니다. 방향까지 같아야 합니다. $\overrightarrow{AB} \neq \overrightarrow{BA}$입니다.
- $|\vec{a} + \vec{b}| = |\vec{a}| + |\vec{b}|$라고 계산합니다. 두 벡터의 방향이 같을 때(또는 한쪽이 영벡터일 때)만 성립하고, 일반적으로는 $|\vec{a} + \vec{b}| \le |\vec{a}| + |\vec{b}|$입니다.
- $\overrightarrow{OB} - \overrightarrow{OA}$를 $\overrightarrow{BA}$로 씁니다. 결과는 $\overrightarrow{AB}$입니다.

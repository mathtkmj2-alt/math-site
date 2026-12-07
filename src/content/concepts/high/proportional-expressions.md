---
title: 비례식
level: high
grade: 공통수학2
category: 함수와 그래프
summary: 비의 값이 같은 두 비를 등호로 나타낸 식이 비례식입니다. 비례식은 0이 아닌 비례상수 k를 써서 a = bk, c = dk처럼 나타낼 수 있습니다.
formula: '\begin{aligned}&a : b = c : d \iff \frac{a}{b} = \frac{c}{d} = k \\ &\iff a = bk,\ c = dk\end{aligned}'
formulas:
  - name: 두 비의 비례식
    tex: '\begin{aligned}&a : b = c : d \iff \frac{a}{b} = \frac{c}{d} = k \\ &\iff a = bk,\ c = dk\end{aligned}'
    note: '$k$는 0이 아닌 실수'
  - name: 세 수의 연비
    tex: '\begin{aligned}&a : b : c = d : e : f \\ &\iff \frac{a}{d} = \frac{b}{e} = \frac{c}{f} = k \\ &\iff a = dk,\ b = ek,\ c = fk\end{aligned}'
    note: '$k$는 0이 아닌 실수'
points:
  - '**비례식**: 비의 값이 같은 두 개의 비 $a : b$와 $c : d$를 $a : b = c : d$ 또는 $\frac{a}{b} = \frac{c}{d}$와 같이 나타낸 식'
  - '비례식이 주어지면 비례상수 $k$ ($k \neq 0$)를 써서 각 문자를 $k$에 대한 식으로 나타냄'
order: 2428
prerequisites: [high/rational-expressions]
---

## 개념

비의 값이 같은 두 비 $a : b$와 $c : d$를 등호로 연결한 식 $a : b = c : d$, 또는 $\dfrac{a}{b} = \dfrac{c}{d}$를 **비례식**이라고 합니다.

## 왜 그럴까?

비례식의 공통인 값을 $k$라고 하면 $\dfrac{a}{b} = k$, $\dfrac{c}{d} = k$이므로 분모를 곱하여 $a = bk$, $c = dk$입니다. 세 수의 연비 $a : b : c = d : e : f$도 각 비의 값이 같다는 뜻이므로 $\dfrac{a}{d} = \dfrac{b}{e} = \dfrac{c}{f} = k$로 놓을 수 있습니다.

이렇게 놓으면 여러 문자가 $k$ 하나로 나타나므로, 비례식이 주어진 유리식의 값을 구할 때 대입하여 $k$를 약분할 수 있습니다. 예를 들어 $x : y = 2 : 5$이면 $x = 2k$, $y = 5k$이므로

$$
\frac{x + y}{x} = \frac{7k}{2k} = \frac{7}{2}
$$

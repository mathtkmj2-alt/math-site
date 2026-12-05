---
title: 확률의 곱셈정리와 독립
level: high
grade: 확률과 통계
category: 확률
summary: 두 사건이 동시에 일어날 확률은 P(A)×P(B|A)입니다. 한 사건이 일어나는지가 다른 사건의 확률에 영향을 주지 않으면 두 사건은 독립이고, 이때 P(A∩B)=P(A)P(B)입니다.
formula: '\begin{aligned}&\mathrm{P}(A \cap B) = \mathrm{P}(A)\,\mathrm{P}(B \mid A) \\ &A,\ B\text{가 독립} \\ &\iff \mathrm{P}(A \cap B) = \mathrm{P}(A)\,\mathrm{P}(B) \\ &\text{독립이면 } \mathrm{P}(B \mid A) = \mathrm{P}(B)\end{aligned}'
formulas:
  - name: 확률의 곱셈정리
    tex: '\mathrm{P}(A \cap B) = \mathrm{P}(A)\,\mathrm{P}(B \mid A)'
    note: '$\mathrm{P}(A) > 0$'
  - name: 두 사건이 독립일 조건
    tex: '\mathrm{P}(A \cap B) = \mathrm{P}(A)\,\mathrm{P}(B)'
    note: '$A$, $B$가 독립일 필요충분조건'
  - name: 독립일 때의 조건부확률
    tex: '\mathrm{P}(B \mid A) = \mathrm{P}(B)'
points:
  - '**독립**: $\mathrm{P}(B \mid A) = \mathrm{P}(B \mid A^C) = \mathrm{P}(B)$. 독립이 아니면 **종속**'
  - '$A$, $B$가 독립이면 $A$와 $B^C$, $A^C$와 $B^C$도 각각 독립'
order: 5014
prerequisites: [high/conditional-probability]
---

## 확률의 곱셈정리

두 사건 $A$, $B$에 대하여 $\mathrm{P}(A) > 0$, $\mathrm{P}(B) > 0$이면

$$
\begin{aligned}
\mathrm{P}(A \cap B) &= \mathrm{P}(A)\,\mathrm{P}(B \mid A) \\
&= \mathrm{P}(B)\,\mathrm{P}(A \mid B)
\end{aligned}
$$

이것을 **확률의 곱셈정리**라 합니다.

### 유도 과정

**1단계.** 조건부확률의 정의는 $\mathrm{P}(B \mid A) = \dfrac{\mathrm{P}(A \cap B)}{\mathrm{P}(A)}$입니다.

**2단계.** 양변에 $\mathrm{P}(A)$를 곱하면 $\mathrm{P}(A \cap B) = \mathrm{P}(A)\,\mathrm{P}(B \mid A)$입니다.

**3단계.** $A$와 $B$의 역할을 바꾸어 $\mathrm{P}(A \mid B) = \dfrac{\mathrm{P}(A \cap B)}{\mathrm{P}(B)}$에서 같은 방법으로 둘째 식을 얻습니다.

말로 하면 "**먼저 $A$가 일어날 확률**에 **$A$가 일어났을 때 $B$가 일어날 확률**을 곱한다"입니다.

## 사건의 독립과 종속

$0 < \mathrm{P}(A) < 1$인 사건 $A$에 대하여, 사건 $A$가 일어나든 일어나지 않든 사건 $B$가 일어날 확률이 변하지 않을 때, 즉

$$
\mathrm{P}(B \mid A) = \mathrm{P}(B \mid A^C) = \mathrm{P}(B)
$$

일 때 두 사건 $A$와 $B$는 서로 **독립**이라 합니다. 독립이 아닌 두 사건은 서로 **종속**이라 합니다.

### 독립일 조건

$0 < \mathrm{P}(A) < 1$, $\mathrm{P}(B) > 0$일 때

$$
A,\ B\text{가 독립} \iff \mathrm{P}(A \cap B) = \mathrm{P}(A)\,\mathrm{P}(B)
$$

**1단계.** $A$, $B$가 독립이면 $\mathrm{P}(B \mid A) = \mathrm{P}(B)$이므로, 곱셈정리에 넣어 $\mathrm{P}(A \cap B) = \mathrm{P}(A)\,\mathrm{P}(B)$를 얻습니다.

**2단계.** 거꾸로 $\mathrm{P}(A \cap B) = \mathrm{P}(A)\,\mathrm{P}(B)$이면, 양변을 $\mathrm{P}(A)$로 나누어 $\mathrm{P}(B \mid A) = \mathrm{P}(B)$입니다.

**3단계.** 이때 $A^C$에 대해서도 확인합니다. $B$는 $A \cap B$와 $A^C \cap B$로 겹치지 않게 나뉘므로

$$
\begin{aligned}
\mathrm{P}(A^C \cap B) &= \mathrm{P}(B) - \mathrm{P}(A)\,\mathrm{P}(B) \\
&= \mathrm{P}(A^C)\,\mathrm{P}(B)
\end{aligned}
$$

$\mathrm{P}(A^C) = 1 - \mathrm{P}(A) > 0$이므로 양변을 $\mathrm{P}(A^C)$로 나누면 $\mathrm{P}(B \mid A^C) = \mathrm{P}(B)$도 성립합니다. (같은 계산으로 $A$, $B$가 독립이면 $A$와 $B^C$, $A^C$와 $B^C$도 각각 독립임을 알 수 있습니다.)

그래서 실제로 독립인지 판단할 때는 $\mathrm{P}(A \cap B)$와 $\mathrm{P}(A)\,\mathrm{P}(B)$가 같은지를 확인하면 됩니다.

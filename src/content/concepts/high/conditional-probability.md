---
title: 조건부확률
level: high
grade: 확률과 통계
category: 확률
summary: 사건 A가 일어났다는 조건 아래에서 사건 B가 일어날 확률 P(B|A)는 표본공간을 A로 좁혀서 구한 확률이며, P(A∩B)를 P(A)로 나눈 값입니다.
formula: '\mathrm{P}(B \mid A) = \dfrac{\mathrm{P}(A \cap B)}{\mathrm{P}(A)}\ \ (\mathrm{P}(A) > 0)'
formulas:
  - name: 조건부확률
    tex: '\mathrm{P}(B \mid A) = \dfrac{\mathrm{P}(A \cap B)}{\mathrm{P}(A)}'
    note: '$\mathrm{P}(A) > 0$'
points:
  - '**조건부확률** $\mathrm{P}(B \mid A)$: 사건 $A$가 일어났을 때 사건 $B$가 일어날 확률'
  - '표본공간을 $A$로 좁힌 것과 같으므로 $\mathrm{P}(B \mid A) = \frac{n(A \cap B)}{n(A)}$'
order: 5012
prerequisites: [high/probability-addition]
---

## 개념

확률이 $0$이 아닌 사건 $A$가 일어났다고 할 때, 사건 $B$가 일어날 확률을 사건 $A$가 일어났을 때의 사건 $B$의 **조건부확률**이라 하고 기호로 $\mathrm{P}(B \mid A)$로 나타냅니다.

$$
\mathrm{P}(B \mid A) = \frac{\mathrm{P}(A \cap B)}{\mathrm{P}(A)} \quad (\mathrm{P}(A) > 0)
$$

세로 막대 $\mid$의 오른쪽이 "주어진 조건", 왼쪽이 "확률을 구하려는 사건"입니다.

## 유도 과정 (표본공간을 좁히기)

각 근원사건의 가능성이 같은 경우로 설명합니다.

**1단계. 조건이 주는 정보를 생각합니다.** "$A$가 일어났다"는 것을 알면, 실제로 일어난 결과는 $A$의 원소 중 하나입니다. $A$ 밖의 결과는 더 이상 가능하지 않습니다.

**2단계. 새 표본공간은 $A$입니다.** 그래서 이제는 $A$를 표본공간으로 보고 확률을 구합니다. $A$의 원소들은 원래 가능성이 같았으므로, 좁힌 뒤에도 가능성이 서로 같습니다.

**3단계. 그 안에서 $B$가 일어나는 경우를 셉니다.** 좁힌 표본공간 $A$ 안에서 $B$가 일어나는 결과는 $A \cap B$의 원소입니다. 따라서

$$
\mathrm{P}(B \mid A) = \frac{n(A \cap B)}{n(A)}
$$

**4단계. 확률로 바꿉니다.** 분자와 분모를 각각 $n(S)$로 나누면

$$
\frac{n(A \cap B)}{n(A)} = \frac{n(A \cap B)/n(S)}{n(A)/n(S)} = \frac{\mathrm{P}(A \cap B)}{\mathrm{P}(A)}
$$

이 식을 일반적인 조건부확률의 정의로 씁니다.

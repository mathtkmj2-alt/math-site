---
title: 특수한 형태의 유리식 계산
level: high
grade: 공통수학2
category: 함수와 그래프
summary: 분자의 차수가 분모의 차수 이상이면 나눗셈으로 변형하고, 분모가 두 인수의 곱이면 부분분수로 변형하며, 분모나 분자가 분수식인 번분수식은 분자에 분모의 역수를 곱하여 계산합니다.
formula: '\begin{aligned}&\frac{1}{AB} = \frac{1}{B - A}\left(\frac{1}{A} - \frac{1}{B}\right) \\ &\frac{\;\frac{A}{B}\;}{\frac{C}{D}} = \frac{AD}{BC}\end{aligned}'
formulas:
  - name: 부분분수로 변형
    tex: '\frac{1}{AB} = \frac{1}{B - A}\left(\frac{1}{A} - \frac{1}{B}\right)'
    note: '$A \neq B$'
  - name: 번분수식
    tex: '\frac{\;\frac{A}{B}\;}{\frac{C}{D}} = \frac{A}{B} \div \frac{C}{D} = \frac{AD}{BC}'
  - name: 분모만 분수식
    tex: '\frac{A}{\;\frac{B}{C}\;} = A \times \frac{C}{B} = \frac{AC}{B}'
  - name: 분자만 분수식
    tex: '\frac{\;\frac{A}{B}\;}{C} = \frac{A}{B} \times \frac{1}{C} = \frac{A}{BC}'
points:
  - '**(분자의 차수) ≥ (분모의 차수)**: 분자를 분모로 나누어 (분자의 차수) < (분모의 차수)가 되도록 변형한 뒤 계산'
  - '**유리식이 네 개 이상**: 계산이 간단해지도록 적당히 두 개씩 묶어서 계산'
  - '**분모가 두 개 이상의 인수의 곱**: 부분분수로 변형'
  - '**분모 또는 분자가 분수식**: 분자에 분모의 역수를 곱하여 계산'
  - '**번분수식**: 분자 또는 분모가 분수식인 유리식'
order: 2426
prerequisites: [high/rational-expressions]
---

## 유도 과정

**부분분수.** 오른쪽을 통분하면

$$
\begin{aligned}
\frac{1}{B - A}\left(\frac{1}{A} - \frac{1}{B}\right) &= \frac{1}{B - A} \cdot \frac{B - A}{AB} \\
&= \frac{1}{AB}
\end{aligned}
$$

입니다. 그래서 $\dfrac{1}{x(x + 2)} = \dfrac{1}{2}\left(\dfrac{1}{x} - \dfrac{1}{x + 2}\right)$처럼 쪼갤 수 있고, 여러 개를 더하면 가운데 항이 지워집니다.

**나누어 변형하기.** 분자를 분모로 나눈 몫이 $Q$, 나머지가 $R$이면 $\dfrac{A}{B} = Q + \dfrac{R}{B}$입니다. 예를 들어

$$
\frac{x + 3}{x + 1} = \frac{(x + 1) + 2}{x + 1} = 1 + \frac{2}{x + 1}
$$

**번분수식.** 분수선은 나눗셈이므로 $\dfrac{\frac{A}{B}}{\frac{C}{D}} = \dfrac{A}{B} \div \dfrac{C}{D}$이고, 나누는 식의 역수를 곱하면 $\dfrac{AD}{BC}$입니다.

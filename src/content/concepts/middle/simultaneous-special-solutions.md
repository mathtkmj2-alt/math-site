---
title: 해가 특수한 연립방정식
level: middle
grade: 중2
category: 연립일차방정식
summary: 두 방정식을 변형했을 때 계수와 상수항이 모두 같으면 해가 무수히 많고, 계수는 같은데 상수항만 다르면 해가 없습니다. 계수의 비와 상수항의 비로 판단할 수 있습니다.
formula: '\begin{aligned}&\frac{a}{a''} = \frac{b}{b''} = \frac{c}{c''} \Rightarrow \text{해가 무수히 많음} \\ &\frac{a}{a''} = \frac{b}{b''} \neq \frac{c}{c''} \Rightarrow \text{해가 없음} \\ &\frac{a}{a''} \neq \frac{b}{b''} \Rightarrow \text{해가 한 쌍}\end{aligned}'
formulas:
  - name: 해가 무수히 많은 조건
    tex: '\frac{a}{a''} = \frac{b}{b''} = \frac{c}{c''}'
    note: '연립방정식 $\begin{cases} ax + by = c \\ a''x + b''y = c'' \end{cases}$에서 (분모는 $0$이 아님)'
  - name: 해가 없는 조건
    tex: '\frac{a}{a''} = \frac{b}{b''} \neq \frac{c}{c''}'
  - name: 해가 한 쌍인 조건
    tex: '\frac{a}{a''} \neq \frac{b}{b''}'
  - name: 소거한 결과
    tex: '\begin{aligned}&0 \times x + 0 \times y = 0 \Rightarrow \text{무수히 많음} \\ &0 \times x + 0 \times y = k\ (k \neq 0) \Rightarrow \text{없음}\end{aligned}'
points:
  - '**해가 무수히 많은 연립방정식**: 두 일차방정식을 변형하였을 때, 미지수의 계수와 상수항이 각각 같음 → 두 방정식이 같은 방정식'
  - '**해가 없는 연립방정식**: 두 일차방정식을 변형하였을 때, 미지수의 계수는 각각 같고 상수항은 서로 다름'
  - '해가 무수히 많으면 미지수를 소거할 때 $0 \times x + 0 \times y = 0$ 꼴이 됨'
  - '해가 없으면 미지수를 소거할 때 $0 \times x + 0 \times y = k$ ($k \neq 0$) 꼴이 됨'
order: 365
prerequisites: [middle/simultaneous-elimination]
---

## 개념

대부분의 연립방정식은 해가 한 쌍이지만, 두 방정식의 관계에 따라 해가 **무수히 많거나** **없을** 수 있습니다.

- 한 식에 적당한 수를 곱했더니 다른 식과 완전히 같아지면, 사실상 방정식이 하나뿐이므로 그 방정식의 해가 모두 연립방정식의 해입니다.
- 좌변은 같아지는데 우변이 다르면, 같은 값이 서로 다른 두 수와 같을 수 없으므로 해가 없습니다.

## 왜 그럴까?

$$
\begin{cases}
x - 2y = 3 & \cdots (1) \\
3x - 6y = 9 & \cdots (2)
\end{cases}
$$

식 (1)×3은 $3x - 6y = 9$로 식 (2)와 같습니다. 빼면 $0 \times x + 0 \times y = 0$이 되어 어떤 $x$, $y$를 넣어도 성립하므로 해가 무수히 많습니다. 이때 $\dfrac{1}{3} = \dfrac{-2}{-6} = \dfrac{3}{9}$입니다.

$$
\begin{cases}
x - 2y = 3 & \cdots (1) \\
3x - 6y = 5 & \cdots (3)
\end{cases}
$$

식 (1)×3 $-$ 식 (3)을 하면 $0 \times x + 0 \times y = 4$가 되어 성립하는 $x$, $y$가 없습니다. 이때 $\dfrac{1}{3} = \dfrac{-2}{-6} \neq \dfrac{3}{5}$입니다.

일반적으로 $\dfrac{a}{a'} = \dfrac{b}{b'} = t$이면 두 번째 식에 $t$를 곱했을 때 좌변이 첫 번째 식과 같아집니다. 그러면 상수항도 같은지($c = tc'$), 다른지에 따라 위의 두 경우로 나뉩니다. $\dfrac{a}{a'} \neq \dfrac{b}{b'}$이면 가감법으로 한 미지수를 소거한 뒤 남는 계수가 $0$이 아니므로 해가 한 쌍으로 정해집니다.

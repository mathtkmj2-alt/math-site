---
title: 이산확률변수의 평균과 분산
level: high
grade: 확률과 통계
category: 통계
summary: 이산확률변수의 평균(기댓값)은 각 값에 그 확률을 곱해 더한 E(X)이고, 분산은 편차의 제곱의 평균입니다. 분산은 V(X)=E(X²)−{E(X)}²로 계산하면 편리합니다.
formula: '\begin{aligned}&\mathrm{E}(X) = x_1p_1 + x_2p_2 + \cdots + x_np_n \\ &\mathrm{V}(X) = \mathrm{E}(X^2) - \{\mathrm{E}(X)\}^2 \\ &\mathrm{E}(aX + b) = a\,\mathrm{E}(X) + b \\ &\mathrm{V}(aX + b) = a^2\,\mathrm{V}(X) \\ &\sigma(aX + b) = |a|\,\sigma(X)\end{aligned}'
formulas:
  - name: 평균(기댓값)
    tex: '\mathrm{E}(X) = x_1p_1 + x_2p_2 + \cdots + x_np_n'
  - name: 분산
    tex: '\mathrm{V}(X) = \mathrm{E}(X^2) - \{\mathrm{E}(X)\}^2'
  - name: '$aX+b$의 평균'
    tex: '\mathrm{E}(aX + b) = a\,\mathrm{E}(X) + b'
  - name: '$aX+b$의 분산'
    tex: '\mathrm{V}(aX + b) = a^2\,\mathrm{V}(X)'
  - name: '$aX+b$의 표준편차'
    tex: '\sigma(aX + b) = |a|\,\sigma(X)'
points:
  - '**이산확률변수**: 가질 수 있는 값이 유한개이거나 셀 수 있는 확률변수'
  - '$\mathrm{P}(X = x_i) = p_i$이면 $0 \le p_i \le 1$, $p_1 + p_2 + \cdots + p_n = 1$'
  - '$\mathrm{E}(X) = m$일 때 분산 $\mathrm{V}(X) = \mathrm{E}((X - m)^2)$, 표준편차 $\sigma(X) = \sqrt{\mathrm{V}(X)}$'
order: 5018
prerequisites: [high/probability-definition, middle/variance-std]
---

## 확률변수와 확률분포

어떤 시행에서 표본공간의 각 결과에 하나의 실수를 대응시킨 것을 **확률변수**라 합니다. 예를 들어 동전 2개를 던져 나오는 앞면의 개수를 $X$라 하면 $X$는 $0, 1, 2$ 중 하나의 값을 갖습니다.

$X = 0, 1, 2$처럼 확률변수가 가질 수 있는 값이 유한개이거나 셀 수 있을 때 $X$를 **이산확률변수**라 합니다. $X$가 각 값을 가질 확률을 나타낸 것을 $X$의 **확률분포**라 합니다.

이산확률변수 $X$가 $x_1, x_2, \cdots, x_n$의 값을 갖고 $\mathrm{P}(X = x_i) = p_i$일 때 (이 대응을 **확률질량함수**라 부르기도 합니다)

1. $0 \le p_i \le 1$
2. $p_1 + p_2 + \cdots + p_n = 1$

## 평균, 분산, 표준편차

**평균(기댓값)**

$$
\mathrm{E}(X) = x_1 p_1 + x_2 p_2 + \cdots + x_n p_n
$$

$\mathrm{E}(X)$를 $m$으로 쓰기도 합니다. 각 값이 나올 확률을 '가중치'로 하는 평균입니다.

**분산**: 편차 $X - m$의 제곱의 평균입니다.

$$
\begin{aligned}
\mathrm{V}(X) &= \mathrm{E}\big((X - m)^2\big) \\
&= \textstyle\sum_{i=1}^{n} (x_i - m)^2 p_i
\end{aligned}
$$

**표준편차**: $\sigma(X) = \sqrt{\mathrm{V}(X)}$

## 유도 과정: V(X) = E(X²) − {E(X)}²

**1단계. 정의를 씁니다.** $\mathrm{V}(X) = \displaystyle\sum_{i=1}^{n} (x_i - m)^2 p_i$

**2단계. 제곱을 전개합니다.** $(x_i - m)^2 = x_i^2 - 2m x_i + m^2$이므로

$$
\begin{aligned}
\mathrm{V}(X) &= \textstyle\sum x_i^2 p_i - 2m \sum x_i p_i \\
&\quad + m^2 \textstyle\sum p_i
\end{aligned}
$$

**3단계. 각 합의 뜻을 읽습니다.**

- $\sum x_i^2 p_i$는 $X^2$의 평균 $\mathrm{E}(X^2)$입니다.
- $\sum x_i p_i = m$입니다.
- $\sum p_i = 1$입니다.

**4단계. 정리합니다.**

$$
\mathrm{V}(X) = \mathrm{E}(X^2) - 2m^2 + m^2 = \mathrm{E}(X^2) - m^2
$$

즉 "제곱의 평균에서 평균의 제곱을 뺀다"입니다.

## aX + b의 평균과 분산

$a$, $b$가 상수일 때

$$
\begin{aligned}
\mathrm{E}(aX + b) &= a\,\mathrm{E}(X) + b \\
\mathrm{V}(aX + b) &= a^2\,\mathrm{V}(X) \\
\sigma(aX + b) &= |a|\,\sigma(X)
\end{aligned}
$$

**왜 그럴까?** $\mathrm{E}(aX + b) = \sum (a x_i + b) p_i = a \sum x_i p_i + b \sum p_i = am + b$입니다. 또 $aX + b$의 편차는 $(a x_i + b) - (am + b) = a(x_i - m)$이므로 편차의 제곱은 $a^2$배가 되고, 분산도 $a^2$배가 됩니다. 모든 값에 $b$를 더하면 자료 전체가 옮겨질 뿐 흩어진 정도는 그대로이므로 $b$는 분산에 영향을 주지 않습니다.

## 예시

**예 1.** 동전 2개를 던져 나오는 앞면의 개수 $X$의 확률분포는 다음과 같습니다.

| $X$ | 0 | 1 | 2 | 합계 |
|---|---|---|---|---|
| $\mathrm{P}(X = x)$ | $\frac{1}{4}$ | $\frac{1}{2}$ | $\frac{1}{4}$ | 1 |

$$
\begin{aligned}
\mathrm{E}(X) &= 0 \cdot \tfrac{1}{4} + 1 \cdot \tfrac{1}{2} + 2 \cdot \tfrac{1}{4} = 1 \\
\mathrm{E}(X^2) &= 0 \cdot \tfrac{1}{4} + 1 \cdot \tfrac{1}{2} + 4 \cdot \tfrac{1}{4} = \tfrac{3}{2} \\
\mathrm{V}(X) &= \tfrac{3}{2} - 1^2 = \tfrac{1}{2}
\end{aligned}
$$

이므로 $\sigma(X) = \sqrt{\dfrac{1}{2}} = \dfrac{\sqrt{2}}{2}$입니다. 또 $Y = 2X + 3$이면 $\mathrm{E}(Y) = 2 \times 1 + 3 = 5$, $\mathrm{V}(Y) = 2^2 \times \dfrac{1}{2} = 2$입니다.

**예 2.** 주사위 한 개를 던져 나오는 눈의 수 $X$는 $1$부터 $6$까지 각각 확률 $\dfrac{1}{6}$입니다.

$$
\begin{aligned}
\mathrm{E}(X) &= \tfrac{1 + 2 + \cdots + 6}{6} = \tfrac{21}{6} = \tfrac{7}{2} \\
\mathrm{E}(X^2) &= \tfrac{1 + 4 + \cdots + 36}{6} = \tfrac{91}{6} \\
\mathrm{V}(X) &= \tfrac{91}{6} - \tfrac{49}{4} = \tfrac{35}{12}
\end{aligned}
$$

## 자주 하는 실수

- **$\mathrm{E}(X^2)$를 $\{\mathrm{E}(X)\}^2$으로 착각하기**: 예 1에서 $\mathrm{E}(X^2) = \dfrac{3}{2}$이지만 $\{\mathrm{E}(X)\}^2 = 1$입니다. 이 둘의 차이가 바로 분산입니다.
- **$\mathrm{V}(aX + b)$에 $b$를 남기거나 $a$를 제곱하지 않기**: $\mathrm{V}(2X + 3) = 4\,\mathrm{V}(X)$입니다.
- **$\sigma(-2X)$를 $-2\sigma(X)$로 쓰기**: 표준편차는 음수가 될 수 없으므로 $|-2|\,\sigma(X) = 2\sigma(X)$입니다.
- 확률분포표를 만들면 확률의 합이 1인지 꼭 확인합니다.

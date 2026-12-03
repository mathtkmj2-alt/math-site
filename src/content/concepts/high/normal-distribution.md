---
title: 정규분포와 표준정규분포, 이항분포와의 관계
level: high
grade: 확률과 통계
category: 통계
summary: 정규분포 N(m, σ²)는 평균 m을 중심으로 좌우 대칭인 종 모양 분포입니다. Z=(X−m)/σ로 바꾸면 표준정규분포 N(0, 1)이 되어 하나의 표로 확률을 구할 수 있고, n이 큰 이항분포는 정규분포 N(np, npq)에 가깝습니다.
formula: '\begin{aligned}&Z = \dfrac{X - m}{\sigma} \\ &\mathrm{P}(a \le X \le b) \\ &= \mathrm{P}\left(\dfrac{a - m}{\sigma} \le Z \le \dfrac{b - m}{\sigma}\right)\end{aligned}'
formulas:
  - name: 표준화
    tex: 'Z = \dfrac{X - m}{\sigma}'
  - name: 표준화를 이용한 확률 계산
    tex: '\begin{aligned}&\mathrm{P}(a \le X \le b) \\ &= \mathrm{P}\left(\dfrac{a - m}{\sigma} \le Z \le \dfrac{b - m}{\sigma}\right)\end{aligned}'
points:
  - '$X$가 정규분포 $\mathrm{N}(m, \sigma^2)$을 따르면 $Z$는 **표준정규분포** $\mathrm{N}(0, 1)$을 따름 (**표준화**)'
  - '정규분포곡선은 $x = m$에 대하여 대칭, 전체 넓이 $1$. $\sigma$가 클수록 낮고 넓게 퍼짐'
  - '$\mathrm{P}(Z \ge 0) = 0.5$, $\mathrm{P}(-z \le Z \le 0) = \mathrm{P}(0 \le Z \le z)$'
  - '$\mathrm{P}(m - \sigma \le X \le m + \sigma) = 0.6826$, $2\sigma$이면 $0.9544$, $3\sigma$이면 $0.9974$'
  - '$X$가 $\mathrm{B}(n, p)$를 따르고 $n$이 충분히 크면 근사적으로 $\mathrm{N}(np, npq)$ ($q = 1 - p$)'
order: 5024
prerequisites: [high/continuous-random-variable, high/binomial-distribution]
---

## 정규분포

자연과 사회에서 얻는 많은 자료(키, 측정 오차, 시험 점수 등)는 평균 근처에 가장 많이 모이고 평균에서 멀어질수록 드물어지는 종 모양의 분포를 보입니다. 연속확률변수 $X$의 확률밀도함수의 그래프가 이런 종 모양의 곡선(정규분포곡선)일 때, $X$는 평균이 $m$, 표준편차가 $\sigma$인 **정규분포**를 따른다고 하고 $\mathrm{N}(m, \sigma^2)$으로 나타냅니다.

**정규분포곡선의 성질**

1. 직선 $x = m$에 대하여 대칭이고, $x = m$에서 가장 높습니다.
2. 곡선과 $x$축 사이의 넓이는 $1$입니다. 곡선은 $x$축에 한없이 가까워지지만 닿지 않습니다.
3. $\sigma$가 일정할 때 $m$이 바뀌면 곡선은 모양은 그대로 좌우로 평행이동합니다.
4. $m$이 일정할 때 $\sigma$가 클수록 곡선은 낮아지고 옆으로 넓게 퍼지며, $\sigma$가 작을수록 높아지고 좁아집니다.

> 참고: 정규분포의 확률밀도함수는 $f(x) = \frac{1}{\sqrt{2\pi}\,\sigma} e^{-\frac{(x-m)^2}{2\sigma^2}}$입니다. 이 식을 직접 계산하지는 않고, 아래의 표준정규분포표를 이용합니다.

## 표준정규분포

평균이 $0$, 표준편차가 $1$인 정규분포 $\mathrm{N}(0, 1)$을 **표준정규분포**라 하고, 이를 따르는 확률변수를 보통 $Z$로 씁니다. $\mathrm{P}(0 \le Z \le z)$의 값을 정리한 것이 표준정규분포표입니다. 자주 쓰는 값은 다음과 같습니다.

| $z$ | 0.5 | 1 | 1.5 | 1.96 | 2 | 2.58 | 3 |
|---|---|---|---|---|---|---|---|
| $\mathrm{P}(0 \le Z \le z)$ | 0.1915 | 0.3413 | 0.4332 | 0.4750 | 0.4772 | 0.4951 | 0.4987 |

곡선이 $z = 0$에 대하여 대칭이므로 $\mathrm{P}(Z \ge 0) = 0.5$, $\mathrm{P}(-z \le Z \le 0) = \mathrm{P}(0 \le Z \le z)$입니다.

## 표준화: Z = (X − m)/σ

$X$가 $\mathrm{N}(m, \sigma^2)$을 따를 때 $Z = \dfrac{X - m}{\sigma}$로 놓으면 $Z$는 $\mathrm{N}(0, 1)$을 따릅니다. 이렇게 바꾸는 것을 **표준화**라 합니다.

**1단계. 중심을 0으로 옮깁니다.** $X - m$은 모든 값에서 $m$을 뺀 것이므로 곡선이 왼쪽으로 $m$만큼 평행이동해 중심이 $0$이 됩니다. 평균은 $m - m = 0$이고, 퍼진 정도(표준편차 $\sigma$)는 그대로입니다.

**2단계. 폭을 1로 맞춥니다.** $\dfrac{X - m}{\sigma}$은 거리를 '$\sigma$ 단위'로 잰 것입니다. 평균과 표준편차의 성질 $\mathrm{E}(aX + b) = a\mathrm{E}(X) + b$, $\sigma(aX + b) = |a|\sigma(X)$를 $a = \dfrac{1}{\sigma}$, $b = -\dfrac{m}{\sigma}$로 쓰면

$$
\mathrm{E}(Z) = \frac{m - m}{\sigma} = 0, \quad \sigma(Z) = \frac{\sigma}{\sigma} = 1
$$

**3단계. 확률은 그대로 옮겨집니다.** $a \le X \le b$와 $\dfrac{a - m}{\sigma} \le Z \le \dfrac{b - m}{\sigma}$는 같은 사건이므로

$$
\begin{aligned}
&\mathrm{P}(a \le X \le b) \\
&= \mathrm{P}\left(\frac{a - m}{\sigma} \le Z \le \frac{b - m}{\sigma}\right)
\end{aligned}
$$

> 참고: 정규분포를 따르는 $X$를 이렇게 일차식으로 바꾼 $Z$도 정규분포를 따른다는 사실은 받아들이고 사용합니다.

이 결과로 다음을 알 수 있습니다. 정규분포에서는 $m$, $\sigma$가 무엇이든

- $\mathrm{P}(m - \sigma \le X \le m + \sigma) = 2 \times 0.3413 = 0.6826$
- $\mathrm{P}(m - 2\sigma \le X \le m + 2\sigma) = 2 \times 0.4772 = 0.9544$
- $\mathrm{P}(m - 3\sigma \le X \le m + 3\sigma) = 2 \times 0.4987 = 0.9974$

## 이항분포와 정규분포의 관계

$X$가 이항분포 $\mathrm{B}(n, p)$를 따를 때 $n$이 충분히 크면, $X$는 근사적으로 정규분포 $\mathrm{N}(np, npq)$를 따릅니다. ($q = 1 - p$) 공학 도구로 $p$를 고정하고 $n$을 키우며 이항분포의 그래프를 그려 보면, 막대들의 윗부분이 점점 평균 $np$를 중심으로 한 종 모양 곡선에 가까워지는 것을 볼 수 있습니다.

## 예시

**예 1.** 어느 학교 학생들의 키 $X$(cm)가 $\mathrm{N}(170, 6^2)$을 따를 때 $\mathrm{P}(164 \le X \le 182)$를 구합니다.

$$
\frac{164 - 170}{6} = -1, \quad \frac{182 - 170}{6} = 2
$$

$$
\begin{aligned}
\mathrm{P}(-1 \le Z \le 2) &= 0.3413 + 0.4772 \\
&= 0.8185
\end{aligned}
$$

**예 2. (이항분포의 근사)** 주사위를 720번 던질 때 1의 눈이 나오는 횟수 $X$가 140 이상일 확률을 구합니다. $X$는 $\mathrm{B}\left(720, \dfrac{1}{6}\right)$을 따르므로

$$
\begin{aligned}
\mathrm{E}(X) &= 720 \times \tfrac{1}{6} = 120 \\
\mathrm{V}(X) &= 720 \times \tfrac{1}{6} \times \tfrac{5}{6} = 100
\end{aligned}
$$

$n = 720$이 충분히 크므로 $X$는 근사적으로 $\mathrm{N}(120, 10^2)$을 따릅니다.

$$
\begin{aligned}
\mathrm{P}(X \ge 140) &\approx \mathrm{P}(Z \ge 2) \\
&= 0.5 - 0.4772 = 0.0228
\end{aligned}
$$

## 자주 하는 실수

- **분산과 표준편차를 혼동하기**: $\mathrm{N}(170, 36)$에서 표준화할 때 나누는 수는 $36$이 아니라 $\sigma = 6$입니다.
- **$0.5$를 빼거나 더하는 것을 잊기**: 표는 $\mathrm{P}(0 \le Z \le z)$만 알려 줍니다. $\mathrm{P}(Z \ge 2)$는 $0.5 - 0.4772$로 구합니다.
- **음수 구간을 표에서 찾으려 하기**: $\mathrm{P}(-1 \le Z \le 0)$은 대칭성에 의해 $\mathrm{P}(0 \le Z \le 1)$과 같습니다.

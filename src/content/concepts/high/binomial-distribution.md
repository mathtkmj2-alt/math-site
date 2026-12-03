---
title: 이항분포의 평균과 분산
level: high
grade: 확률과 통계
category: 통계
summary: 확률이 p인 독립시행을 n번 할 때 사건이 일어나는 횟수 X는 이항분포 B(n, p)를 따르고, 평균은 np, 분산은 npq(q=1−p)입니다.
formula: '\begin{aligned}&\mathrm{P}(X = r) = {}_n\mathrm{C}_r\, p^r q^{n-r} \\ &\mathrm{E}(X) = np,\quad \mathrm{V}(X) = npq \\ &\sigma(X) = \sqrt{npq}\ \ (q = 1 - p)\end{aligned}'
formulas:
  - name: 이항분포의 확률
    tex: '\mathrm{P}(X = r) = {}_n\mathrm{C}_r\, p^r q^{n-r}'
    note: '$q = 1 - p$, $r = 0, 1, \cdots, n$'
  - name: 이항분포의 평균
    tex: '\mathrm{E}(X) = np'
  - name: 이항분포의 분산
    tex: '\mathrm{V}(X) = npq'
  - name: 이항분포의 표준편차
    tex: '\sigma(X) = \sqrt{npq}'
points:
  - '**이항분포** $\mathrm{B}(n, p)$: 한 번의 시행에서 사건 $A$가 일어날 확률이 $p$일 때, $n$번의 독립시행에서 $A$가 일어나는 횟수 $X$의 분포'
  - '**큰 수의 법칙**: $n$이 커지면 상대도수 $\frac{X}{n}$이 $p$에 가까워짐 ($\mathrm{E}(\frac{X}{n}) = p$, $\mathrm{V}(\frac{X}{n}) = \frac{pq}{n}$)'
order: 5020
prerequisites: [high/independent-trials, high/discrete-random-variable, high/binomial-theorem]
---

## 이항분포

한 번의 시행에서 사건 $A$가 일어날 확률이 $p$일 때, 이 시행을 $n$번 반복하는 독립시행에서 $A$가 일어나는 횟수를 $X$라 하면

$$
\mathrm{P}(X = r) = {}_n\mathrm{C}_r\, p^r q^{n-r}
$$

입니다. ($r = 0, 1, \cdots, n$, $q = 1 - p$) 이 확률분포를 **이항분포**라 하고 $\mathrm{B}(n, p)$로 나타냅니다. "확률변수 $X$는 이항분포 $\mathrm{B}(n, p)$를 따른다"고 말합니다.

각 확률이 $(q + p)^n$을 이항정리로 전개한 항이라서 '이항'분포라는 이름이 붙었습니다. 따라서 확률을 모두 더하면 $(q + p)^n = 1$입니다.

## 평균, 분산, 표준편차

$X$가 이항분포 $\mathrm{B}(n, p)$를 따르면

$$
\begin{aligned}
\mathrm{E}(X) &= np \\
\mathrm{V}(X) &= npq \\
\sigma(X) &= \sqrt{npq}
\end{aligned}
$$

## 왜 그럴까? (직관적인 설명)

> 참고: 교육과정에서는 이 공식을 증명하는 문제를 다루지 않습니다. 아래는 공식이 왜 자연스러운지 이해를 돕기 위한 설명입니다.

**1단계. 한 번만 할 때($n = 1$)를 봅니다.** $X$는 $A$가 일어나면 1, 아니면 0입니다.

$$
\begin{aligned}
\mathrm{E}(X) &= 1 \cdot p + 0 \cdot q = p \\
\mathrm{E}(X^2) &= 1^2 \cdot p + 0^2 \cdot q = p \\
\mathrm{V}(X) &= p - p^2 = p(1 - p) = pq
\end{aligned}
$$

**2단계. $n = 2$일 때 직접 계산해 봅니다.** $\mathrm{P}(X = 0) = q^2$, $\mathrm{P}(X = 1) = 2pq$, $\mathrm{P}(X = 2) = p^2$이므로

$$
\begin{aligned}
\mathrm{E}(X) &= 2pq + 2p^2 = 2p(q + p) = 2p \\
\mathrm{E}(X^2) &= 2pq + 4p^2 \\
\mathrm{V}(X) &= 2pq + 4p^2 - (2p)^2 = 2pq
\end{aligned}
$$

평균과 분산이 모두 $n = 1$일 때의 2배가 되었습니다.

**3단계. 평균의 뜻으로 이해합니다.** 한 번 할 때마다 평균적으로 $p$번 일어나므로, $n$번 하면 평균적으로 $np$번 일어나리라 예상할 수 있습니다. 예를 들어 주사위를 600번 던지면 1의 눈은 평균적으로 $600 \times \dfrac{1}{6} = 100$번 나옵니다.

**4단계. 분산도 쌓입니다.** 각 시행은 서로 독립이므로 한 시행의 들쭉날쭉함이 다른 시행의 것을 상쇄하거나 키우지 않고, 시행마다 $pq$씩의 분산이 그대로 쌓여 $npq$가 됩니다.

> 참고: 서로 독립인 확률변수의 합의 분산은 각 분산의 합이라는 성질을 쓰면 4단계를 정확히 보일 수 있지만, 이는 교육과정 밖의 내용입니다.

## 큰 수의 법칙

$X$가 $\mathrm{B}(n, p)$를 따를 때, 상대도수 $\dfrac{X}{n}$의 평균과 분산은

$$
\mathrm{E}\left(\frac{X}{n}\right) = p, \quad \mathrm{V}\left(\frac{X}{n}\right) = \frac{pq}{n}
$$

입니다. $n$이 커질수록 분산 $\dfrac{pq}{n}$이 $0$에 가까워지므로, 상대도수 $\dfrac{X}{n}$이 $p$에서 멀리 떨어질 확률은 점점 $0$에 가까워집니다. 이것을 **큰 수의 법칙**이라 하며, 시행을 많이 반복하면 통계적 확률이 수학적 확률에 가까워진다는 사실의 근거가 됩니다.

## 예시

**예 1.** 주사위를 180번 던질 때 1의 눈이 나오는 횟수 $X$는 $\mathrm{B}\left(180, \dfrac{1}{6}\right)$을 따르므로

$$
\begin{aligned}
\mathrm{E}(X) &= 180 \times \tfrac{1}{6} = 30 \\
\mathrm{V}(X) &= 180 \times \tfrac{1}{6} \times \tfrac{5}{6} = 25
\end{aligned}
$$

이고 $\sigma(X) = 5$입니다.

**예 2.** 이항분포를 따르는 $X$에 대하여 $\mathrm{E}(X) = 12$, $\mathrm{V}(X) = 3$일 때 $n$, $p$를 구합니다.

$$
\frac{\mathrm{V}(X)}{\mathrm{E}(X)} = \frac{npq}{np} = q = \frac{3}{12} = \frac{1}{4}
$$

이므로 $p = \dfrac{3}{4}$이고, $np = 12$에서 $n = 16$입니다.

## 자주 하는 실수

- **분산에 $q$를 빠뜨리기**: $\mathrm{V}(X) = np$가 아니라 $npq$입니다.
- **분산과 표준편차를 혼동하기**: 예 1에서 표준편차는 $25$가 아니라 $\sqrt{25} = 5$입니다.
- **독립시행이 아닌 상황에 쓰기**: 꺼낸 공을 넣지 않고 뽑는 것처럼 매번 확률이 달라지면 이항분포가 아닙니다.

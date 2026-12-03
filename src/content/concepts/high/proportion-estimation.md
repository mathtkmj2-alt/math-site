---
title: 모비율의 추정
level: high
grade: 확률과 통계
category: 통계
summary: 표본의 크기 n이 충분히 클 때, 표본비율 p̂으로 모비율 p를 추정합니다. 신뢰도 95%의 신뢰구간은 p̂±1.96√(p̂q̂/n), 신뢰도 99%는 1.96 대신 2.58을 씁니다.
formula: '\begin{aligned}&\hat{p} - 1.96\sqrt{\dfrac{\hat{p}\hat{q}}{n}} \le p \le \hat{p} + 1.96\sqrt{\dfrac{\hat{p}\hat{q}}{n}} \\ &\hat{p} - 2.58\sqrt{\dfrac{\hat{p}\hat{q}}{n}} \le p \le \hat{p} + 2.58\sqrt{\dfrac{\hat{p}\hat{q}}{n}}\end{aligned}'
formulas:
  - name: 모비율의 신뢰구간 (신뢰도 95%)
    tex: '\hat{p} - 1.96\sqrt{\dfrac{\hat{p}\hat{q}}{n}} \le p \le \hat{p} + 1.96\sqrt{\dfrac{\hat{p}\hat{q}}{n}}'
  - name: 모비율의 신뢰구간 (신뢰도 99%)
    tex: '\hat{p} - 2.58\sqrt{\dfrac{\hat{p}\hat{q}}{n}} \le p \le \hat{p} + 2.58\sqrt{\dfrac{\hat{p}\hat{q}}{n}}'
points:
  - '$p$는 모비율, $\hat{p}$은 표본비율, $\hat{q} = 1 - \hat{p}$. 표본의 크기 $n$이 충분히 클 때'
order: 5030
prerequisites: [high/sampling-distribution, high/confidence-interval]
---

## 개념

선거 지지율, 불량품 비율처럼 모집단에서 어떤 특성을 가진 것의 비율(모비율) $p$를 표본으로 추정합니다.

표본의 크기 $n$이 충분히 클 때, 표본비율이 $\hat{p}$이고 $\hat{q} = 1 - \hat{p}$이면 모비율 $p$에 대한

**신뢰도 95%의 신뢰구간**

$$
\begin{aligned}
\hat{p} - 1.96\sqrt{\frac{\hat{p}\hat{q}}{n}} &\le p \\
&\le \hat{p} + 1.96\sqrt{\frac{\hat{p}\hat{q}}{n}}
\end{aligned}
$$

**신뢰도 99%의 신뢰구간**

$$
\begin{aligned}
\hat{p} - 2.58\sqrt{\frac{\hat{p}\hat{q}}{n}} &\le p \\
&\le \hat{p} + 2.58\sqrt{\frac{\hat{p}\hat{q}}{n}}
\end{aligned}
$$

## 유도 과정 (신뢰도 95%)

**1단계. 표본비율의 분포를 씁니다.** $n$이 충분히 크면 표본비율 $\hat{p}$는 근사적으로 정규분포 $\mathrm{N}\left(p, \dfrac{pq}{n}\right)$을 따릅니다. ($q = 1 - p$) 표준화하면

$$
Z = \frac{\hat{p} - p}{\sqrt{pq/n}}
$$

은 근사적으로 $\mathrm{N}(0, 1)$을 따릅니다.

**2단계. 가운데 95%를 잡습니다.** 모평균의 추정과 같이 $\mathrm{P}(-1.96 \le Z \le 1.96) = 0.95$이므로

$$
-1.96 \le \frac{\hat{p} - p}{\sqrt{pq/n}} \le 1.96
$$

일 확률이 약 $0.95$입니다.

**3단계. $p$에 대하여 정리합니다.** 각 변에 $\sqrt{\dfrac{pq}{n}}$을 곱하고 모평균의 추정에서와 같이 정리하면

$$
\hat{p} - 1.96\sqrt{\frac{pq}{n}} \le p \le \hat{p} + 1.96\sqrt{\frac{pq}{n}}
$$

**4단계. 모르는 $p$를 $\hat{p}$로 바꿉니다.** 구간의 양 끝에 우리가 모르는 $p$, $q$가 들어 있어 이대로는 계산할 수 없습니다. 그런데 $n$이 충분히 크면 표본비율 $\hat{p}$는 모비율 $p$에 매우 가까우므로(큰 수의 법칙), 근호 안의 $p$, $q$를 $\hat{p}$, $\hat{q}$로 바꾸어 씁니다. 그러면 위의 신뢰구간을 얻습니다.

이것이 모비율의 추정에서 **표본의 크기가 클 것**을 조건으로 두는 이유입니다. (1단계의 정규분포 근사와 4단계의 대체 모두 $n$이 커야 정확해집니다.)

## 예시

**예 1.** 어느 지역 주민 $400$명을 임의추출하여 조사했더니 $80$명이 어떤 정책에 찬성했습니다. 표본비율은 $\hat{p} = \dfrac{80}{400} = 0.2$, $\hat{q} = 0.8$이므로

$$
\sqrt{\frac{\hat{p}\hat{q}}{n}} = \sqrt{\frac{0.2 \times 0.8}{400}} = \sqrt{0.0004} = 0.02
$$

- 신뢰도 95%: $1.96 \times 0.02 = 0.0392$이므로 $0.1608 \le p \le 0.2392$
- 신뢰도 99%: $2.58 \times 0.02 = 0.0516$이므로 $0.1484 \le p \le 0.2516$

**예 2. (표본을 늘리면)** 같은 조사를 $1600$명에게 하여 표본비율이 똑같이 $0.2$였다면

$$
\sqrt{\frac{0.2 \times 0.8}{1600}} = \sqrt{0.0001} = 0.01
$$

이므로 신뢰도 95%의 신뢰구간은 $0.1804 \le p \le 0.2196$입니다. 표본의 크기를 4배로 했더니 구간의 길이가 $0.0784$에서 $0.0392$로 절반이 되었습니다.

## 자주 하는 실수

- **근호를 빠뜨리기**: $\dfrac{\hat{p}\hat{q}}{n}$은 표본비율의 분산이고, 신뢰구간에는 그 제곱근인 표준편차를 씁니다.
- **$\hat{p}$를 백분율로 넣기**: 찬성률 20%는 $\hat{p} = 20$이 아니라 $0.2$로 넣습니다.
- **표본이 작은데 쓰기**: 이 방법은 표본의 크기가 충분히 클 때의 근사입니다.

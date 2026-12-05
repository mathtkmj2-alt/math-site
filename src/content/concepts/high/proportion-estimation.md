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

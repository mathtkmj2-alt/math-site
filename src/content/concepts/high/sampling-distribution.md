---
title: 모집단과 표본, 표본평균과 표본비율의 분포
level: high
grade: 확률과 통계
category: 통계
summary: 모집단에서 임의추출한 크기 n인 표본의 평균은 뽑을 때마다 달라지는 확률변수이고, 그 평균은 모평균 m, 분산은 σ²/n입니다. 모집단이 정규분포이면 표본평균은 N(m, σ²/n)을 따르고, 표본비율은 n이 클 때 근사적으로 N(p, pq/n)을 따릅니다.
formula: '\begin{aligned}&\mathrm{E}(\overline{X}) = m,\quad \mathrm{V}(\overline{X}) = \dfrac{\sigma^2}{n} \\ &\sigma(\overline{X}) = \dfrac{\sigma}{\sqrt{n}} \\ &\overline{X} \sim \mathrm{N}\left(m, \dfrac{\sigma^2}{n}\right) \\ &\mathrm{E}(\hat{p}) = p,\quad \mathrm{V}(\hat{p}) = \dfrac{pq}{n}\end{aligned}'
formulas:
  - name: 표본평균의 평균과 분산
    tex: '\mathrm{E}(\overline{X}) = m,\quad \mathrm{V}(\overline{X}) = \dfrac{\sigma^2}{n}'
  - name: 표본평균의 표준편차
    tex: '\sigma(\overline{X}) = \dfrac{\sigma}{\sqrt{n}}'
  - name: 표본평균의 분포
    tex: '\overline{X} \sim \mathrm{N}\left(m, \dfrac{\sigma^2}{n}\right)'
  - name: 표본비율의 평균과 분산
    tex: '\mathrm{E}(\hat{p}) = p,\quad \mathrm{V}(\hat{p}) = \dfrac{pq}{n}'
points:
  - '모평균 $m$, 모분산 $\sigma^2$인 모집단에서 크기 $n$인 표본을 임의추출할 때'
  - '**표본평균** $\overline{X} = \frac{1}{n}(X_1 + \cdots + X_n)$, **표본분산** $S^2 = \frac{1}{n-1}\sum(X_i - \overline{X})^2$'
  - '모집단이 정규분포이면 $\overline{X}$는 $\mathrm{N}\left(m, \frac{\sigma^2}{n}\right)$을 따르고, 아니어도 $n$이 크면 근사적으로 따름'
  - '표본비율 $\hat{p} = \frac{X}{n}$ ($p$: 모비율, $q = 1 - p$). $n$이 크면 근사적으로 $\mathrm{N}\left(p, \frac{pq}{n}\right)$'
order: 5026
prerequisites: [high/normal-distribution, high/binomial-distribution]
---

## 모집단과 표본

- **모집단**: 조사하려는 대상 전체
- **표본**: 조사를 위해 모집단에서 뽑은 일부. 뽑은 자료의 개수 $n$을 **표본의 크기**라 합니다.
- **전수조사**: 모집단 전체를 조사하는 것. **표본조사**: 표본만 조사해 모집단의 성질을 추측하는 것

전구의 수명처럼 조사하면 대상이 망가지거나, 전국 고등학생처럼 대상이 너무 많으면 표본조사를 합니다. 표본이 모집단을 잘 대표하려면 모집단의 각 대상이 뽑힐 가능성이 같도록 뽑아야 하는데, 이렇게 뽑는 방법을 **임의추출**이라 합니다. 예를 들어 번호를 붙인 뒤 제비뽑기나 컴퓨터의 난수로 번호를 뽑습니다.

> 참고: 한 번 뽑은 것을 되돌려 놓고 다시 뽑는 것을 복원추출이라 합니다. 모집단이 충분히 크면 되돌려 놓지 않아도 거의 차이가 없으므로, 여기서는 복원추출로 생각합니다.

## 모평균과 표본평균

모집단의 평균, 분산, 표준편차를 **모평균** $m$, **모분산** $\sigma^2$, **모표준편차** $\sigma$라 합니다.

모집단에서 크기 $n$인 표본 $X_1, X_2, \cdots, X_n$을 임의추출할 때

$$
\begin{aligned}
\overline{X} &= \frac{1}{n}(X_1 + X_2 + \cdots + X_n) \\
S^2 &= \frac{1}{n - 1}\textstyle\sum_{i=1}^{n}(X_i - \overline{X})^2
\end{aligned}
$$

을 각각 **표본평균**, **표본분산**이라 하고, $S = \sqrt{S^2}$을 **표본표준편차**라 합니다.

> 참고: 표본분산을 $n$이 아니라 $n - 1$로 나누는 것은, 그렇게 해야 표본분산의 평균이 모분산 $\sigma^2$과 같아지기 때문입니다.

표본평균 $\overline{X}$는 어떤 표본이 뽑히느냐에 따라 값이 달라지므로 **확률변수**입니다.

## 표본평균의 분포

모평균이 $m$, 모분산이 $\sigma^2$인 모집단에서 크기 $n$인 표본을 임의추출하면

$$
\mathrm{E}(\overline{X}) = m, \quad \mathrm{V}(\overline{X}) = \frac{\sigma^2}{n}, \quad \sigma(\overline{X}) = \frac{\sigma}{\sqrt{n}}
$$

1. 모집단이 정규분포 $\mathrm{N}(m, \sigma^2)$을 따르면 $\overline{X}$는 정규분포 $\mathrm{N}\left(m, \dfrac{\sigma^2}{n}\right)$을 따릅니다.
2. 모집단이 정규분포가 아니어도 $n$이 충분히 크면 $\overline{X}$는 근사적으로 $\mathrm{N}\left(m, \dfrac{\sigma^2}{n}\right)$을 따릅니다.

## 왜 그럴까? (작은 예로 확인하기)

> 참고: 일반적인 증명은 교육과정 밖입니다. 여기서는 작은 모집단에서 직접 계산해 확인합니다.

**1단계. 모집단을 정합니다.** 숫자 $2, 4, 6$이 하나씩 적힌 카드 3장이 든 주머니에서 한 장을 뽑을 때 나오는 수를 모집단으로 봅니다.

$$
m = \frac{2 + 4 + 6}{3} = 4, \quad \sigma^2 = \frac{4 + 0 + 4}{3} = \frac{8}{3}
$$

**2단계. 크기 2인 표본을 모두 나열합니다.** 복원추출로 2장을 뽑는 방법은 $3^2 = 9$가지이고 가능성이 모두 같습니다. 각 표본의 평균은

| 표본 | (2,2) | (2,4) | (2,6) | (4,2) | (4,4) | (4,6) | (6,2) | (6,4) | (6,6) |
|---|---|---|---|---|---|---|---|---|---|
| $\overline{X}$ | 2 | 3 | 4 | 3 | 4 | 5 | 4 | 5 | 6 |

**3단계. $\overline{X}$의 확률분포를 만듭니다.**

| $\overline{X}$ | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|
| 확률 | $\frac{1}{9}$ | $\frac{2}{9}$ | $\frac{3}{9}$ | $\frac{2}{9}$ | $\frac{1}{9}$ |

**4단계. 평균과 분산을 계산합니다.**

$$
\begin{aligned}
\mathrm{E}(\overline{X}) &= \tfrac{2 + 6 + 12 + 10 + 6}{9} = 4 \\
\mathrm{E}(\overline{X}^2) &= \tfrac{4 + 18 + 48 + 50 + 36}{9} = \tfrac{52}{3} \\
\mathrm{V}(\overline{X}) &= \tfrac{52}{3} - 4^2 = \tfrac{4}{3}
\end{aligned}
$$

**5단계. 비교합니다.** $\mathrm{E}(\overline{X}) = 4 = m$이고, $\mathrm{V}(\overline{X}) = \dfrac{4}{3} = \dfrac{8/3}{2} = \dfrac{\sigma^2}{n}$입니다.

**6단계. 뜻을 해석합니다.** 표본평균은 큰 값과 작은 값이 섞여 서로 상쇄되므로 모집단의 값보다 평균 근처에 더 모입니다. 그래서 중심은 $m$ 그대로이고, 흩어진 정도는 줄어듭니다. 표본이 클수록 더 많이 상쇄되어 분산이 $\dfrac{1}{n}$배로 작아집니다. (3단계의 분포도 가운데가 높은 산 모양으로, 이미 정규분포를 닮아 가고 있습니다.)

## 표본비율의 분포

모집단에서 어떤 특성을 가진 것의 비율을 **모비율** $p$라 합니다. 크기 $n$인 표본에서 그 특성을 가진 것의 개수를 $X$라 할 때, $\hat{p} = \dfrac{X}{n}$을 **표본비율**이라 합니다. ($\hat{p}$는 '피 햇'이라 읽습니다.)

**1단계.** 임의추출이므로 $X$는 이항분포 $\mathrm{B}(n, p)$를 따르고 $\mathrm{E}(X) = np$, $\mathrm{V}(X) = npq$입니다. ($q = 1 - p$)

**2단계.** $\hat{p} = \dfrac{1}{n}X$이므로 $\mathrm{E}(aX) = a\mathrm{E}(X)$, $\mathrm{V}(aX) = a^2\mathrm{V}(X)$에 $a = \dfrac{1}{n}$을 넣으면

$$
\mathrm{E}(\hat{p}) = \frac{np}{n} = p, \quad \mathrm{V}(\hat{p}) = \frac{npq}{n^2} = \frac{pq}{n}
$$

**3단계.** $n$이 충분히 크면 $X$가 근사적으로 정규분포를 따르므로, $\hat{p}$도 근사적으로 $\mathrm{N}\left(p, \dfrac{pq}{n}\right)$을 따릅니다.

## 예시

**예 1.** 모집단이 $\mathrm{N}(50, 10^2)$을 따르고 크기 $25$인 표본을 임의추출할 때 $\mathrm{P}(\overline{X} \ge 54)$를 구합니다. $\sigma(\overline{X}) = \dfrac{10}{\sqrt{25}} = 2$이므로 $\overline{X}$는 $\mathrm{N}(50, 2^2)$을 따릅니다.

$$
\begin{aligned}
&\mathrm{P}(\overline{X} \ge 54) \\
&= \mathrm{P}\left(Z \ge \tfrac{54 - 50}{2}\right) = \mathrm{P}(Z \ge 2) \\
&= 0.5 - 0.4772 = 0.0228
\end{aligned}
$$

**예 2.** 모비율이 $p = 0.2$일 때 크기 $400$인 표본의 표본비율 $\hat{p}$에 대하여

$$
\mathrm{V}(\hat{p}) = \frac{0.2 \times 0.8}{400} = 0.0004, \quad \sigma(\hat{p}) = 0.02
$$

$n$이 충분히 크므로 $\hat{p}$는 근사적으로 $\mathrm{N}(0.2, 0.02^2)$을 따르고

$$
\mathrm{P}(\hat{p} \ge 0.24) \approx \mathrm{P}(Z \ge 2) = 0.0228
$$

## 자주 하는 실수

- **$\sigma(\overline{X})$를 $\dfrac{\sigma}{n}$으로 쓰기**: 분산이 $\dfrac{\sigma^2}{n}$이므로 표준편차는 $\dfrac{\sigma}{\sqrt{n}}$입니다.
- **표본평균의 분포와 모집단의 분포를 혼동하기**: 예 1에서 모집단의 표준편차는 $10$이지만 $\overline{X}$의 표준편차는 $2$입니다. 묻는 것이 "학생 한 명"인지 "표본 25명의 평균"인지 확인합니다.

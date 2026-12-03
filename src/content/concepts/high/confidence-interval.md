---
title: 모평균의 추정
level: high
grade: 확률과 통계
category: 통계
summary: 정규분포를 따르는 모집단에서 크기 n인 표본의 평균이 x̄이면, 모평균 m에 대한 신뢰도 95%의 신뢰구간은 x̄±1.96σ/√n, 신뢰도 99%의 신뢰구간은 x̄±2.58σ/√n입니다.
formula: '\begin{aligned}&\bar{x} - 1.96\dfrac{\sigma}{\sqrt{n}} \le m \le \bar{x} + 1.96\dfrac{\sigma}{\sqrt{n}} \\ &\bar{x} - 2.58\dfrac{\sigma}{\sqrt{n}} \le m \le \bar{x} + 2.58\dfrac{\sigma}{\sqrt{n}}\end{aligned}'
formulas:
  - name: 모평균의 신뢰구간 (신뢰도 95%)
    tex: '\bar{x} - 1.96\dfrac{\sigma}{\sqrt{n}} \le m \le \bar{x} + 1.96\dfrac{\sigma}{\sqrt{n}}'
  - name: 모평균의 신뢰구간 (신뢰도 99%)
    tex: '\bar{x} - 2.58\dfrac{\sigma}{\sqrt{n}} \le m \le \bar{x} + 2.58\dfrac{\sigma}{\sqrt{n}}'
points:
  - '$m$: 모평균, $\bar{x}$: 표본평균, $n$: 표본의 크기'
  - '모집단은 정규분포 $\mathrm{N}(m, \sigma^2)$. $\sigma$를 모르면 $n$이 클 때 표본표준편차 $s$를 대신 씀'
  - '신뢰구간의 길이: $2 \times 1.96\frac{\sigma}{\sqrt{n}}$(95%), $2 \times 2.58\frac{\sigma}{\sqrt{n}}$(99%)'
  - '$n$이 클수록 구간이 짧아지고, 신뢰도를 높이면 길어짐'
  - '95%는 같은 방법으로 만든 구간 중 약 95%가 $m$을 포함한다는 뜻'
order: 5028
prerequisites: [high/sampling-distribution, high/normal-distribution]
---

## 개념

표본에서 얻은 자료로 모평균 같은 모집단의 값을 짐작하는 것을 **추정**이라 합니다. 모평균을 한 값으로 맞히기는 어려우므로, "모평균은 이 구간 안에 있다"고 범위로 추정하고 그 판단을 얼마나 믿을 수 있는지를 함께 나타냅니다.

정규분포 $\mathrm{N}(m, \sigma^2)$을 따르는 모집단에서 크기 $n$인 표본을 임의추출하여 구한 표본평균의 값이 $\bar{x}$일 때, 모평균 $m$에 대한

**신뢰도 95%의 신뢰구간**

$$
\bar{x} - 1.96\frac{\sigma}{\sqrt{n}} \le m \le \bar{x} + 1.96\frac{\sigma}{\sqrt{n}}
$$

**신뢰도 99%의 신뢰구간**

$$
\bar{x} - 2.58\frac{\sigma}{\sqrt{n}} \le m \le \bar{x} + 2.58\frac{\sigma}{\sqrt{n}}
$$

모표준편차 $\sigma$를 모를 때 표본의 크기가 충분히 크면 $\sigma$ 대신 표본표준편차 $s$를 써도 됩니다.

## 유도 과정 (신뢰도 95%)

**1단계. 표본평균의 분포를 씁니다.** 모집단이 $\mathrm{N}(m, \sigma^2)$을 따르므로 표본평균 $\overline{X}$는 $\mathrm{N}\left(m, \dfrac{\sigma^2}{n}\right)$을 따릅니다. 표준화하면

$$
Z = \frac{\overline{X} - m}{\sigma / \sqrt{n}}
$$

은 표준정규분포 $\mathrm{N}(0, 1)$을 따릅니다.

**2단계. 가운데 95%를 차지하는 범위를 찾습니다.** 표준정규분포표에서 $\mathrm{P}(0 \le Z \le 1.96) = 0.475$이고, 곡선이 $0$에 대하여 대칭이므로

$$
\mathrm{P}(-1.96 \le Z \le 1.96) = 2 \times 0.475 = 0.95
$$

**3단계. $Z$를 다시 $\overline{X}$와 $m$으로 씁니다.**

$$
-1.96 \le \frac{\overline{X} - m}{\sigma/\sqrt{n}} \le 1.96
$$

**4단계. 각 변에 $\dfrac{\sigma}{\sqrt{n}}$을 곱합니다.** (양수를 곱하므로 부등호 방향은 그대로입니다.)

$$
-1.96\frac{\sigma}{\sqrt{n}} \le \overline{X} - m \le 1.96\frac{\sigma}{\sqrt{n}}
$$

**5단계. $m$에 대하여 정리합니다.** $\overline{X} - m \le 1.96\dfrac{\sigma}{\sqrt{n}}$에서 $m \ge \overline{X} - 1.96\dfrac{\sigma}{\sqrt{n}}$이고, 왼쪽 부등식에서 $m \le \overline{X} + 1.96\dfrac{\sigma}{\sqrt{n}}$입니다. 따라서 다음 사건의 확률이 $0.95$입니다.

$$
\begin{aligned}
&\overline{X} - 1.96\frac{\sigma}{\sqrt{n}} \le m \\
&\qquad \le \overline{X} + 1.96\frac{\sigma}{\sqrt{n}}
\end{aligned}
$$

**6단계. 실제 표본의 값을 넣습니다.** 표본을 뽑아 $\overline{X}$의 값 $\bar{x}$를 얻으면 이를 대입한 구간이 신뢰도 95%의 신뢰구간입니다.

**신뢰도 99%**도 같은 방법입니다. $\mathrm{P}(0 \le Z \le 2.58) = 0.495$이므로 $\mathrm{P}(-2.58 \le Z \le 2.58) = 0.99$이고, $1.96$ 자리에 $2.58$을 넣으면 됩니다. (표의 값은 $0.4951$로, $0.495$에 가장 가까운 값입니다.)

## 신뢰도의 뜻

"신뢰도 95%"는 **같은 방법으로 표본을 여러 번 뽑아 신뢰구간을 각각 만들면, 그중 약 95%의 구간이 모평균 $m$을 포함한다**는 뜻입니다.

모평균 $m$은 정해진 값(모를 뿐 변하지 않는 값)이고, 표본에 따라 달라지는 것은 구간입니다. 그래서 이미 만들어진 구간 하나에 대해 "$m$이 이 구간에 있을 확률이 $0.95$이다"라고 말하는 것은 정확하지 않습니다.

## 신뢰구간의 길이

신뢰구간의 길이는 (위 끝) $-$ (아래 끝)이므로

$$
\text{95\%}: 2 \times 1.96\frac{\sigma}{\sqrt{n}}, \quad \text{99\%}: 2 \times 2.58\frac{\sigma}{\sqrt{n}}
$$

- 표본의 크기 $n$이 클수록 구간이 짧아집니다(더 정밀). $n$을 4배로 하면 $\sqrt{n}$이 2배이므로 길이는 절반이 됩니다.
- 신뢰도를 높이면 구간이 길어집니다. 더 확실하게 말하려면 범위를 넓혀야 하기 때문입니다.

## 예시

**예 1.** 모표준편차가 $10$인 정규분포를 따르는 모집단에서 크기 $100$인 표본을 뽑았더니 표본평균이 $65$였습니다. $\dfrac{\sigma}{\sqrt{n}} = \dfrac{10}{10} = 1$이므로

- 신뢰도 95%: $65 - 1.96 \le m \le 65 + 1.96$, 즉 $63.04 \le m \le 66.96$
- 신뢰도 99%: $65 - 2.58 \le m \le 65 + 2.58$, 즉 $62.42 \le m \le 67.58$

**예 2. (표본의 크기 정하기)** 모표준편차가 $5$인 정규분포에서, 모평균에 대한 신뢰도 95%의 신뢰구간의 길이가 $2$ 이하가 되게 하는 표본의 크기 $n$의 최솟값을 구합니다.

$$
2 \times 1.96 \times \frac{5}{\sqrt{n}} \le 2
$$

이므로 $\sqrt{n} \ge 9.8$, 즉 $n \ge 96.04$입니다. 따라서 $n$의 최솟값은 $97$입니다.

## 자주 하는 실수

- **$\sigma$와 $\dfrac{\sigma}{\sqrt{n}}$을 혼동하기**: 신뢰구간에서 $1.96$에 곱하는 것은 모표준편차 $\sigma$가 아니라 표본평균의 표준편차 $\dfrac{\sigma}{\sqrt{n}}$입니다.
- **1.96과 2.58을 바꿔 쓰기**: 신뢰도가 높을수록 구간이 넓어야 하므로 99%에 더 큰 수 $2.58$을 씁니다.
- **신뢰도를 "모평균이 이 구간에 있을 확률"로 말하기**: 위의 '신뢰도의 뜻'을 다시 확인합니다.

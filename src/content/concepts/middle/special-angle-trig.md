---
title: 특수각의 삼각비
level: middle
grade: 중3
category: 삼각비
summary: 30°, 45°, 60°의 삼각비는 직각이등변삼각형과 정삼각형을 반으로 자른 삼각형에서 정확한 값으로 구할 수 있습니다.
formula: '\begin{array}{c|ccc} & 30^\circ & 45^\circ & 60^\circ \\ \hline \sin & \dfrac{1}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{\sqrt{3}}{2} \\[6pt] \cos & \dfrac{\sqrt{3}}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{1}{2} \\[6pt] \tan & \dfrac{\sqrt{3}}{3} & 1 & \sqrt{3} \end{array}'
formulas:
  - name: 30°, 45°, 60°의 삼각비
    tex: '\begin{array}{c|ccc} & 30^\circ & 45^\circ & 60^\circ \\ \hline \sin & \dfrac{1}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{\sqrt{3}}{2} \\[6pt] \cos & \dfrac{\sqrt{3}}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{1}{2} \\[6pt] \tan & \dfrac{\sqrt{3}}{3} & 1 & \sqrt{3} \end{array}'
points:
  - '$\sin$은 분자의 근호 안이 1, 2, 3으로 커지고 ($\frac{1}{2} = \frac{\sqrt{1}}{2}$), $\cos$은 그 거꾸로'
  - '$\tan$은 $\frac{\sqrt{3}}{3}$, $1$, $\sqrt{3}$으로 커짐'
order: 320
prerequisites: [middle/trig-ratios, middle/pythagorean-theorem, middle/radical-operations, middle/right-triangle-congruence]
---

## 공식

| | $30^\circ$ | $45^\circ$ | $60^\circ$ |
|---|---|---|---|
| $\sin$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ |
| $\cos$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ |
| $\tan$ | $\dfrac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ |

## 유도 과정 1: 45° (직각이등변삼각형)

**1단계.** $\angle C = 90^\circ$, $\overline{\text{AC}} = \overline{\text{BC}} = 1$인 직각이등변삼각형 ABC를 그립니다. 이등변삼각형의 두 밑각은 같고, 두 밑각의 합은 $180^\circ - 90^\circ = 90^\circ$이므로 $\angle A = \angle B = 45^\circ$입니다.

**2단계.** 피타고라스 정리로 빗변을 구합니다.

$$
\overline{\text{AB}} = \sqrt{1^2 + 1^2} = \sqrt{2}
$$

**3단계.** $\angle A = 45^\circ$를 기준으로 높이 $\overline{\text{BC}} = 1$, 밑변 $\overline{\text{AC}} = 1$, 빗변 $\sqrt{2}$이므로

$$
\sin 45^\circ = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}
$$

$$
\cos 45^\circ = \frac{\sqrt{2}}{2}, \quad \tan 45^\circ = \frac{1}{1} = 1
$$

## 유도 과정 2: 30°와 60° (정삼각형의 절반)

**1단계.** 한 변의 길이가 2인 정삼각형 ABD를 그립니다. 세 각은 모두 $60^\circ$입니다.

**2단계.** 꼭짓점 A에서 변 BD에 수선을 내리고, 그 발을 C라고 합니다. 두 직각삼각형 ABC와 ADC는

- $\overline{\text{AB}} = \overline{\text{AD}} = 2$ (빗변),
- $\overline{\text{AC}}$는 공통

이므로 **RHS 합동**입니다. 따라서 $\overline{\text{BC}} = \overline{\text{DC}} = 1$이고, $\angle\text{BAC} = \angle\text{DAC} = 30^\circ$입니다.

**3단계.** 직각삼각형 ABC에서 $\angle B = 60^\circ$, $\angle\text{BAC} = 30^\circ$, $\angle C = 90^\circ$이고, 피타고라스 정리로

$$
\overline{\text{AC}} = \sqrt{2^2 - 1^2} = \sqrt{3}
$$

입니다. 세 변의 비는 $\overline{\text{BC}} : \overline{\text{AC}} : \overline{\text{AB}} = 1 : \sqrt{3} : 2$입니다.

**4단계. $60^\circ$의 삼각비.** $\angle B = 60^\circ$를 기준으로 높이 $\overline{\text{AC}} = \sqrt{3}$, 밑변 $\overline{\text{BC}} = 1$이므로

$$
\sin 60^\circ = \frac{\sqrt{3}}{2}, \quad \cos 60^\circ = \frac{1}{2}
$$

$$
\tan 60^\circ = \frac{\sqrt{3}}{1} = \sqrt{3}
$$

**5단계. $30^\circ$의 삼각비.** $\angle\text{BAC} = 30^\circ$를 기준으로 하면 마주 보는 변이 $\overline{\text{BC}} = 1$, 밑변이 $\overline{\text{AC}} = \sqrt{3}$이므로

$$
\sin 30^\circ = \frac{1}{2}, \quad \cos 30^\circ = \frac{\sqrt{3}}{2}
$$

$$
\tan 30^\circ = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}
$$

## 표를 기억하는 요령

- $\sin$은 $30^\circ \to 45^\circ \to 60^\circ$로 갈수록 $\dfrac{1}{2}, \dfrac{\sqrt{2}}{2}, \dfrac{\sqrt{3}}{2}$로 근호 안이 1, 2, 3으로 커집니다. ($\dfrac{1}{2} = \dfrac{\sqrt{1}}{2}$)
- $\cos$은 $\sin$의 순서를 거꾸로 한 것입니다.
- $\tan$는 $\dfrac{\sqrt{3}}{3}, 1, \sqrt{3}$으로 커집니다.

## 예시

**예 1.** $\sin 30^\circ + \cos 60^\circ - \tan 45^\circ = \dfrac{1}{2} + \dfrac{1}{2} - 1 = 0$

**예 2.** 지면과 $30^\circ$를 이루는 길이 8 m인 경사로의 높이는

$$
8 \times \sin 30^\circ = 8 \times \frac{1}{2} = 4\ (\text{m})
$$

이고, 수평 거리는 $8 \times \cos 30^\circ = 8 \times \dfrac{\sqrt{3}}{2} = 4\sqrt{3}\ (\text{m})$입니다.

## 자주 하는 실수

- $\sin 60^\circ$와 $\cos 60^\circ$를 바꿔 쓰는 실수: $60^\circ$를 기준으로 마주 보는 변이 가장 긴 직각변 $\sqrt{3}$입니다. 큰 각과 마주 보는 변이 더 깁니다.
- $\sin 30^\circ \times 2 = \sin 60^\circ$라고 생각하는 실수: $\dfrac{1}{2} \times 2 = 1 \ne \dfrac{\sqrt{3}}{2}$입니다. 삼각비는 각에 정비례하지 않습니다.

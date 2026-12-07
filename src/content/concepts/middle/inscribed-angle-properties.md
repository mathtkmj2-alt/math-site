---
title: 원주각의 성질
level: middle
grade: 중3
category: 원의 성질
summary: 한 원에서 한 호에 대한 원주각의 크기는 모두 같고, 반원에 대한 원주각의 크기는 90°입니다. 둘 다 원주각이 중심각의 절반이라는 사실에서 나옵니다.
formula: '\begin{aligned}&\angle\text{APB} = \angle\text{AQB} = \angle\text{ARB} \\ &(\text{반원에 대한 원주각}) = 90^\circ\end{aligned}'
formulas:
  - name: 한 호에 대한 원주각
    tex: '\angle\text{APB} = \angle\text{AQB} = \angle\text{ARB}'
    note: '한 원에서 한 호에 대한 원주각의 크기는 모두 같음'
  - name: 반원에 대한 원주각
    tex: '\angle\text{APB} = 90^\circ'
    note: '$\overline{\text{AB}}$가 지름일 때'
figure: |
  size 230 230
  point O 0 0 s dot
  circle O 2
  point A -1.732 -1.000 sw
  point B 1.732 -1.000 se
  point P -1.732 1.000 w
  point Q -0.174 1.992 n
  point R 1.532 1.286 ne
  seg P-A P-B Q-A Q-B R-A R-B
  angle A P B 1
  angle A Q B 1
  angle A R B 1
  caption 같은 호 AB에 대한 원주각은 크기가 모두 같다
points:
  - '한 원에서 한 호에 대한 원주각의 크기는 점의 위치와 관계없이 모두 같음'
  - '반원에 대한 원주각의 크기는 $90^\circ$'
  - '호 AB에 대한 원주각의 크기가 $90^\circ$이면 호 AB는 반원 ($\overline{\text{AB}}$는 지름)'
order: 661
prerequisites: [middle/inscribed-angle]
---

## 왜 같을까?

한 호에 대한 중심각은 하나로 정해져 있습니다. 원주각은 모두 그 중심각의 $\dfrac{1}{2}$이므로 점 P, Q, R이 호 AB 밖의 어디에 있든 크기가 같습니다.

## 반원에 대한 원주각

$\overline{\text{AB}}$가 원 O의 지름이면 $\angle\text{AOB} = 180^\circ$이므로

$$
\angle\text{APB} = \frac{1}{2}\angle\text{AOB} = \frac{1}{2} \times 180^\circ = 90^\circ
$$

**다른 방법.** 반지름 OP를 그으면 $\triangle\text{OAP}$와 $\triangle\text{OBP}$는 모두 이등변삼각형이므로 $\angle\text{OAP} = \angle\text{OPA}$, $\angle\text{OBP} = \angle\text{OPB}$입니다. $\triangle\text{PAB}$의 세 내각의 합에서

$$
\begin{aligned}
2(\angle\text{OPA} + \angle\text{OPB}) &= 180^\circ \\
\angle\text{APB} = \angle\text{OPA} + \angle\text{OPB} &= 90^\circ
\end{aligned}
$$

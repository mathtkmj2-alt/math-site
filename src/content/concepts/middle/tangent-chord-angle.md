---
title: 접선과 현이 이루는 각
level: middle
grade: 중3
category: 원의 성질
summary: 원의 접선과 그 접점을 지나는 현이 이루는 각의 크기는 그 각의 내부에 있는 호에 대한 원주각의 크기와 같습니다.
formula: '\angle\text{BAT} = \angle\text{BCA}'
formulas:
  - name: 접선과 현이 이루는 각
    tex: '\angle\text{BAT} = \angle\text{BCA}'
    note: '직선 AT는 점 A에서의 접선'
  - name: 접선이 되기 위한 조건
    tex: '\angle\text{BAT} = \angle\text{BCA} \Rightarrow \overleftrightarrow{\text{AT}}\text{는 접선}'
figure: |
  size 240 230
  point O 0 0 s dot
  circle O 2
  point A 0 -2 s
  point B 1.813 0.845 e
  point C -1.532 1.286 nw
  point T 2.6 -2 se
  point T2 -2.6 -2 sw "T′"
  seg T2-T A-B A-C B-C
  angle B A T 1
  angle B C A 1
  caption 접선 AT와 현 AB가 이루는 각 = 호 AB에 대한 원주각
points:
  - '원의 접선과 그 접점에서 그은 현이 이루는 각의 크기는 이 각의 내부에 있는 호에 대한 원주각의 크기와 같음'
  - '원 O에서 $\angle\text{BAT} = \angle\text{BCA}$이면 $\overleftrightarrow{\text{AT}}$는 원 O의 접선'
order: 666
prerequisites: [middle/inscribed-angle-properties, middle/tangent-properties]
---

## 왜 그럴까?

$\angle\text{BAT}$의 크기에 따라 세 경우로 나누어 봅니다. 접선은 접점을 지나는 반지름에 수직이라는 사실을 씁니다.

**$\angle\text{BAT} = 90^\circ$일 때.** 접선에 수직인 현 AB는 중심을 지나므로 지름이고, 반원에 대한 원주각 $\angle\text{BCA} = 90^\circ$입니다.

**$\angle\text{BAT} < 90^\circ$일 때.** 지름 AD를 그으면 $\angle\text{DAT} = \angle\text{DCA} = 90^\circ$이고, $\angle\text{DAB} = \angle\text{DCB}$($\overset{\frown}{\text{BD}}$에 대한 원주각)이므로

$$
\begin{aligned}
\angle\text{BAT} &= 90^\circ - \angle\text{DAB} \\
\angle\text{BCA} &= 90^\circ - \angle\text{DCB}
\end{aligned}
$$

따라서 $\angle\text{BAT} = \angle\text{BCA}$입니다.

**$\angle\text{BAT} > 90^\circ$일 때.** 지름 AD를 그으면 $\angle\text{BAD} = \angle\text{BCD}$($\overset{\frown}{\text{BD}}$에 대한 원주각)이므로

$$
\begin{aligned}
\angle\text{BAT} &= \angle\text{BAD} + 90^\circ \\
\angle\text{BCA} &= \angle\text{BCD} + 90^\circ
\end{aligned}
$$

따라서 $\angle\text{BAT} = \angle\text{BCA}$입니다.

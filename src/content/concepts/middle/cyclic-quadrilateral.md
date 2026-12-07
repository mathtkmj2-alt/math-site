---
title: 원에 내접하는 사각형의 성질
level: middle
grade: 중3
category: 원의 성질
summary: 원에 내접하는 사각형에서 한 쌍의 대각의 크기의 합은 180°이고, 한 외각의 크기는 그 외각에 이웃한 내각에 대한 대각의 크기와 같습니다.
formula: '\begin{aligned}&\angle\text{A} + \angle\text{C} = 180^\circ, \quad \angle\text{B} + \angle\text{D} = 180^\circ \\ &\angle\text{DCE} = \angle\text{A}\end{aligned}'
formulas:
  - name: 한 쌍의 대각의 크기의 합
    tex: '\begin{aligned}&\angle\text{A} + \angle\text{C} = 180^\circ \\ &\angle\text{B} + \angle\text{D} = 180^\circ\end{aligned}'
  - name: 한 외각과 그 내대각
    tex: '\angle\text{DCE} = \angle\text{A}'
    note: '점 E는 변 BC의 연장선 위의 점'
figure: |
  size 240 230
  point O 0 0 -
  circle O 2
  point A -1.813 0.845 nw
  point B -1.638 -1.147 sw
  point C 1.532 -1.286 s
  point D 1.286 1.532 ne
  point E 3.276 -1.362 s
  poly A-B-C-D
  seg C-E
  angle D A B 1
  angle D C E 1
  angle B C D 2
  caption 원에 내접하는 사각형 ABCD
points:
  - '원에 내접하는 사각형에서 한 쌍의 대각의 크기의 합은 $180^\circ$'
  - '한 외각의 크기는 그 외각에 이웃한 내각에 대한 대각의 크기와 같음'
order: 664
prerequisites: [middle/inscribed-angle]
---

## 왜 그럴까?

사각형 ABCD가 원 O에 내접할 때, $\overset{\frown}{\text{BCD}}$에 대한 중심각의 크기를 $\angle x$, $\overset{\frown}{\text{BAD}}$에 대한 중심각의 크기를 $\angle y$라 하면 두 호가 원 전체를 이루므로 $\angle x + \angle y = 360^\circ$입니다. 원주각은 중심각의 절반이므로

$$
\begin{aligned}
\angle\text{A} + \angle\text{C} &= \frac{1}{2}\angle x + \frac{1}{2}\angle y \\
&= \frac{1}{2} \times 360^\circ = 180^\circ
\end{aligned}
$$

같은 방법으로 $\angle\text{B} + \angle\text{D} = 180^\circ$입니다.

**외각.** $\angle\text{DCE} + \angle\text{DCB} = 180^\circ$이고 $\angle\text{A} + \angle\text{DCB} = 180^\circ$이므로 $\angle\text{DCE} = \angle\text{A}$입니다.

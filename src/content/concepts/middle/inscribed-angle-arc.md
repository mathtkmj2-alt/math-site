---
title: 원주각의 크기와 호의 길이
level: middle
grade: 중3
category: 원의 성질
summary: 한 원 또는 합동인 두 원에서 길이가 같은 호에 대한 원주각의 크기는 같고, 크기가 같은 원주각에 대한 호의 길이도 같습니다. 원주각의 크기는 호의 길이에 정비례합니다.
formula: '\begin{aligned}&\overset{\frown}{\text{AB}} = \overset{\frown}{\text{CD}} \iff \angle\text{APB} = \angle\text{CQD} \\ &(\text{원주각의 크기}) \propto (\text{호의 길이})\end{aligned}'
formulas:
  - name: 길이가 같은 호에 대한 원주각
    tex: '\overset{\frown}{\text{AB}} = \overset{\frown}{\text{CD}} \Rightarrow \angle\text{APB} = \angle\text{CQD}'
  - name: 크기가 같은 원주각에 대한 호
    tex: '\angle\text{APB} = \angle\text{CQD} \Rightarrow \overset{\frown}{\text{AB}} = \overset{\frown}{\text{CD}}'
  - name: 원주각과 호의 길이
    tex: '(\text{원주각의 크기}) \propto (\text{호의 길이})'
    note: '원주각의 크기는 호의 길이에 정비례'
figure: |
  size 230 230
  point O 0 0 s dot
  circle O 2
  point A -1.932 -0.518 w
  point B -1.000 -1.732 sw
  point C 1.000 -1.732 se
  point D 1.932 -0.518 e
  point P -0.845 1.813 n
  point Q 0.684 1.879 n
  seg P-A P-B Q-C Q-D
  angle A P B 1
  angle C Q D 1
  caption 호 AB와 호 CD의 길이가 같으면 원주각의 크기도 같다
points:
  - '한 원 또는 합동인 두 원에서 성립'
  - '원주각의 크기는 호의 길이에 정비례하지만, 현의 길이에는 정비례하지 않음'
order: 662
prerequisites: [middle/inscribed-angle-properties, middle/central-angle-arc-area]
---

## 왜 그럴까?

한 원에서 길이가 같은 호에 대한 중심각의 크기는 같습니다. $\overset{\frown}{\text{AB}} = \overset{\frown}{\text{CD}}$이면 $\angle\text{AOB} = \angle\text{COD}$이고, 원주각은 중심각의 $\dfrac{1}{2}$이므로

$$
\angle\text{APB} = \frac{1}{2}\angle\text{AOB} = \frac{1}{2}\angle\text{COD} = \angle\text{CQD}
$$

반대로 원주각의 크기가 같으면 중심각의 크기가 같으므로 호의 길이도 같습니다. 또 중심각의 크기는 호의 길이에 정비례하고 원주각은 중심각의 절반이므로, 원주각의 크기도 호의 길이에 정비례합니다.

---
title: 삼각형의 내각과 외각
level: middle
grade: 중1
category: 평면도형의 성질
summary: 삼각형의 세 내각의 크기의 합은 180°이고, 삼각형의 한 외각의 크기는 그와 이웃하지 않는 두 내각의 크기의 합과 같습니다. 평행선의 엇각과 동위각으로 설명합니다.
formula: '\begin{aligned}&\angle A + \angle B + \angle C = 180^\circ \\ &\angle ACD = \angle A + \angle B\end{aligned}'
formulas:
  - name: 삼각형의 세 내각의 크기의 합
    tex: '\angle A + \angle B + \angle C = 180^\circ'
  - name: 삼각형의 내각과 외각 사이의 관계
    tex: '\angle ACD = \angle A + \angle B'
    note: '점 D는 변 BC의 연장선 위의 점'
figure: |
  size 280 170
  point A 1.5 3 n
  point B 0 0 sw
  point C 4 0 s
  point D 5.8 0 s
  point E 5.2 2.4 ne
  poly A-B-C
  seg C-D C-E
  para B-A C-E
  angle B A C 1
  angle A C E 1
  angle A B C 2
  angle E C D 2
  caption 변 AB에 평행한 반직선 CE를 그으면 엇각, 동위각이 생긴다
points:
  - '삼각형의 세 내각의 크기의 합은 $180^\circ$'
  - '삼각형의 한 외각의 크기는 그와 이웃하지 않는 두 내각의 크기의 합과 같음'
order: 228
prerequisites: [middle/polygon-terms, middle/corresponding-alternate-angles]
---

## 세 내각의 크기의 합

삼각형 ABC에서 변 BC의 연장선 위에 점 D를 잡고, 점 C를 지나고 변 AB에 평행한 반직선 CE를 긋습니다. $\overline{BA} \parallel \overrightarrow{CE}$이므로

$$
\begin{aligned}
\angle A &= \angle ACE \quad (\text{엇각}) \\
\angle B &= \angle ECD \quad (\text{동위각})
\end{aligned}
$$

세 각 $\angle ACB$, $\angle ACE$, $\angle ECD$를 합하면 평각 $\angle BCD$가 되므로

$$
\begin{aligned}
&\angle A + \angle B + \angle C \\
&= \angle ACE + \angle ECD + \angle ACB \\
&= \angle BCD = 180^\circ
\end{aligned}
$$

## 내각과 외각 사이의 관계

$\angle ACD$는 꼭짓점 C에서의 외각입니다. 위와 같은 그림에서

$$
\begin{aligned}
\angle ACD &= \angle ACE + \angle ECD \\
&= \angle A + \angle B
\end{aligned}
$$

즉 **삼각형의 한 외각의 크기는 그와 이웃하지 않는 두 내각의 크기의 합**과 같습니다. 내각과 외각의 합이 $180^\circ$이고 세 내각의 합도 $180^\circ$이므로, 외각은 나머지 두 내각의 합과 같아진다고 볼 수도 있습니다.

---
title: 두 변과 끼인각으로 나머지 변 구하기
level: middle
grade: 중3
category: 삼각비
summary: 삼각형에서 두 변의 길이와 그 끼인각의 크기를 알면, 꼭짓점에서 수선을 그어 직각삼각형 두 개로 나눈 뒤 삼각비와 피타고라스 정리로 나머지 한 변의 길이를 구합니다.
formula: '\overline{AC} = \sqrt{(c\sin B)^2 + (a - c\cos B)^2}'
formulas:
  - name: 두 변과 끼인각을 알 때 나머지 한 변
    tex: '\overline{AC} = \sqrt{(c\sin B)^2 + (a - c\cos B)^2}'
    note: '$\triangle ABC$에서 $a = \overline{BC}$, $c = \overline{AB}$, 끼인각 $\angle B$'
  - name: 수선으로 나눈 두 직각삼각형
    tex: '\begin{aligned}&\overline{AH} = c\sin B,\ \overline{BH} = c\cos B \\ &\overline{CH} = a - c\cos B\end{aligned}'
    note: '$H$는 꼭짓점 $A$에서 $\overline{BC}$에 내린 수선의 발'
points:
  - '구하는 변 $\overline{AC}$가 **빗변**이 되도록 직각삼각형을 만듦: 한 꼭짓점에서 그 대변에 수선을 그음'
  - '$\angle B$가 특수한 각($30^\circ$, $45^\circ$, $60^\circ$)이 되도록 보조선을 긋는 것이 편리'
order: 606
figure: |
  point B 0 0 sw
  point C 10 0 se
  point A 3 4 n
  point H 3 0 s
  poly A-B-C
  dash A-H
  right A H C
  angle C B A 1
  label A-B "c"
  text 6.5 -0.55 "a"
prerequisites: [middle/right-triangle-sides-trig, middle/pythagorean-theorem]
---

## 개념

$\triangle ABC$에서 두 변 $a = \overline{BC}$, $c = \overline{AB}$와 그 끼인각 $\angle B$를 알면 나머지 한 변 $\overline{AC}$의 길이가 정해집니다. 직각삼각형이 아니므로 바로 삼각비를 쓸 수 없고, 수선을 그어 $\overline{AC}$를 빗변으로 하는 직각삼각형을 만듭니다.

## 유도 과정

```figure
caption △ABH(파랑)에서 높이와 밑변, △AHC(주황)에서 빗변
point B 0 0 sw
point C 10 0 se
point A 3 4 n
point H 3 0 s
fill A-B-H 1
fill A-H-C 2
poly A-B-C
seg A-H
right A H C
angle C B A 1
label A-B "c"
text 3.95 2.0 "c sin B"
text 1.5 -0.55 "c cos B"
text 6.5 -0.55 "a − c cos B"
```

**1단계.** 꼭짓점 $A$에서 $\overline{BC}$에 내린 수선의 발을 $H$라고 합니다.

**2단계.** 직각삼각형 $ABH$에서 빗변이 $c$이므로

$$
\overline{AH} = c\sin B, \quad \overline{BH} = c\cos B
$$

**3단계.** $\overline{CH} = \overline{BC} - \overline{BH} = a - c\cos B$입니다.

**4단계.** 직각삼각형 $AHC$에서 피타고라스 정리를 쓰면

$$
\begin{aligned}
\overline{AC} &= \sqrt{\overline{AH}^2 + \overline{CH}^2} \\
&= \sqrt{(c\sin B)^2 + (a - c\cos B)^2}
\end{aligned}
$$

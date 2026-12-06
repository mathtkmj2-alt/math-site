---
title: 닮음의 활용
level: middle
grade: 중2
category: 닮음의 응용
summary: 직접 재기 어려운 높이나 거리는 닮은 삼각형을 만들어 비례식으로 구합니다. 지도나 설계도처럼 도형을 일정한 비율로 줄인 그림을 축도, 그 비율을 축척이라고 합니다.
formula: '\begin{aligned}&(\text{축척}) = \dfrac{(\text{축도에서의 거리})}{(\text{실제 거리})} \\ &(\text{실제 거리}) = \dfrac{(\text{축도에서의 거리})}{(\text{축척})}\end{aligned}'
formulas:
  - name: 닮음을 이용한 간접 측량
    tex: '\overline{AB} : \overline{AD} = \overline{BC} : \overline{DE}'
    note: '$\triangle ABC \backsim \triangle ADE$ (AA 닮음)일 때'
  - name: 축척
    tex: '(\text{축척}) = \dfrac{(\text{축도에서의 거리})}{(\text{실제 거리})}'
  - name: 축도에서의 거리
    tex: '\begin{aligned}&(\text{축도에서의 거리}) \\ &= (\text{실제 거리}) \times (\text{축척})\end{aligned}'
  - name: 실제 거리
    tex: '(\text{실제 거리}) = \dfrac{(\text{축도에서의 거리})}{(\text{축척})}'
  - name: 축척과 넓이
    tex: '\begin{aligned}&(\text{축도에서의 넓이}) : (\text{실제 넓이}) \\ &= 1 : n^2\end{aligned}'
    note: '축척이 $1 : n$일 때'
points:
  - '**간접 측량**: 직접 잴 수 없는 높이·거리를, 잴 수 있는 길이로 닮은 도형을 만들어 비례식으로 구하는 방법'
  - '**축도**: 도형을 일정한 비율로 줄인 그림 (지도, 설계도 등)'
  - '**축척**: 축도에서 실제 도형을 줄인 비율. 축척 $1 : 25000$ (또는 $\frac{1}{25000}$)은 실제를 $\frac{1}{25000}$로 줄였다는 뜻, 즉 축도와 실제의 닮음비가 $1 : 25000$'
  - '단위: $1\,\text{km} = 1000\,\text{m} = 100000\,\text{cm}$, $1\,\text{m} = 100\,\text{cm}$, $1\,\text{cm} = 10\,\text{mm}$'
  - '넓이 단위: $1\,\text{m}^2 = 10000\,\text{cm}^2$, $1\,\text{km}^2 = 1000000\,\text{m}^2$'
order: 450
figure: |
  size 300 180
  point A 0 0 sw
  point B 2.5 0 s
  point C 2.5 1.5 n
  point D 10 0 se
  point E 10 6 ne
  fill A-B-C 1
  poly A-D-E
  seg B-C
  right A B C
  right A D E
  angle D A E 1
prerequisites: [middle/triangle-similarity, middle/similar-area-ratio]
---

## 개념

- 건물의 높이, 강의 폭처럼 직접 잴 수 없는 길이도, 잴 수 있는 길이를 이용해 **닮은 삼각형**을 만들면 비례식으로 구할 수 있습니다. 이를 간접 측량이라고 합니다.
- 지도, 설계도처럼 도형을 일정한 비율로 줄인 그림을 **축도**, 그 줄인 비율을 **축척**이라고 합니다. 축척은 $1 : 25000$ 또는 $\dfrac{1}{25000}$처럼 나타냅니다.

## 왜 그럴까? (간접 측량)

**1단계. 닮은 삼각형 만들기.** 높이를 알고 싶은 $\overline{DE}$와, 잴 수 있는 작은 막대 $\overline{BC}$를 같은 방향으로 세우고 한 점 $A$에서 두 꼭대기 $C$, $E$가 한 직선 위에 보이게 합니다.

```figure
size 300 180
caption △ABC(색칠) ∽ △ADE: 직각과 ∠A가 공통
point A 0 0 sw
point B 2.5 0 s
point C 2.5 1.5 n
point D 10 0 se
point E 10 6 ne
fill A-B-C 1
poly A-D-E
seg B-C
right A B C
right A D E
angle D A E 1
label A-D "잴 수 있음"
text 3.3 0.75 "막대"
text 10.9 3 "?"
```

$\angle ABC = \angle ADE = 90^\circ$이고 $\angle A$가 공통이므로 $\triangle ABC \backsim \triangle ADE$ (**AA 닮음**)입니다.

**2단계. 비례식.** 대응변의 길이의 비가 같으므로

$$
\overline{AB} : \overline{AD} = \overline{BC} : \overline{DE}, \quad \overline{DE} = \frac{\overline{AD} \times \overline{BC}}{\overline{AB}}
$$

$\overline{AB}$, $\overline{AD}$, $\overline{BC}$는 땅 위에서 잴 수 있으므로 $\overline{DE}$를 구할 수 있습니다.

## 왜 그럴까? (축척)

축도와 실제 도형은 닮은 도형이고, 축척이 $1 : n$이면 닮음비가 $1 : n$입니다.

```figure
size 300 160
caption 축도(파랑)와 실제 도형(주황), 닮음비 1 : n
point P 0 0 -
point Q 1.5 0 -
point R 0.5 1 -
point S 3 0 -
point T 9 0 -
point U 5 4 -
fill P-Q-R 1
fill S-T-U 2
poly P-Q-R S-T-U
label P-Q "ℓ"
label S-T "nℓ"
```

**1단계. 길이.** 축도에서의 거리를 $\ell$이라 하면 실제 거리는 $n\ell$이므로

$$
\begin{aligned}
(\text{축척}) &= \frac{1}{n} = \frac{\ell}{n\ell} \\
&= \frac{(\text{축도에서의 거리})}{(\text{실제 거리})}
\end{aligned}
$$

이 식을 고치면 $(\text{축도에서의 거리}) = (\text{실제 거리}) \times (\text{축척})$, $(\text{실제 거리}) = (\text{축도에서의 거리}) \div (\text{축척})$입니다.

**2단계. 넓이.** 닮음비가 $1 : n$이므로 [닮은 평면도형의 넓이의 비](../similar-area-ratio/)에 따라 축도에서의 넓이와 실제 넓이의 비는 $1 : n^2$입니다.

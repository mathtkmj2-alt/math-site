---
title: 삼각비의 뜻
level: middle
grade: 중3
category: 삼각비
summary: 직각삼각형에서 한 예각의 크기가 정해지면 두 변의 길이의 비가 삼각형의 크기와 관계없이 일정합니다. 이 비를 사인, 코사인, 탄젠트라 하고 통틀어 삼각비라고 합니다.
formula: '\sin A = \frac{a}{c},\ \cos A = \frac{b}{c},\ \tan A = \frac{a}{b}'
formulas:
  - name: 사인
    tex: '\sin A = \frac{(\text{높이})}{(\text{빗변의 길이})} = \frac{a}{c}'
  - name: 코사인
    tex: '\cos A = \frac{(\text{밑변의 길이})}{(\text{빗변의 길이})} = \frac{b}{c}'
  - name: 탄젠트
    tex: '\tan A = \frac{(\text{높이})}{(\text{밑변의 길이})} = \frac{a}{b}'
    note: '모두 $\angle C = 90^\circ$인 직각삼각형 $ABC$에서 $a = \overline{BC}$, $b = \overline{CA}$, $c = \overline{AB}$'
points:
  - '**삼각비**: $\sin A$, $\cos A$, $\tan A$를 통틀어 $\angle A$의 삼각비라 함 ($\sin$은 사인, $\cos$은 코사인, $\tan$은 탄젠트로 읽음)'
  - '**기준각**: 삼각비를 구할 때 기준이 되는 각 ($\sin A$의 $A$는 $\angle A$의 크기)'
  - '**높이**: 기준각의 대변, **밑변**: 기준각을 낀 두 변 중 빗변이 아닌 변, **빗변**: 직각의 대변'
  - '$\angle A$의 크기가 정해지면 직각삼각형의 크기와 관계없이 삼각비의 값은 **일정** (닮음)'
  - '모르는 변은 피타고라스 정리 $a^2 + b^2 = c^2$으로 먼저 구함'
order: 600
figure: |
  point A 0 0 sw
  point C 8 0 se
  point B 8 6 ne
  poly A-B-C
  right A C B
  angle C A B 1
  label B-C "a"
  label C-A "b"
  label A-B "c"
prerequisites: [middle/right-triangle-similarity, middle/pythagorean-theorem]
---

## 개념

$\angle C = 90^\circ$인 직각삼각형 $ABC$에서 $\angle A$를 기준각으로 보면, $\angle A$와 마주 보는 변 $a$가 **높이**, $\angle A$를 낀 변 중 빗변이 아닌 $b$가 **밑변**, 직각과 마주 보는 $c$가 **빗변**입니다. 이 세 변 중 두 변의 길이의 비를 $\angle A$의 **삼각비**라고 합니다.

$$
\sin A = \frac{a}{c}, \quad \cos A = \frac{b}{c}, \quad \tan A = \frac{a}{b}
$$

기준각이 바뀌면 높이와 밑변도 바뀝니다. 같은 삼각형에서 $\angle B$를 기준각으로 하면 높이는 $b$, 밑변은 $a$이므로 $\sin B = \dfrac{b}{c}$, $\cos B = \dfrac{a}{c}$, $\tan B = \dfrac{b}{a}$입니다.

## 왜 그럴까? (각의 크기만으로 비가 정해지는 까닭)

```figure
caption ∠A가 공통인 직각삼각형은 모두 닮음
point A 0 0 sw
point C1 4 0 s
point B1 4 3 n
point C 8 0 se
point B 8 6 ne
fill A-C1-B1 1
poly A-B-C
seg B1-C1
right A C1 B1
right A C B
angle C A B 1
```

**1단계.** $\angle A$가 공통이고 $\angle C_1 = \angle C = 90^\circ$인 두 직각삼각형 $AB_1C_1$, $ABC$는 두 쌍의 대응각이 같으므로 **AA 닮음**입니다.

**2단계.** 닮은 도형에서 대응변의 길이의 비는 같으므로

$$
\begin{aligned}
&\frac{\overline{B_1C_1}}{\overline{AB_1}} = \frac{\overline{BC}}{\overline{AB}} \ (\sin A) \\
&\frac{\overline{AC_1}}{\overline{AB_1}} = \frac{\overline{AC}}{\overline{AB}} \ (\cos A) \\
&\frac{\overline{B_1C_1}}{\overline{AC_1}} = \frac{\overline{BC}}{\overline{AC}} \ (\tan A)
\end{aligned}
$$

**3단계.** 따라서 직각삼각형의 크기가 달라져도 $\angle A$의 크기가 같으면 $\sin A$, $\cos A$, $\tan A$의 값은 각각 일정합니다.

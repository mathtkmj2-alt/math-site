---
title: 직각삼각형의 닮음 (빗변에 내린 수선)
level: middle
grade: 중2
category: 도형의 닮음
summary: 직각삼각형의 직각인 꼭짓점에서 빗변에 수선을 그으면 크고 작은 세 직각삼각형이 모두 닮음이 되고, 여기서 변의 길이 사이의 관계식 네 개가 나옵니다.
formula: '\overline{AB}^2 = \overline{BH} \cdot \overline{BC}'
formulas:
  - name: 세 삼각형의 닮음
    tex: '\triangle ABC \backsim \triangle HBA \backsim \triangle HAC'
  - name: 빗변이 아닌 변 AB
    tex: '\overline{AB}^2 = \overline{BH} \cdot \overline{BC}'
  - name: 빗변이 아닌 변 AC
    tex: '\overline{AC}^2 = \overline{CH} \cdot \overline{CB}'
  - name: 수선의 길이 AH
    tex: '\overline{AH}^2 = \overline{BH} \cdot \overline{CH}'
  - name: 넓이로 구하는 수선의 길이
    tex: '\overline{AB} \cdot \overline{AC} = \overline{BC} \cdot \overline{AH}'
points:
  - '모든 공식은 $\angle A = 90^\circ$인 직각삼각형 $ABC$에서 꼭짓점 $A$에서 빗변 $\overline{BC}$에 내린 수선의 발을 $H$라고 할 때 성립'
  - '세 삼각형은 모두 **AA 닮음** (직각 + 공통인 한 각)'
  - '외우는 요령: "변의 제곱 = 그 변에 붙은 빗변 조각 × 빗변 전체", "수선의 제곱 = 빗변 두 조각의 곱"'
  - '처음 두 식을 더하면 피타고라스 정리 $\overline{AB}^2 + \overline{AC}^2 = \overline{BC}^2$이 나옴'
order: 437
figure: |
  point A 3.2 4.66 n
  point B 0 0
  point C 10 0
  point H 3.2 0 s
  poly A-B-C
  seg A-H
  right B A C
  right A H C
prerequisites: [middle/triangle-similarity]
---

## 그림 설정

```figure
caption ∠A = 90°, AH ⊥ BC
point A 3.2 4.66 n
point B 0 0
point C 10 0
point H 3.2 0 s
fill A-B-H 1
fill A-H-C 2
poly A-B-C
seg A-H
right B A C
right A H C
```

$\angle A = 90^\circ$인 직각삼각형 $ABC$에서 꼭짓점 $A$에서 빗변 $\overline{BC}$에 내린 수선의 발을 $H$라고 합니다. 그러면 큰 직각삼각형 $\triangle ABC$ 안에 작은 직각삼각형 두 개 $\triangle HBA$, $\triangle HAC$가 생깁니다.

- 빗변 $\overline{BC}$는 점 $H$에 의해 두 조각 $\overline{BH}$, $\overline{CH}$로 나뉩니다.
- 세 삼각형은 모두 직각삼각형입니다. $\angle BAC = \angle BHA = \angle AHC = 90^\circ$

## 공식

$$
\triangle ABC \backsim \triangle HBA \backsim \triangle HAC
$$

이고, 여기서 다음 네 관계가 나옵니다.

$$
\begin{aligned}
&\overline{AB}^2 = \overline{BH} \cdot \overline{BC} \\
&\overline{AC}^2 = \overline{CH} \cdot \overline{CB} \\
&\overline{AH}^2 = \overline{BH} \cdot \overline{CH} \\
&\overline{AB} \cdot \overline{AC} = \overline{BC} \cdot \overline{AH}
\end{aligned}
$$

## 왜 그럴까?

**1단계. $\triangle ABC \backsim \triangle HBA$**

```figure
caption 위: △ABC, 아래: △HBA — ∠B 공통
size 260 290
point A 3.2 4.66 n
point B 0 0 sw
point C 10 0 se
point H 3.2 0 s
point A2 3.2 -2.74 n "A"
point B2 0 -7.4 sw "B"
point C2 10 -7.4 se "C"
point H2 3.2 -7.4 s "H"
fill A-B-C 1
fill H2-B2-A2 2
poly A-B-C
seg A-H
poly A2-B2-C2
seg A2-H2
right B A C
right A H C
right B2 A2 C2
right A2 H2 C2
angle C B A 1
angle C2 B2 A2 1
```

$\angle BAC = \angle BHA = 90^\circ$이고 $\angle B$는 공통이므로 **AA 닮음**입니다. 대응하는 꼭짓점은 $A \leftrightarrow H$, $B \leftrightarrow B$, $C \leftrightarrow A$이므로

$$
\overline{AB} : \overline{HB} = \overline{BC} : \overline{BA}
$$

외항의 곱과 내항의 곱이 같으므로 $\overline{AB}^2 = \overline{BH} \cdot \overline{BC}$입니다.

**2단계. $\triangle ABC \backsim \triangle HAC$**

```figure
caption 위: △ABC, 아래: △HAC — ∠C 공통
size 260 290
point A 3.2 4.66 n
point B 0 0 sw
point C 10 0 se
point H 3.2 0 s
point A2 3.2 -2.74 n "A"
point B2 0 -7.4 sw "B"
point C2 10 -7.4 se "C"
point H2 3.2 -7.4 s "H"
fill A-B-C 1
fill H2-A2-C2 2
poly A-B-C
seg A-H
poly A2-B2-C2
seg A2-H2
right B A C
right A H C
right B2 A2 C2
right A2 H2 C2
angle A C B 2
angle A2 C2 B2 2
```

$\angle BAC = \angle AHC = 90^\circ$이고 $\angle C$는 공통이므로 **AA 닮음**입니다. 대응은 $A \leftrightarrow H$, $B \leftrightarrow A$, $C \leftrightarrow C$이므로

$$
\overline{AC} : \overline{HC} = \overline{BC} : \overline{AC}
$$

따라서 $\overline{AC}^2 = \overline{CH} \cdot \overline{CB}$입니다.

**3단계. $\triangle HBA \backsim \triangle HAC$**

```figure
caption 위: △HBA, 아래: △HAC — ∠BAH = ∠C
size 260 290
point A 3.2 4.66 n
point B 0 0 sw
point C 10 0 se
point H 3.2 0 s
point A2 3.2 -2.74 n "A"
point B2 0 -7.4 sw "B"
point C2 10 -7.4 se "C"
point H2 3.2 -7.4 s "H"
fill H-B-A 1
fill H2-A2-C2 2
poly A-B-C
seg A-H
poly A2-B2-C2
seg A2-H2
right B A C
right A H C
right B2 A2 C2
right A2 H2 C2
angle B A H 2
angle A2 C2 B2 2
```

1, 2단계에서 두 삼각형이 모두 $\triangle ABC$와 닮음이므로 서로 닮음입니다. 각으로 직접 확인하면, $\angle BAH = 90^\circ - \angle B = \angle C$입니다. 대응은 $H \leftrightarrow H$, $B \leftrightarrow A$, $A \leftrightarrow C$이므로

$$
\overline{HB} : \overline{HA} = \overline{HA} : \overline{HC}
$$

따라서 $\overline{AH}^2 = \overline{BH} \cdot \overline{CH}$입니다.

**4단계. 넓이로 구하는 수선의 길이**

```figure
caption 밑변 AB와 높이 AC, 또는 밑변 BC와 높이 AH
size 260 150
point A 3.2 4.66 n
point B 0 0 sw
point C 10 0 se
point H 3.2 0 s
fill A-B-C 3
poly A-B-C
thick A-H
right B A C
right A H C
```

$\triangle ABC$의 넓이를 두 가지로 구합니다. 밑변을 $\overline{AB}$로 보면 높이는 $\overline{AC}$이고, 밑변을 $\overline{BC}$로 보면 높이는 $\overline{AH}$이므로

$$
\frac{1}{2} \cdot \overline{AB} \cdot \overline{AC} = \frac{1}{2} \cdot \overline{BC} \cdot \overline{AH}
$$

양변에 2를 곱하면 $\overline{AB} \cdot \overline{AC} = \overline{BC} \cdot \overline{AH}$입니다.

## 참고: 피타고라스 정리와의 관계

1, 2단계의 두 식을 더하면, $\overline{BH} + \overline{CH} = \overline{BC}$이므로

$$
\begin{aligned}
\overline{AB}^2 + \overline{AC}^2 &= \overline{BC}\,(\overline{BH} + \overline{CH}) \\
&= \overline{BC}^2
\end{aligned}
$$

이것은 피타고라스 정리를 닮음으로 증명하는 방법이기도 합니다.

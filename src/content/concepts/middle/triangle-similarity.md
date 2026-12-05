---
title: 삼각형의 닮음 조건
level: middle
grade: 중2
category: 도형의 닮음
summary: 두 삼각형은 세 쌍의 변의 비가 같거나(SSS), 두 쌍의 변의 비와 끼인각이 같거나(SAS), 두 쌍의 각이 같으면(AA) 닮음입니다. 합동 조건으로 정당화합니다.
formula: '\triangle ABC \backsim \triangle DEF'
formulas:
  - name: 닮음의 기호
    tex: '\triangle ABC \backsim \triangle DEF'
points:
  - '**SSS 닮음**: 세 쌍의 대응변의 길이의 비가 같음'
  - '**SAS 닮음**: 두 쌍의 대응변의 길이의 비가 같고, 그 끼인각의 크기가 같음'
  - '**AA 닮음**: 두 쌍의 대응각의 크기가 각각 같음'
order: 228
prerequisites: [middle/similarity, middle/triangle-congruence]
---

## 닮음 조건

두 삼각형 $\triangle ABC$와 $\triangle DEF$는 다음 중 하나를 만족하면 닮음입니다.

1. **SSS 닮음**: 세 쌍의 대응변의 길이의 비가 같다.

$$
\overline{AB} : \overline{DE} = \overline{BC} : \overline{EF} = \overline{CA} : \overline{FD}
$$

2. **SAS 닮음**: 두 쌍의 대응변의 길이의 비가 같고, 그 끼인각의 크기가 같다.

$$
\overline{AB} : \overline{DE} = \overline{AC} : \overline{DF}, \quad \angle A = \angle D
$$

3. **AA 닮음**: 두 쌍의 대응각의 크기가 각각 같다. $\angle A = \angle D$, $\angle B = \angle E$

## 왜 그럴까?

닮음은 "확대·축소한 것이 합동"이라는 뜻이므로, $\triangle ABC$를 알맞게 확대·축소한 삼각형이 $\triangle DEF$와 **합동**임을 보이면 됩니다.

**1단계. 확대한 삼각형 만들기**

비율 $k$를 정하고, $\triangle ABC$를 $k$배 한 삼각형을 $\triangle A'B'C'$이라고 합니다. 그러면 $\triangle A'B'C' \backsim \triangle ABC$이고

$$
\begin{aligned}
\overline{A'B'} &= k\overline{AB}, \quad \overline{B'C'} = k\overline{BC} \\
\overline{C'A'} &= k\overline{CA}
\end{aligned}
$$

이며 $\angle A' = \angle A$, $\angle B' = \angle B$, $\angle C' = \angle C$입니다.

**2단계. SSS 닮음**

세 변의 비가 모두 $1 : k$로 같다고 합시다. 즉 $\overline{DE} = k\overline{AB}$, $\overline{EF} = k\overline{BC}$, $\overline{FD} = k\overline{CA}$입니다. 그러면

$$
\overline{DE} = \overline{A'B'}, \quad \overline{EF} = \overline{B'C'}, \quad \overline{FD} = \overline{C'A'}
$$

이므로 **SSS 합동**에 의해 $\triangle DEF \equiv \triangle A'B'C'$입니다. 따라서 $\triangle ABC \backsim \triangle DEF$입니다.

**3단계. SAS 닮음**

$\overline{DE} = k\overline{AB}$, $\overline{DF} = k\overline{AC}$, $\angle D = \angle A$라고 합시다. 그러면 $\overline{DE} = \overline{A'B'}$, $\overline{DF} = \overline{A'C'}$이고 $\angle D = \angle A = \angle A'$이므로 **SAS 합동**에 의해 $\triangle DEF \equiv \triangle A'B'C'$입니다.

**4단계. AA 닮음**

$\angle A = \angle D$, $\angle B = \angle E$라고 합시다. 이번에는 $k = \dfrac{\overline{DE}}{\overline{AB}}$로 정하면 $\overline{A'B'} = k\overline{AB} = \overline{DE}$입니다. 또

$$
\angle A' = \angle A = \angle D, \quad \angle B' = \angle B = \angle E
$$

이므로 한 변의 길이와 그 양 끝 각이 같아 **ASA 합동**에 의해 $\triangle DEF \equiv \triangle A'B'C'$입니다.

세 경우 모두 $\triangle DEF$는 $\triangle ABC$를 확대·축소한 것과 합동이므로 $\triangle ABC \backsim \triangle DEF$입니다.

## 예시

**예 1. (AA 닮음)** $\angle A = 90^\circ$인 직각삼각형 $ABC$에서 꼭짓점 $A$에서 $\overline{BC}$에 내린 수선의 발을 $H$라고 합니다. $\triangle ABC$와 $\triangle HBA$에서 $\angle B$는 공통이고 $\angle BAC = \angle BHA = 90^\circ$이므로

$$
\triangle ABC \backsim \triangle HBA \quad (\text{AA 닮음})
$$

대응변의 비에서 $\overline{AB} : \overline{HB} = \overline{BC} : \overline{BA}$, 즉 $\overline{AB}^2 = \overline{BH} \times \overline{BC}$입니다. $\overline{BH} = 4$, $\overline{BC} = 9$이면 $\overline{AB}^2 = 36$이고, $\overline{AB} > 0$이며 $6^2 = 36$이므로 $\overline{AB} = 6$입니다.

이 그림에서 나오는 공식 전체는 [직각삼각형의 닮음](../right-triangle-similarity/)에 정리되어 있습니다.

**예 2. (SAS 닮음)** $\triangle ABC$에서 $\overline{AB} = 12$, $\overline{AC} = 8$이고, $\overline{AB}$ 위의 점 $D$, $\overline{AC}$ 위의 점 $E$에 대해 $\overline{AE} = 6$, $\overline{AD} = 4$입니다. $\triangle ABC$와 $\triangle AED$에서

$$
\begin{aligned}
\overline{AB} : \overline{AE} &= 12 : 6 = 2 : 1 \\
\overline{AC} : \overline{AD} &= 8 : 4 = 2 : 1
\end{aligned}
$$

이고 $\angle A$는 공통이므로 $\triangle ABC \backsim \triangle AED$ (SAS 닮음)입니다. 따라서 $\overline{BC} = 10$이면 $\overline{ED} = 5$입니다.

## 자주 하는 실수

- SAS 닮음에서 각이 두 변의 **끼인각**이 아닌데 쓰기.
- 대응하는 꼭짓점을 잘못 짝짓기: 예 2에서 $B$에 대응하는 점은 $D$가 아니라 $E$입니다. 같은 각을 기준으로 대응을 찾습니다.
- 합동 조건과 혼동하기: 닮음 조건에서는 변의 **길이**가 같을 필요가 없고 **비**가 같으면 됩니다.

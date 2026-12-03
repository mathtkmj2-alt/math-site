---
title: 삼각비의 뜻
level: middle
grade: 중3
category: 삼각비
summary: 직각삼각형에서 한 예각의 크기가 정해지면 두 변의 길이의 비가 일정합니다. 이 비를 사인, 코사인, 탄젠트라고 합니다.
formula: '\begin{aligned}&\sin A = \frac{a}{c},\ \cos A = \frac{b}{c},\ \tan A = \frac{a}{b} \\ &\sin 0^\circ = 0,\ \cos 0^\circ = 1,\ \tan 0^\circ = 0 \\ &\sin 90^\circ = 1,\ \cos 90^\circ = 0\end{aligned}'
formulas:
  - name: 사인
    tex: '\sin A = \frac{a}{c}'
  - name: 코사인
    tex: '\cos A = \frac{b}{c}'
  - name: 탄젠트
    tex: '\tan A = \frac{a}{b}'
  - name: 0°의 삼각비
    tex: '\sin 0^\circ = 0,\ \cos 0^\circ = 1,\ \tan 0^\circ = 0'
  - name: 90°의 삼각비
    tex: '\sin 90^\circ = 1,\ \cos 90^\circ = 0'
    note: '$\tan 90^\circ$는 정할 수 없음'
points:
  - '$\angle C = 90^\circ$인 직각삼각형에서 $a$: $\angle A$의 대변(높이), $b$: 밑변, $c$: 빗변'
  - '사인 = $\frac{\text{높이}}{\text{빗변}}$, 코사인 = $\frac{\text{밑변}}{\text{빗변}}$, 탄젠트 = $\frac{\text{높이}}{\text{밑변}}$'
  - '삼각비는 삼각형의 크기와 관계없이 **각의 크기만으로** 정해짐 (AA 닮음)'
order: 318
prerequisites: [middle/triangle-similarity, middle/pythagorean-theorem]
---

## 개념

$\angle C = 90^\circ$인 직각삼각형 ABC에서 각 꼭짓점과 마주 보는 변의 길이를 $a = \overline{\text{BC}}$, $b = \overline{\text{CA}}$, $c = \overline{\text{AB}}$라고 합니다. 빗변은 $c$입니다.

예각 $\angle A$를 기준으로 보면

- $a$: $\angle A$와 **마주 보는 변**(높이)
- $b$: $\angle A$를 끼고 있는, 빗변이 아닌 변(밑변)
- $c$: 빗변

이고, 다음 세 가지 비를 $\angle A$의 **삼각비**라고 합니다.

$$
\sin A = \frac{a}{c}, \quad \cos A = \frac{b}{c}, \quad \tan A = \frac{a}{b}
$$

말로 쓰면

- 사인: $\dfrac{\text{높이}}{\text{빗변}}$, 코사인: $\dfrac{\text{밑변}}{\text{빗변}}$, 탄젠트: $\dfrac{\text{높이}}{\text{밑변}}$

입니다.

## 왜 각만으로 비가 정해질까?

삼각비가 "각의 크기만으로" 정해지려면, 삼각형의 크기가 달라져도 비가 변하지 않아야 합니다. 이것을 닮음으로 확인합니다.

**1단계.** $\angle A$의 크기가 같은 두 직각삼각형 ABC와 A′B′C′ ($\angle C = \angle C' = 90^\circ$)를 생각합니다.

**2단계.** 두 삼각형은 $\angle A = \angle A'$, $\angle C = \angle C' = 90^\circ$로 두 쌍의 대응각이 같으므로 **AA 닮음**입니다.

**3단계.** 닮은 도형에서 대응변의 길이의 비는 일정하므로, 닮음비를 $k$라 하면 $a' = ka$, $c' = kc$입니다. 따라서

$$
\frac{a'}{c'} = \frac{ka}{kc} = \frac{a}{c}
$$

입니다. $\cos$, $\tan$도 마찬가지입니다.

**4단계.** 그러므로 삼각비는 삼각형의 크기와 관계없이 **예각 $A$의 크기만으로** 정해집니다.

## 예시

**예 1.** $\angle C = 90^\circ$, $\overline{\text{BC}} = 3$, $\overline{\text{CA}} = 4$인 직각삼각형 ABC에서 피타고라스 정리로 빗변을 구하면

$$
\overline{\text{AB}} = \sqrt{3^2 + 4^2} = 5
$$

입니다. 따라서

$$
\sin A = \frac{3}{5}, \quad \cos A = \frac{4}{5}, \quad \tan A = \frac{3}{4}
$$

기준 각을 $\angle B$로 바꾸면 마주 보는 변이 $\overline{\text{CA}} = 4$가 되어

$$
\sin B = \frac{4}{5}, \quad \cos B = \frac{3}{5}, \quad \tan B = \frac{4}{3}
$$

**예 2.** $\angle C = 90^\circ$, $\overline{\text{AB}} = 10$, $\sin A = \dfrac{3}{5}$일 때 $\overline{\text{BC}}$는

$$
\overline{\text{BC}} = \overline{\text{AB}} \times \sin A = 10 \times \frac{3}{5} = 6
$$

## 0°와 90°의 삼각비

좌표평면에서 원점 O를 중심으로 하고 반지름이 1인 사분원을 그립니다. $x$축의 양의 방향과 이루는 각이 $x$인 반지름 OP를 긋고, 점 P에서 $x$축에 내린 수선의 발을 H라 하면 빗변 $\overline{\text{OP}} = 1$이므로

$$
\sin x = \overline{\text{PH}}, \quad \cos x = \overline{\text{OH}}
$$

입니다. 각 $x$가 $0^\circ$에 가까워지면 $\overline{\text{PH}}$는 0에, $\overline{\text{OH}}$는 1에 가까워지고, $90^\circ$에 가까워지면 $\overline{\text{PH}}$는 1에, $\overline{\text{OH}}$는 0에 가까워집니다. 그래서

$$
\sin 0^\circ = 0,\ \cos 0^\circ = 1,\ \tan 0^\circ = 0
$$

$$
\sin 90^\circ = 1,\ \cos 90^\circ = 0
$$

으로 정합니다. $\tan 90^\circ$는 정할 수 없습니다.

> 중학교에서는 $0^\circ$ 이상 $90^\circ$ 이하인 각의 삼각비만 다룹니다. 삼각비 사이의 관계식은 고등학교에서 배웁니다.

## 자주 하는 실수

- 기준 각을 바꾸고도 같은 변을 "높이"로 쓰는 실수: 높이는 항상 **기준 각과 마주 보는 변**입니다.
- 직각이 아닌 삼각형에 그대로 쓰는 실수: 위 정의는 직각삼각형에서만 성립합니다.
- $\sin A$를 $\sin \times A$처럼 생각하는 실수: $\sin A$는 하나의 값입니다.

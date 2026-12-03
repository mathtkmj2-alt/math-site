---
title: 여러 가지 사각형의 관계
level: middle
grade: 중2
category: 도형의 성질
summary: 사다리꼴, 평행사변형, 직사각형, 마름모, 정사각형은 조건이 하나씩 더해지며 포함 관계를 이룹니다. 각 사각형의 대각선 성질도 함께 정리합니다.
formula: '\begin{aligned}&\text{정사각형} \Rightarrow \text{직사각형} \Rightarrow \text{평행사변형} \\ &\text{정사각형} \Rightarrow \text{마름모} \Rightarrow \text{평행사변형} \\ &\text{평행사변형} \Rightarrow \text{사다리꼴}\end{aligned}'
formulas:
  - name: 사각형 사이의 관계
    tex: '\begin{aligned}&\text{정사각형} \Rightarrow \text{직사각형} \Rightarrow \text{평행사변형} \\ &\text{정사각형} \Rightarrow \text{마름모} \Rightarrow \text{평행사변형} \\ &\text{평행사변형} \Rightarrow \text{사다리꼴}\end{aligned}'
points:
  - '정의: 사다리꼴(한 쌍의 대변이 평행), 직사각형(네 내각이 같음), 마름모(네 변이 같음)'
  - '**등변사다리꼴**: 아랫변의 양 끝 각의 크기가 같은 사다리꼴'
  - '평행사변형 + (한 내각이 직각 또는 두 대각선의 길이가 같음) → 직사각형'
  - '평행사변형 + (이웃한 두 변의 길이가 같음 또는 두 대각선이 수직) → 마름모'
  - '대각선: 평행사변형은 서로 이등분, 직사각형은 서로 이등분 + 길이가 같음'
  - '마름모는 서로 수직이등분, 정사각형은 수직이등분 + 길이가 같음, 등변사다리꼴은 길이가 같음'
order: 224
prerequisites: [middle/parallelogram-properties, elementary/quadrilateral-types]
---

## 개념

| 사각형 | 정의 |
|---|---|
| 사다리꼴 | 한 쌍의 대변이 평행한 사각형 |
| 등변사다리꼴 | 아랫변의 양 끝 각의 크기가 같은 사다리꼴 |
| 평행사변형 | 두 쌍의 대변이 각각 평행한 사각형 |
| 직사각형 | 네 내각의 크기가 모두 같은 사각형 |
| 마름모 | 네 변의 길이가 모두 같은 사각형 |
| 정사각형 | 네 내각의 크기가 같고, 네 변의 길이가 같은 사각형 |

## 포함 관계

- 직사각형은 네 각이 모두 $90^\circ$이므로 두 쌍의 대각의 크기가 같아 **평행사변형**입니다.
- 마름모는 두 쌍의 대변의 길이가 같으므로 **평행사변형**입니다.
- 정사각형은 직사각형이면서 마름모입니다.
- 평행사변형은 한 쌍의 대변이 평행하므로 **사다리꼴**입니다.

정리하면 다음과 같이 조건이 더해집니다.

- 사다리꼴 → (다른 한 쌍의 대변도 평행) → 평행사변형
- 평행사변형 → (한 내각이 직각 또는 두 대각선의 길이가 같음) → 직사각형
- 평행사변형 → (이웃한 두 변의 길이가 같음 또는 두 대각선이 수직) → 마름모
- 직사각형 → (이웃한 두 변의 길이가 같음 또는 두 대각선이 수직) → 정사각형
- 마름모 → (한 내각이 직각 또는 두 대각선의 길이가 같음) → 정사각형

## 대각선의 성질

| 사각형 | 대각선의 성질 |
|---|---|
| 평행사변형 | 서로를 이등분 |
| 직사각형 | 서로를 이등분 + 길이가 같음 |
| 마름모 | 서로를 수직이등분 |
| 정사각형 | 서로를 수직이등분 + 길이가 같음 |
| 등변사다리꼴 | 길이가 같음 |

## 왜 그럴까?

**직사각형의 두 대각선은 길이가 같습니다.** 직사각형 $ABCD$에서 $\triangle ABC$와 $\triangle DCB$를 비교하면 $\overline{AB} = \overline{DC}$(평행사변형의 대변), $\angle ABC = \angle DCB = 90^\circ$, $\overline{BC}$는 공통이므로 **SAS 합동**입니다. 따라서 $\overline{AC} = \overline{DB}$입니다.

**마름모의 두 대각선은 수직입니다.** 마름모 $ABCD$의 대각선의 교점을 $O$라 하면, 평행사변형이므로 $\overline{BO} = \overline{DO}$입니다. $\triangle ABO$와 $\triangle ADO$에서 $\overline{AB} = \overline{AD}$, $\overline{BO} = \overline{DO}$, $\overline{AO}$는 공통이므로 **SSS 합동**입니다. 따라서 $\angle AOB = \angle AOD$이고, 두 각의 합이 $180^\circ$이므로 각각 $90^\circ$입니다.

**등변사다리꼴은 평행하지 않은 두 변의 길이가 같습니다.** $\overline{AD} \parallel \overline{BC}$, $\angle B = \angle C$인 등변사다리꼴 $ABCD$에서 점 $D$를 지나 $\overline{AB}$에 평행한 직선이 $\overline{BC}$와 만나는 점을 $E$라 합니다. $\square ABED$는 평행사변형이므로 $\overline{AB} = \overline{DE}$이고, $\angle DEC = \angle B$(동위각) $= \angle C$이므로 $\triangle DEC$는 이등변삼각형입니다. 따라서 $\overline{AB} = \overline{DE} = \overline{DC}$입니다.

## 예시

**예 1.** 평행사변형 $ABCD$에서 $\angle A = 90^\circ$이면 이웃한 두 각의 합이 $180^\circ$이므로 $\angle B = 90^\circ$, 대각끼리 같으므로 $\angle C = \angle D = 90^\circ$입니다. 즉 직사각형입니다.

**예 2.** 마름모의 두 대각선의 길이가 $6\,\text{cm}$, $8\,\text{cm}$이면 대각선이 서로를 수직이등분하므로, 교점에서 나뉜 직각삼각형 하나의 두 변은 $3\,\text{cm}$, $4\,\text{cm}$입니다. 마름모의 넓이는

$$
\frac{1}{2} \times 6 \times 8 = 24\,(\text{cm}^2)
$$

## 자주 하는 실수

- "직사각형은 정사각형이다"라고 하기: 정사각형이 직사각형에 포함되는 것이지, 반대는 아닙니다.
- 마름모의 대각선 길이가 같다고 하기: 길이가 같으려면 정사각형이어야 합니다.

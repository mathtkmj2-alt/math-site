---
title: 삼각형의 무게중심
level: middle
grade: 중2
category: 도형의 닮음
summary: '삼각형의 세 중선은 한 점(무게중심)에서 만나고, 무게중심은 각 중선을 꼭짓점으로부터 2 : 1로 나눕니다. 중점을 연결한 선분의 성질과 닮음으로 정당화합니다.'
formula: '\begin{aligned}&\overline{AG} : \overline{GD} = \overline{BG} : \overline{GE} \\ &= \overline{CG} : \overline{GF} = 2 : 1\end{aligned}'
formulas:
  - name: '무게중심은 중선을 2 : 1로 나눔'
    tex: '\begin{aligned}&\overline{AG} : \overline{GD} = \overline{BG} : \overline{GE} \\ &= \overline{CG} : \overline{GF} = 2 : 1\end{aligned}'
    note: '''$D$, $E$, $F$는 각 변의 중점'''
points:
  - '**중선**: 삼각형의 한 꼭짓점과 그 대변의 중점을 이은 선분'
  - '**무게중심** $G$: 세 중선의 교점. 각 중선을 꼭짓점으로부터 $2 : 1$로 나눔'
  - '세 중선이 나눈 6개의 삼각형의 넓이는 모두 $\frac{1}{6}\triangle ABC$'
order: 234
prerequisites: [middle/midpoint-theorem, middle/triangle-similarity]
---

## 개념

- 삼각형의 한 꼭짓점과 그 대변의 중점을 이은 선분을 **중선**이라고 합니다. 삼각형에는 중선이 3개 있습니다.
- 세 중선이 만나는 점을 **무게중심**이라 하고, 보통 $G$로 나타냅니다. 삼각형 모양의 얇은 판을 이 점 하나로 받치면 균형을 이루기 때문에 붙은 이름입니다.

## 성질

$\triangle ABC$의 세 변 $\overline{BC}$, $\overline{CA}$, $\overline{AB}$의 중점을 각각 $D$, $E$, $F$라 하면

1. 세 중선 $\overline{AD}$, $\overline{BE}$, $\overline{CF}$는 한 점 $G$에서 만납니다.
2. 무게중심은 세 중선의 길이를 각 꼭짓점으로부터 각각 $2 : 1$로 나눕니다.

$$
\overline{AG} : \overline{GD} = \overline{BG} : \overline{GE} = \overline{CG} : \overline{GF} = 2 : 1
$$

## 왜 그럴까?

**1단계.** 두 중선 $\overline{AD}$와 $\overline{BE}$가 만나는 점을 $G$라 하고, $\overline{DE}$를 긋습니다.

**2단계.** $\triangle ABC$에서 $D$, $E$는 두 변 $\overline{BC}$, $\overline{CA}$의 중점이므로, 중점을 연결한 선분의 성질에 따라

$$
\overline{DE} \parallel \overline{AB}, \quad \overline{DE} = \frac{1}{2}\overline{AB}
$$

**3단계.** $\triangle GAB$와 $\triangle GDE$를 비교합니다. $\overline{AB} \parallel \overline{DE}$이므로 엇각의 크기가 같습니다.

$$
\angle GAB = \angle GDE, \quad \angle GBA = \angle GED
$$

따라서 $\triangle GAB \backsim \triangle GDE$ (**AA 닮음**)입니다.

**4단계.** 닮음비는 $\overline{AB} : \overline{DE} = 2 : 1$이므로

$$
\overline{AG} : \overline{GD} = 2 : 1, \quad \overline{BG} : \overline{GE} = 2 : 1
$$

**5단계.** 이번에는 중선 $\overline{AD}$와 $\overline{CF}$가 만나는 점을 $G'$이라 합니다. 1~4단계와 똑같은 방법($\overline{DF}$를 긋고 $\triangle G'AC \backsim \triangle G'DF$)으로 $\overline{AG'} : \overline{G'D} = 2 : 1$을 얻습니다.

**6단계.** $G$와 $G'$은 모두 선분 $\overline{AD}$를 $A$로부터 $2 : 1$로 나누는 점이므로 같은 점입니다. 따라서 세 중선은 한 점 $G$에서 만나고, 각 중선을 $2 : 1$로 나눕니다.

## 무게중심과 넓이

세 중선은 $\triangle ABC$를 넓이가 같은 6개의 삼각형으로 나눕니다.

**1단계.** $\triangle GBD$와 $\triangle GDC$는 높이($G$에서 $\overline{BC}$까지의 거리)가 같고 밑변 $\overline{BD} = \overline{DC}$이므로 넓이가 같습니다. 이 넓이를 $x$라 합니다. 같은 이유로 $\triangle GCE = \triangle GEA = y$, $\triangle GAF = \triangle GFB = z$라 합니다.

**2단계.** $\triangle ABD$와 $\triangle ADC$도 높이가 같고 밑변이 같으므로 넓이가 같습니다.

$$
2z + x = x + 2y, \quad z = y
$$

**3단계.** 같은 방법으로 $\triangle BCE = \triangle BEA$에서 $2x + y = y + 2z$, 즉 $x = z$입니다. 따라서 $x = y = z$이고, 6개의 삼각형의 넓이는 모두 $\dfrac{1}{6}\triangle ABC$입니다.

## 예시

**예 1.** 중선 $\overline{AD}$의 길이가 $9\,\text{cm}$이면

$$
\overline{AG} = 9 \times \frac{2}{3} = 6\,(\text{cm}), \quad \overline{GD} = 3\,(\text{cm})
$$

**예 2.** $\triangle ABC$의 넓이가 $36\,\text{cm}^2$이면 $\triangle GAB$의 넓이는 작은 삼각형 2개이므로

$$
36 \times \frac{2}{6} = 12\,(\text{cm}^2)
$$

## 자주 하는 실수

- 비의 순서를 거꾸로 쓰기: 꼭짓점 쪽이 2, 변 쪽이 1입니다. $\overline{AG} = 2\overline{GD}$
- 무게중심과 외심, 내심 혼동: 무게중심은 **중선**의 교점입니다. 정삼각형에서는 세 점이 모두 일치합니다.

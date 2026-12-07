---
title: 원주각과 중심각의 크기
level: middle
grade: 중3
category: 원의 성질
summary: 원 위의 한 점에서 호의 양 끝을 이은 각이 원주각입니다. 한 호에 대한 원주각의 크기는 그 호에 대한 중심각의 크기의 절반입니다.
formula: '\angle\text{APB} = \frac{1}{2}\angle\text{AOB}'
formulas:
  - name: 원주각과 중심각의 관계
    tex: '\angle\text{APB} = \frac{1}{2}\angle\text{AOB}'
figure: |
  size 230 230
  point O 0 0 n dot
  circle O 2
  point A -1.732 -1.000 sw
  point B 1.732 -1.000 se
  point P -0.518 1.932 n
  seg P-A P-B
  seg O-A O-B
  angle A P B 1
  angle A O B 2
  caption 호 AB에 대한 원주각 ∠APB와 중심각 ∠AOB
points:
  - '**원주각**: 원 O에서 호 AB 위에 있지 않은 원 위의 한 점 P에 대하여 $\angle\text{APB}$를 호 AB에 대한 원주각이라고 함'
  - '**중심각**: 호 AB에 대한 $\angle\text{AOB}$. 한 호에 대한 중심각은 하나, 원주각은 무수히 많음'
order: 660
prerequisites: [middle/isosceles-triangle, middle/triangle-interior-exterior, middle/sector]
---


## 개념

중심이 O인 원에서 호 AB 위에 있지 않은 원 위의 점 P를 잡을 때, $\angle\text{APB}$를 호 AB에 대한 **원주각**이라고 합니다. 또 $\angle\text{AOB}$는 호 AB에 대한 **중심각**입니다.

한 호에 대한 중심각은 하나로 정해지지만, 원주각은 점 P의 위치에 따라 무수히 많습니다. 한 원에서 한 호에 대한 **원주각의 크기는 그 호에 대한 중심각의 크기의 $\dfrac{1}{2}$**입니다.

## 유도 과정 (원주각 = 중심각의 절반)

점 P의 위치에 따라 원의 중심 O가 $\angle\text{APB}$의 **변 위에** 있는 경우, **안쪽**에 있는 경우, **바깥쪽**에 있는 경우로 나누어 증명합니다. 어떤 원주각이든 이 세 경우 중 하나에 속하므로 세 경우를 모두 보이면 됩니다.

### 경우 1. 중심 O가 변 PB 위에 있을 때

**1단계.** 선분 PB가 지름이고, 반지름 OA를 긋습니다. $\angle\text{APB} = x$라고 합니다.

**2단계.** $\overline{\text{OA}} = \overline{\text{OP}}$ (반지름)이므로 삼각형 OAP는 이등변삼각형이고, 두 밑각이 같습니다.

$$
\angle\text{OAP} = \angle\text{OPA} = x
$$

**3단계.** $\angle\text{AOB}$는 삼각형 OAP에서 꼭짓점 O의 외각입니다(점 P, O, B가 한 직선 위에 있으므로). 삼각형의 한 외각은 이웃하지 않은 두 내각의 합과 같으므로

$$
\angle\text{AOB} = \angle\text{OAP} + \angle\text{OPA} = 2x
$$

**4단계.** 따라서 $\angle\text{APB} = x = \dfrac{1}{2}\angle\text{AOB}$입니다.

### 경우 2. 중심 O가 각의 안쪽에 있을 때

**1단계.** 점 P에서 중심 O를 지나는 지름 PQ를 긋습니다. 점 Q는 호 AB 위에 있고, 지름 PQ가 $\angle\text{APB}$를 두 각으로 나눕니다.

$$
\angle\text{APB} = \angle\text{APQ} + \angle\text{QPB}
$$

**2단계.** $\angle\text{APQ}$는 호 AQ에 대한 원주각이고, 중심 O가 그 변 PQ 위에 있으므로 경우 1을 쓸 수 있습니다. $\angle\text{QPB}$도 마찬가지입니다.

$$
\angle\text{APQ} = \frac{1}{2}\angle\text{AOQ}, \quad \angle\text{QPB} = \frac{1}{2}\angle\text{QOB}
$$

**3단계.** 두 식을 더하면

$$
\begin{aligned}
\angle\text{APB} &= \frac{1}{2}(\angle\text{AOQ} + \angle\text{QOB}) \\
&= \frac{1}{2}\angle\text{AOB}
\end{aligned}
$$

### 경우 3. 중심 O가 각의 바깥쪽에 있을 때

**1단계.** 이번에도 지름 PQ를 긋습니다. 이때 점 Q는 호 AB 위에 있지 않고, 반직선 PA가 PQ와 PB 사이에 있다고 합시다(반대쪽이면 A와 B의 역할을 바꿉니다). 그러면 $\angle\text{APB}$는 두 각의 **차**입니다.

$$
\angle\text{APB} = \angle\text{QPB} - \angle\text{QPA}
$$

**2단계.** $\angle\text{QPB}$와 $\angle\text{QPA}$는 모두 중심 O가 변 PQ 위에 있는 원주각이므로 경우 1에 의해

$$
\angle\text{QPB} = \frac{1}{2}\angle\text{QOB}, \quad \angle\text{QPA} = \frac{1}{2}\angle\text{QOA}
$$

**3단계.** 빼면

$$
\begin{aligned}
\angle\text{APB} &= \frac{1}{2}(\angle\text{QOB} - \angle\text{QOA}) \\
&= \frac{1}{2}\angle\text{AOB}
\end{aligned}
$$

세 경우 모두 원주각은 중심각의 절반입니다.

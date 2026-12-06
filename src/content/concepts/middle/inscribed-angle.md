---
title: 원주각의 성질
level: middle
grade: 중3
category: 원의 성질
summary: 한 호에 대한 원주각의 크기는 그 호에 대한 중심각의 크기의 절반입니다. 그래서 같은 호에 대한 원주각은 모두 같고, 반원에 대한 원주각은 직각입니다.
formula: '\begin{aligned}&\angle\text{APB} = \frac{1}{2}\angle\text{AOB} \\ &(\text{반원에 대한 원주각}) = 90^\circ\end{aligned}'
formulas:
  - name: 원주각과 중심각의 관계
    tex: '\angle\text{APB} = \frac{1}{2}\angle\text{AOB}'
  - name: 반원에 대한 원주각
    tex: '(\text{반원에 대한 원주각}) = 90^\circ'
points:
  - '**원주각**: 호 AB 위에 있지 않은 원 위의 점 P에 대한 $\angle\text{APB}$'
  - '**중심각**: $\angle\text{AOB}$'
  - '한 호에 대한 원주각의 크기는 점 P의 위치와 관계없이 모두 같음'
order: 428
prerequisites: [middle/isosceles-triangle, middle/polygon-angle-sum, middle/sector]
---

## 개념

중심이 O인 원에서 호 AB 위에 있지 않은 원 위의 점 P를 잡을 때, $\angle\text{APB}$를 호 AB에 대한 **원주각**이라고 합니다. 또 $\angle\text{AOB}$는 호 AB에 대한 **중심각**입니다.

**원주각의 성질**

1. 한 호에 대한 원주각의 크기는 그 호에 대한 중심각의 크기의 $\dfrac{1}{2}$입니다.
2. 한 호에 대한 원주각의 크기는 점 P의 위치와 관계없이 모두 같습니다.
3. 반원에 대한 원주각의 크기는 $90^\circ$입니다.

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

## 나머지 성질이 나오는 이유

- **성질 2:** 한 호에 대한 중심각은 하나로 정해져 있습니다. 원주각은 모두 그 절반이므로 P가 호 AB 밖의 어디에 있든 크기가 같습니다.
- **성질 3:** 호 AB가 반원이면 선분 AB는 지름이고 중심각 $\angle\text{AOB} = 180^\circ$입니다. 따라서 원주각은 $90^\circ$입니다.

> 참고: 한 원에서 길이가 같은 호에 대한 원주각의 크기는 같고, 원주각의 크기는 호의 길이에 정비례합니다. 중심각이 호의 길이에 정비례하기 때문입니다.

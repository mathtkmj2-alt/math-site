---
title: 점, 선, 면과 각
level: middle
grade: 중1
category: 기본 도형
summary: 도형의 기본 요소인 점, 선, 면과 직선·반직선·선분, 각의 뜻을 정리합니다. 두 직선이 만날 때 생기는 맞꼭지각의 크기가 서로 같은 이유를 설명합니다.
formula: '\begin{aligned}&\angle a = \angle c\ \ (\text{맞꼭지각}) \\ &\overline{AB} = \overline{BA},\ \ \overrightarrow{AB} \neq \overrightarrow{BA}\end{aligned}'
formulas:
  - name: 맞꼭지각
    tex: '\angle a = \angle c'
  - name: 선분과 반직선
    tex: '\overline{AB} = \overline{BA},\ \ \overrightarrow{AB} \neq \overrightarrow{BA}'
points:
  - '**교점**: 선과 선, 선과 면이 만나는 점'
  - '**교선**: 면과 면이 만나는 선'
  - '직선 $\overleftrightarrow{AB}$, 반직선 $\overrightarrow{AB}$(A에서 B 쪽으로), 선분 $\overline{AB}$. 두 점을 지나는 직선은 하나뿐'
  - '**두 점 사이의 거리**: $\overline{AB}$의 길이. **중점** M: $\overline{AM} = \overline{MB} = \frac{1}{2}\overline{AB}$'
  - '**평각** $180^\circ$, **직각** $90^\circ$, **예각** $0^\circ$~$90^\circ$, **둔각** $90^\circ$~$180^\circ$'
  - '**맞꼭지각**: 두 직선이 만날 때 서로 마주 보는 두 각. 크기가 같음'
  - '**수직이등분선**: 중점을 지나고 수직인 직선. **수선의 발** H까지의 $\overline{PH}$가 점과 직선 사이의 거리'
order: 122
prerequisites: [elementary/lines-and-angles, elementary/angle-measure]
---

## 점, 선, 면

- 점이 움직인 자리는 선이 되고, 선이 움직인 자리는 면이 됩니다.
- 선과 선 또는 선과 면이 만나서 생기는 점을 **교점**, 면과 면이 만나서 생기는 선을 **교선**이라고 합니다.
- 평면으로만 둘러싸인 입체도형에서 교점의 개수는 꼭짓점의 개수, 교선의 개수는 모서리의 개수와 같습니다. 예) 직육면체의 교점은 8개, 교선은 12개

## 직선, 반직선, 선분

서로 다른 두 점 A, B에 대하여

- **직선 AB** $\overleftrightarrow{AB}$: 두 점을 지나 양쪽으로 끝없이 뻗은 곧은 선. 두 점을 지나는 직선은 하나뿐입니다.
- **반직선 AB** $\overrightarrow{AB}$: 점 A에서 시작하여 점 B 쪽으로 끝없이 뻗은 선. $\overrightarrow{AB}$와 $\overrightarrow{BA}$는 시작점과 방향이 달라 서로 다릅니다.
- **선분 AB** $\overline{AB}$: 점 A에서 점 B까지의 부분. $\overline{AB} = \overline{BA}$입니다.

두 점 A, B를 잇는 선 중 가장 짧은 것이 선분 AB이고, 그 길이를 **두 점 A, B 사이의 거리**라고 합니다. 선분 AB 위의 점 M이 $\overline{AM} = \overline{MB}$를 만족하면 M을 선분 AB의 **중점**이라고 하며, $\overline{AM} = \dfrac{1}{2}\overline{AB}$입니다.

## 각

한 점 O에서 시작하는 두 반직선 OA, OB로 이루어진 도형을 **각 AOB**라 하고 $\angle AOB$로 씁니다. 각의 크기에 따라

- **평각**: $180^\circ$ (두 반직선이 한 직선을 이룸)
- **직각**: $90^\circ$
- **예각**: $0^\circ$보다 크고 $90^\circ$보다 작은 각
- **둔각**: $90^\circ$보다 크고 $180^\circ$보다 작은 각

## 맞꼭지각

두 직선이 한 점에서 만나면 네 개의 각이 생깁니다. 이 중 서로 마주 보는 두 각을 **맞꼭지각**이라고 합니다.

### 맞꼭지각의 크기가 같은 이유

**1단계.** 두 직선이 점 O에서 만난다고 합니다. 점 O 둘레의 네 각을 차례로 $\angle a$, $\angle b$, $\angle c$, $\angle d$라고 합니다. 그러면 $\angle a$와 $\angle c$, $\angle b$와 $\angle d$가 각각 맞꼭지각입니다.

**2단계.** $\angle a$와 $\angle b$는 한 직선 위에서 이웃하므로 둘을 합치면 평각입니다.

$$
\angle a + \angle b = 180^\circ
$$

**3단계.** $\angle b$와 $\angle c$도 다른 한 직선 위에서 이웃하므로

$$
\angle b + \angle c = 180^\circ
$$

**4단계.** 두 식에서 모두 $180^\circ$에서 $\angle b$를 뺀 것이므로

$$
\angle a = 180^\circ - \angle b = \angle c
$$

같은 방법으로 $\angle b = \angle d$입니다. 따라서 **맞꼭지각의 크기는 서로 같습니다.**

## 수직과 수선

- 두 직선의 교각이 직각일 때 두 직선은 **직교**한다고 하며 $\overleftrightarrow{AB} \perp \overleftrightarrow{CD}$로 씁니다. 이때 한 직선을 다른 직선의 **수선**이라고 합니다.
- 선분 AB의 중점 M을 지나고 AB에 수직인 직선을 선분 AB의 **수직이등분선**이라고 합니다.
- 직선 $l$ 밖의 점 P에서 $l$에 수선을 그었을 때 만나는 점 H를 **수선의 발**이라 하고, 선분 PH의 길이를 **점 P와 직선 $l$ 사이의 거리**라고 합니다.

## 예시

**예 1.** 두 직선이 만나서 생긴 맞꼭지각의 크기가 각각 $(2x + 10)^\circ$, $(3x - 20)^\circ$입니다. 맞꼭지각의 크기는 같으므로

$$
2x + 10 = 3x - 20, \quad x = 30
$$

이 각의 크기는 $70^\circ$이고, 이웃한 각은 $180^\circ - 70^\circ = 110^\circ$입니다.

**예 2.** 한 직선 위에 세 점 A, B, C가 이 순서로 있을 때, 서로 다른 직선은 1개, 선분은 $\overline{AB}$, $\overline{BC}$, $\overline{AC}$의 3개입니다. 반직선은 $\overrightarrow{AB}$, $\overrightarrow{BA}$, $\overrightarrow{BC}$, $\overrightarrow{CB}$의 4개입니다. $\overrightarrow{AB}$와 $\overrightarrow{AC}$는 시작점과 방향이 같아 같은 반직선입니다.

## 자주 하는 실수

- $\overrightarrow{AB}$와 $\overrightarrow{BA}$를 같은 반직선으로 생각하면 틀립니다.
- 맞꼭지각과 이웃한 각을 혼동하지 않습니다. 이웃한 두 각은 같은 것이 아니라 합이 $180^\circ$입니다.

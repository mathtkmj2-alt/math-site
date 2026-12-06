---
title: 다각형의 내각과 외각의 합
level: middle
grade: 중1
category: 평면도형의 성질
summary: n각형의 내각의 크기의 합은 180°×(n−2)이고, 외각의 크기의 합은 n에 관계없이 항상 360°입니다. 다각형을 삼각형으로 나누어 설명합니다.
formula: '\begin{aligned}&\text{내각의 합: } 180^\circ \times (n-2) \\ &\text{외각의 합: } 360^\circ \\ &\text{정}n\text{각형의 한 내각: } \dfrac{180^\circ \times (n-2)}{n} \\ &\text{정}n\text{각형의 한 외각: } \dfrac{360^\circ}{n}\end{aligned}'
formulas:
  - name: 삼각형의 세 내각의 합
    tex: '\angle A + \angle B + \angle C = 180^\circ'
  - name: 다각형의 내각의 합
    tex: '180^\circ \times (n-2)'
  - name: 다각형의 외각의 합
    tex: '360^\circ'
  - name: '정$n$각형의 한 내각의 크기'
    tex: '\dfrac{180^\circ \times (n-2)}{n}'
  - name: '정$n$각형의 한 외각의 크기'
    tex: '\dfrac{360^\circ}{n}'
points:
  - '**내각**: 이웃한 두 변이 이루는 안쪽의 각'
  - '**외각**: 한 변과 이웃한 변의 연장선이 이루는 각'
  - '한 꼭짓점에서 (내각) + (외각) $= 180^\circ$'
  - '삼각형의 한 외각의 크기는 그와 이웃하지 않는 두 내각의 크기의 합'
order: 231
prerequisites: [middle/diagonal-count, middle/parallel-lines, elementary/triangle-angle-sum]
---

## 공식

다각형에서 이웃한 두 변이 이루는 안쪽의 각을 **내각**, 한 변과 그 이웃한 변의 연장선이 이루는 각을 **외각**이라고 합니다. 한 꼭짓점에서 내각과 외각의 합은 $180^\circ$입니다.

$n$각형에서

- 내각의 크기의 합: $180^\circ \times (n - 2)$
- 외각의 크기의 합: $360^\circ$
- 정$n$각형의 한 내각의 크기: $\dfrac{180^\circ \times (n-2)}{n}$
- 정$n$각형의 한 외각의 크기: $\dfrac{360^\circ}{n}$

## 먼저: 삼각형의 내각과 외각

꼭짓점 A를 지나고 변 BC에 평행한 직선 DE를 그으면 엇각끼리 크기가 같으므로 $\angle DAB = \angle B$, $\angle EAC = \angle C$입니다. 세 각 $\angle DAB$, $\angle BAC$, $\angle EAC$가 한 직선 위에 모이므로

$$
\angle A + \angle B + \angle C = 180^\circ
$$

```figure
point A 3 3.2 n
point B 0 0 sw
point C 6 0 se
point D -0.6 3.2 w
point E 6.6 3.2 e
poly A-B-C
seg D-E
para D-A B-C
angle B A D 1
angle A B C 1
angle C A E 2
angle B C A 2
```

삼각형 ABC에서 변 BC의 연장선 위에 점 D를 잡으면 $\angle ACD$는 $\angle C$의 외각입니다.

$$
\begin{aligned}
\angle A + \angle B + \angle ACB &= 180^\circ \\
\angle ACD + \angle ACB &= 180^\circ
\end{aligned}
$$

두 식을 비교하면 $\angle ACD = \angle A + \angle B$입니다. 즉 **삼각형의 한 외각의 크기는 그와 이웃하지 않는 두 내각의 크기의 합**과 같습니다.

## 유도 과정: 내각의 합

**1단계.** (중학교에서는 오목한 부분이 없는 다각형을 다룹니다.) $n$각형의 한 꼭짓점에서 대각선을 모두 긋습니다. 대각선은 $n - 3$개이고, 이 대각선들은 $n$각형을 $n - 2$개의 삼각형으로 나눕니다. (대각선이 하나 늘 때마다 조각이 하나씩 늘어서 $1 + (n - 3) = n - 2$개가 됩니다.)

**2단계.** 나누어진 삼각형들의 내각을 모두 모으면 정확히 $n$각형의 내각들을 채웁니다. 삼각형의 각들이 다각형의 꼭짓점에 모여 있고, 다른 곳에는 각이 생기지 않기 때문입니다.

**3단계.** 삼각형 하나의 내각의 합이 $180^\circ$이므로

$$
(\text{내각의 합}) = 180^\circ \times (n - 2)
$$

**다른 방법.** $n$각형 내부의 한 점 P를 각 꼭짓점과 이으면 삼각형이 $n$개 생깁니다. 내각의 합은 $180^\circ \times n$이지만, 여기에는 점 P에 모인 각 $360^\circ$가 포함되어 있으므로 빼 줍니다.

$$
180^\circ \times n - 360^\circ = 180^\circ \times (n - 2)
$$

## 유도 과정: 외각의 합

**1단계.** 각 꼭짓점에서 내각과 외각의 합은 $180^\circ$입니다. 꼭짓점이 $n$개이므로

$$
(\text{내각의 합}) + (\text{외각의 합}) = 180^\circ \times n
$$

**2단계.** 내각의 합 $180^\circ \times (n-2) = 180^\circ \times n - 360^\circ$를 빼면

$$
(\text{외각의 합}) = 360^\circ
$$

**직관적으로 보기.** 다각형의 변을 따라 한 바퀴 걸어가면 꼭짓점마다 외각만큼 방향을 틀게 됩니다. 출발점으로 돌아오면 정확히 한 바퀴($360^\circ$)를 돈 것이므로 외각의 합은 변의 개수와 상관없이 $360^\circ$입니다.

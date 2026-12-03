---
title: 평행선의 성질
level: middle
grade: 중1
category: 기본 도형
summary: 두 직선이 다른 한 직선과 만날 때 생기는 동위각과 엇각을 알아봅니다. 두 직선이 평행하면 동위각과 엇각의 크기가 각각 같고, 그 역도 성립합니다.
formula: 'l \parallel m \Leftrightarrow \text{동위각(엇각)의 크기가 같다}'
formulas:
  - name: 평행선의 성질
    tex: 'l \parallel m \Leftrightarrow \text{동위각(엇각)의 크기가 같다}'
  - name: 삼각형의 세 내각의 합
    tex: '\angle A + \angle B + \angle C = 180^\circ'
points:
  - '**동위각**: 두 직선이 다른 한 직선과 만날 때 같은 위치에 있는 두 각'
  - '**엇각**: 두 직선 사이에 있으면서 다른 한 직선의 서로 반대쪽에 있는 두 각'
  - '두 직선이 평행하면 동위각, 엇각의 크기가 각각 같고, 역으로 같으면 평행'
order: 126
prerequisites: [middle/points-lines-planes, elementary/perpendicular-parallel]
---

## 동위각과 엇각

한 평면 위에서 두 직선 $l$, $m$이 다른 한 직선 $n$과 만나는 상황을 생각합니다. $l$이 위쪽, $m$이 아래쪽에 있고, $n$은 $l$과 점 P에서, $m$과 점 Q에서 만납니다.

- 점 P 둘레의 네 각을 오른쪽 위부터 시계 반대 방향으로 $\angle a$(오른쪽 위), $\angle b$(왼쪽 위), $\angle c$(왼쪽 아래), $\angle d$(오른쪽 아래)라고 합니다.
- 점 Q 둘레의 네 각도 같은 방식으로 $\angle e$, $\angle f$, $\angle g$, $\angle h$라고 합니다.

**동위각**은 같은 위치에 있는 두 각입니다: $\angle a$와 $\angle e$, $\angle b$와 $\angle f$, $\angle c$와 $\angle g$, $\angle d$와 $\angle h$

**엇각**은 두 직선 $l$, $m$ 사이(안쪽)에 있으면서 직선 $n$의 서로 반대쪽에 있는 두 각입니다: $\angle c$와 $\angle e$, $\angle d$와 $\angle f$

## 평행선의 성질

두 직선 $l$, $m$이 평행하면

1. 동위각의 크기는 서로 같습니다.
2. 엇각의 크기는 서로 같습니다.

거꾸로, 동위각 또는 엇각의 크기가 같으면 두 직선 $l$, $m$은 평행합니다.

## 왜 그럴까?

**1단계. 동위각이 같은 이유.** $l \parallel m$이라고 합니다. 직선 $l$을 방향은 그대로 둔 채 직선 $n$을 따라 미끄러뜨려, 점 P가 점 Q에 닿을 때까지 옮깁니다. $l$과 $m$은 방향이 같으므로(평행하므로) 옮긴 $l$은 $m$과 완전히 겹칩니다. 이때 $\angle a$는 모양이 바뀌지 않은 채 $\angle e$ 자리로 가서 겹치므로 $\angle a = \angle e$입니다. 나머지 동위각도 같은 방법으로 같습니다.

> 이 설명은 직관적인 것입니다. 중학교에서는 "평행선에서 동위각의 크기는 같다"를 기본 성질로 받아들이고, 이것으로 다른 성질을 설명합니다.

**2단계. 엇각이 같은 이유.** $\angle c$와 $\angle e$가 같음을 보입니다.

- $\angle c$와 $\angle a$는 맞꼭지각이므로 $\angle c = \angle a$
- $\angle a$와 $\angle e$는 동위각이므로 $\angle a = \angle e$

따라서 $\angle c = \angle e$입니다. $\angle d = \angle f$도 같은 방법($\angle d = \angle b = \angle f$)으로 보일 수 있습니다.

**3단계. 거꾸로도 성립하는 이유.** 동위각 $\angle a$와 $\angle e$가 같다고 합시다. 점 Q를 지나 $l$에 평행한 직선을 그을 수 있고, 1단계에 의해 그 직선이 $n$과 이루는 동위각도 $\angle a$와 같습니다. 점 Q에서 직선 $n$과 같은 크기의 각을 같은 쪽에 이루는 직선은 하나뿐이므로, 그 직선은 $m$과 일치합니다. 즉 $m$은 $l$과 평행합니다.

## 활용: 삼각형의 세 내각의 합

삼각형 ABC에서 꼭짓점 A를 지나고 변 BC에 평행한 직선 DE를 긋습니다(D는 B 쪽, E는 C 쪽).

- $\angle DAB$와 $\angle B$는 엇각이므로 같습니다.
- $\angle EAC$와 $\angle C$는 엇각이므로 같습니다.
- 점 A에서 $\angle DAB$, $\angle BAC$, $\angle EAC$가 한 직선 위에 모이므로 합은 $180^\circ$입니다.

따라서

$$
\angle A + \angle B + \angle C = 180^\circ
$$

## 예시

**예 1.** $l \parallel m$이고 $\angle a = 65^\circ$이면 동위각 $\angle e = 65^\circ$, 엇각 $\angle c = 65^\circ$, $\angle b = 180^\circ - 65^\circ = 115^\circ$입니다.

**예 2. 꺾인 선.** 평행한 두 직선 $l$(위), $m$(아래) 사이에 점 P가 있습니다. $l$ 위의 점 A와 P를 잇는 선분이 $l$과 $40^\circ$를 이루고, $m$ 위의 점 B와 P를 잇는 선분이 $m$과 $30^\circ$를 이룹니다. A와 B는 모두 P보다 왼쪽에 있고, 두 각은 모두 A, B에서 오른쪽(P 쪽)으로 벌어진 각입니다. 즉 선분 AP, PB가 ">" 모양으로 꺾여 있습니다. 점 P를 지나고 $l$에 평행한 직선을 그으면, 이 직선은 $m$과도 평행합니다.

- 위쪽 각: $l$과 엇각이므로 $40^\circ$
- 아래쪽 각: $m$과 엇각이므로 $30^\circ$

따라서 $\angle APB = 40^\circ + 30^\circ = 70^\circ$입니다.

## 자주 하는 실수

- 평행하지 않은 두 직선에서도 동위각, 엇각이라는 **이름**은 쓸 수 있습니다. 다만 크기가 같다는 성질은 평행할 때만 성립합니다.
- 엇각은 두 직선의 **안쪽**에 있는 각입니다. 바깥쪽의 두 각($\angle b$와 $\angle h$)은 엇각이라고 하지 않습니다.

> 참고: $l \parallel m$일 때 같은 쪽에 있는 안쪽 두 각, 예를 들어 $\angle d$와 $\angle e$의 합은 $180^\circ$입니다. $\angle d + \angle a = 180^\circ$이고 $\angle a = \angle e$이기 때문입니다.

---
title: 동위각과 엇각
level: middle
grade: 중1
category: 기본 도형
summary: 한 평면 위에서 두 직선 l, m이 다른 한 직선 n과 만나 생기는 8개의 각 중에서, 같은 위치에 있는 두 각을 동위각, 두 직선 사이에서 엇갈린 위치에 있는 두 각을 엇각이라고 합니다.
formula: '\begin{aligned}&\text{동위각: } \angle a \text{와 } \angle e,\ \angle b \text{와 } \angle f,\ \cdots \\ &\text{엇각: } \angle c \text{와 } \angle e,\ \angle d \text{와 } \angle f\end{aligned}'
formulas:
  - name: 동위각 (4쌍)
    tex: '\begin{aligned}&\angle a \text{와 } \angle e,\ \ \angle b \text{와 } \angle f \\ &\angle c \text{와 } \angle g,\ \ \angle d \text{와 } \angle h\end{aligned}'
  - name: 엇각 (2쌍)
    tex: '\angle c \text{와 } \angle e,\ \ \angle d \text{와 } \angle f'
  - name: 동측내각 (2쌍)
    tex: '\angle c \text{와 } \angle f,\ \ \angle d \text{와 } \angle e'
points:
  - '**동위각**: 두 직선이 다른 한 직선과 만나서 생기는 각 중 **같은 위치**에 있는 두 각'
  - '**엇각**: 두 직선 $l$, $m$ **사이**에 있으면서 직선 $n$의 서로 반대쪽(엇갈린 위치)에 있는 두 각'
  - '엇각은 두 직선 사이에 있는 각끼리만 생기므로 $\angle a$, $\angle b$, $\angle g$, $\angle h$에는 엇각이 없음'
  - '**동측내각**: 두 직선 사이에 있으면서 직선 $n$의 같은 쪽에 있는 두 각'
  - '두 직선 $l$, $m$이 평행하지 않아도 동위각, 엇각은 정해짐'
order: 210
figure: |
  caption 두 직선 l, m이 직선 n과 만나서 생기는 8개의 각
  size 300 230
  point L1 0 2.5 -
  point L2 7 2.5 -
  point M1 0 0.716 -
  point M2 7 0.156 -
  point N1 1.5 -1.5 -
  point N2 4.5 3.5 -
  point P 3.9 2.5 -
  point Q 2.7 0.5 -
  seg L1-L2 M1-M2 N1-N2
  angle L2 P N2 1 "a"
  angle N2 P L1 1 "b"
  angle L1 P N1 1 "c"
  angle N1 P L2 1 "d"
  angle M2 Q P 1 "e"
  angle P Q M1 1 "f"
  angle M1 Q N1 1 "g"
  angle N1 Q M2 1 "h"
  text 7.3 2.5 "l"
  text 7.3 0.156 "m"
  text 4.75 3.6 "n"
prerequisites: [middle/vertical-angles, middle/relative-positions]
---

## 개념

맨 위 그림에서 직선 $n$이 직선 $l$과 만나는 점 둘레의 각을 오른쪽 위부터 시계 반대 방향으로 $\angle a$, $\angle b$, $\angle c$, $\angle d$, 직선 $m$과 만나는 점 둘레의 각을 같은 방식으로 $\angle e$, $\angle f$, $\angle g$, $\angle h$라고 했습니다.

- **동위각**: 각 교점에서 같은 자리(오른쪽 위끼리, 왼쪽 위끼리, …)에 있는 두 각
- **엇각**: 두 직선 사이의 네 각 $\angle c$, $\angle d$, $\angle e$, $\angle f$ 중에서 $n$의 반대쪽에 있는 두 각
- **동측내각**: 두 직선 사이의 네 각 중에서 $n$의 같은 쪽에 있는 두 각

동위각·엇각은 위치로 정한 이름일 뿐이므로 크기가 같다는 보장은 없습니다. 두 직선이 평행할 때 크기가 같아집니다. → [평행선의 성질](../parallel-lines/)

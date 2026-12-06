---
title: 두 직선이 평행하기 위한 조건
level: middle
grade: 중1
category: 기본 도형
summary: 한 평면 위에서 두 직선이 다른 한 직선과 만날 때, 동위각의 크기가 같거나 엇각의 크기가 같으면 두 직선은 평행합니다. 동측내각의 크기의 합이 180°일 때도 평행합니다.
formula: '\begin{aligned}&\angle a = \angle e\ (\text{동위각}) \Rightarrow l \parallel m \\ &\angle c = \angle e\ (\text{엇각}) \Rightarrow l \parallel m\end{aligned}'
formulas:
  - name: 동위각의 크기가 같으면 평행
    tex: '\angle a = \angle e \Rightarrow l \parallel m'
  - name: 엇각의 크기가 같으면 평행
    tex: '\angle c = \angle e \Rightarrow l \parallel m'
  - name: 동측내각의 크기의 합이 180°이면 평행
    tex: '\angle c + \angle f = 180^\circ \Rightarrow l \parallel m'
points:
  - '한 평면 위에서 서로 다른 두 직선 $l$, $m$이 다른 한 직선 $n$과 만날 때의 조건'
  - '평행선의 성질을 거꾸로 한 것: 평행 ⇔ 동위각이 같음 ⇔ 엇각이 같음 ⇔ 동측내각의 합이 $180^\circ$'
order: 212
figure: |
  caption 동위각 또는 엇각이 같으면 l ∥ m
  size 300 220
  point L1 0 2.5 -
  point L2 9 2.5 -
  point M1 0 0.5 -
  point M2 9 0.5 -
  point N1 0.5 -1.5 -
  point N2 3.5 3.5 -
  point P 2.9 2.5 -
  point Q 1.7 0.5 -
  seg L1-L2 M1-M2 N1-N2
  angle L2 P N2 1 "a"
  angle L1 P N1 1 "c"
  angle M2 Q P 1 "e"
  angle P Q M1 2 "f"
  text 9.3 2.5 "l"
  text 9.3 0.5 "m"
  text 3.75 3.6 "n"
prerequisites: [middle/parallel-lines]
---

## 왜 그럴까?

**1단계. 동위각이 같을 때.** $\angle a = \angle e$라고 합니다. 직선 $m$과 직선 $n$의 교점을 지나고 $l$에 평행한 직선을 그으면, 평행선의 성질에 의해 이 직선이 $n$과 이루는 동위각도 $\angle a$입니다. 그런데 그 교점에서 $n$과 같은 쪽으로 크기가 $\angle a$인 각을 이루는 직선은 하나뿐이므로 그 직선은 $m$입니다. 따라서 $l \parallel m$입니다.

**2단계. 엇각이 같을 때.** $\angle c = \angle e$라고 합니다. $\angle a$와 $\angle c$는 맞꼭지각이므로 $\angle a = \angle c = \angle e$, 즉 동위각이 같아 $l \parallel m$입니다.

**3단계. 동측내각의 합이 $180^\circ$일 때.** $\angle c + \angle f = 180^\circ$이고, 평각에서 $\angle e + \angle f = 180^\circ$이므로 $\angle c = \angle e$입니다. 엇각이 같으므로 $l \parallel m$입니다.

이 조건을 이용해 [평행선을 작도](../parallel-line-construction/)할 수 있습니다.

---
title: 평행선의 성질
level: middle
grade: 중1
category: 기본 도형
summary: 한 평면 위에서 평행한 두 직선이 다른 한 직선과 만나면 동위각의 크기와 엇각의 크기가 각각 같고, 동측내각의 크기의 합은 180°입니다.
formula: '\begin{aligned}&l \parallel m \Rightarrow \angle a = \angle e\ (\text{동위각}) \\ &l \parallel m \Rightarrow \angle c = \angle e\ (\text{엇각})\end{aligned}'
formulas:
  - name: 평행선과 동위각
    tex: 'l \parallel m \Rightarrow \angle a = \angle e'
    note: '두 직선이 평행하면 동위각의 크기는 서로 같다'
  - name: 평행선과 엇각
    tex: 'l \parallel m \Rightarrow \angle c = \angle e'
    note: '두 직선이 평행하면 엇각의 크기는 서로 같다'
  - name: 평행선과 동측내각
    tex: 'l \parallel m \Rightarrow \angle c + \angle f = 180^\circ'
    note: '두 직선이 평행하면 동측내각의 크기의 합은 $180^\circ$'
points:
  - '한 평면 위에서 서로 다른 두 직선 $l$, $m$이 다른 한 직선 $n$과 만날 때의 성질'
  - '나머지 동위각($\angle b = \angle f$, $\angle c = \angle g$, $\angle d = \angle h$), 엇각($\angle d = \angle f$), 동측내각($\angle d + \angle e = 180^\circ$)도 같은 성질을 가짐'
order: 211
figure: |
  caption l ∥ m일 때 동위각, 엇각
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
  para L1-L2 M1-M2
  angle L2 P N2 1 "a"
  angle L1 P N1 1 "c"
  angle M2 Q P 1 "e"
  angle P Q M1 2 "f"
  text 9.3 2.5 "l"
  text 9.3 0.5 "m"
  text 3.75 3.6 "n"
prerequisites: [middle/corresponding-alternate-angles]
---

## 개념

맨 위 그림의 각 이름은 [동위각과 엇각](../corresponding-alternate-angles/)과 같습니다. $l \parallel m$이면 호가 1개인 세 각 $\angle a$, $\angle c$, $\angle e$의 크기가 모두 같습니다. 중학교에서는 "평행한 두 직선에서 동위각의 크기는 같다"를 기본 성질로 받아들이고, 나머지 성질을 이것으로 설명합니다.

## 왜 그럴까?

**1단계. 엇각.** $\angle a$와 $\angle c$는 맞꼭지각이므로 $\angle c = \angle a$이고, $l \parallel m$이므로 동위각 $\angle a = \angle e$입니다. 따라서

$$
\angle c = \angle a = \angle e
$$

**2단계. 동측내각.** $\angle e$와 $\angle f$는 직선 $m$ 위에서 이웃하므로 $\angle e + \angle f = 180^\circ$입니다. 1단계에서 $\angle c = \angle e$이므로

$$
\angle c + \angle f = \angle e + \angle f = 180^\circ
$$

거꾸로 동위각·엇각이 같으면 두 직선이 평행하다는 판정은 [두 직선이 평행하기 위한 조건](../parallel-conditions/)에 있습니다.

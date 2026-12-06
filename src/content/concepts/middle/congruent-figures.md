---
title: 도형의 합동
level: middle
grade: 중1
category: 기본 도형
summary: 한 도형을 모양이나 크기를 바꾸지 않고 옮겨서 다른 도형에 완전히 포갤 수 있으면 두 도형은 합동입니다. 합동인 두 도형은 대응변의 길이와 대응각의 크기가 각각 같습니다.
formula: '\triangle ABC \equiv \triangle DEF'
formulas:
  - name: 합동의 기호
    tex: '\triangle ABC \equiv \triangle DEF'
    note: '대응하는 꼭짓점의 순서대로 씀 (A와 D, B와 E, C와 F)'
  - name: 합동인 도형의 성질 ① 대응변의 길이는 서로 같다
    tex: '\overline{AB} = \overline{DE},\ \ \overline{BC} = \overline{EF},\ \ \overline{CA} = \overline{FD}'
  - name: 합동인 도형의 성질 ② 대응각의 크기는 서로 같다
    tex: '\angle A = \angle D,\ \ \angle B = \angle E,\ \ \angle C = \angle F'
points:
  - '**합동**: 한 도형을 모양이나 크기를 바꾸지 않고 옮겨서 다른 도형에 완전히 포갤 수 있는 관계. 두 도형 $P$, $Q$가 합동이면 $P \equiv Q$'
  - '**대응**: 합동인 두 도형에서 서로 포개어지는 꼭짓점과 꼭짓점, 변과 변, 각과 각'
  - '**대응점**: 서로 포개어지는 점 / **대응변**: 서로 포개어지는 변 / **대응각**: 서로 포개어지는 각'
  - '$\triangle ABC = \triangle DEF$는 두 삼각형의 **넓이가 같다**는 뜻이고, $\triangle ABC \equiv \triangle DEF$는 **합동**이라는 뜻'
order: 219
figure: |
  caption △ABC ≡ △DEF
  size 320 150
  point B 0 0 sw
  point C 4 0 se
  point A 1.2 2.6 n
  point E 5.5 0 sw
  point F 9.5 0 se
  point D 6.7 2.6 n
  fill A-B-C 1
  fill D-E-F 2
  poly A-B-C
  poly D-E-F
  ticks 1 A-B D-E
  ticks 2 B-C E-F
  ticks 3 C-A F-D
  angle C B A 1
  angle F E D 1
  angle A C B 2
  angle D F E 2
  angle B A C 3
  angle E D F 3
prerequisites: [elementary/congruence-symmetry]
---

## 개념

맨 위 그림의 $\triangle ABC$를 오른쪽으로 옮기면 $\triangle DEF$에 꼭 맞게 포개어집니다. 이때 A는 D에, B는 E에, C는 F에 포개어지므로 $\triangle ABC \equiv \triangle DEF$로 씁니다. 꼭짓점의 순서를 바꾸어 $\triangle ABC \equiv \triangle EDF$처럼 쓰면 대응이 틀리므로 안 됩니다.

포개어지는 변끼리, 각끼리는 완전히 겹치므로 대응변의 길이와 대응각의 크기가 각각 같습니다. 그림에서 같은 개수의 눈금(변)과 같은 개수의 호(각)가 서로 대응합니다.


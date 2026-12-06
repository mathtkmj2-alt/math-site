---
title: 절댓값
level: middle
grade: 중1
category: 정수와 유리수
summary: 수직선 위에서 어떤 수를 나타내는 점과 원점 사이의 거리를 그 수의 절댓값이라 하고 |a|로 나타냅니다. 절댓값은 그 수에서 부호를 떼어 낸 수와 같습니다.
formula: '|+a| = |-a| = a\ \ (a > 0),\quad |0| = 0'
formulas:
  - name: 절댓값의 기호
    tex: '|a|'
    note: '수 $a$를 나타내는 점과 원점 사이의 거리'
  - name: 양수와 음수의 절댓값
    tex: '|+a| = |-a| = a'
    note: '$a > 0$. 부호를 떼어 낸 수'
  - name: 0의 절댓값
    tex: '|0| = 0'
  - name: 절댓값이 $a$인 수
    tex: '|x| = a \;\Rightarrow\; x = +a \text{ 또는 } x = -a'
    note: '$a > 0$이면 2개, $a = 0$이면 0 하나뿐'
points:
  - '**절댓값**: 수직선 위에서 어떤 수를 나타내는 점과 원점 사이의 거리'
  - '절댓값은 거리이므로 **항상 0 또는 양수**'
  - '0의 절댓값은 0이고, **절댓값이 가장 작은 수는 0**'
  - '원점에서 멀리 떨어질수록 절댓값이 큼'
  - '$a > 0$일 때 $a$의 절댓값은 $|a| = a$ 하나이지만, 절댓값이 $a$인 수는 $+a$, $-a$ **2개**'
order: 117
figure: |
  caption |-3| = |+3| = 3
  size 320 130
  point L -4.6 0 -
  point R 4.6 0 -
  seg L-R
  point M4 -4 0 s dot "-4"
  point M3 -3 0 s dot "-3"
  point M2 -2 0 s dot "-2"
  point M1 -1 0 s dot "-1"
  point O 0 0 s dot "0"
  point P1 1 0 s dot "+1"
  point P2 2 0 s dot "+2"
  point P3 3 0 s dot "+3"
  point P4 4 0 s dot "+4"
  thick M3-O O-P3
  text -1.5 0.7 "거리 3"
  text 1.5 0.7 "거리 3"
  point E1 -4.6 1.2 -
  point E2 4.6 -0.5 -
prerequisites: [middle/number-line]
---

## 개념

수직선 위에서 어떤 수를 나타내는 점과 원점 사이의 거리를 그 수의 **절댓값**이라 하고, 기호 $|\ \ |$를 써서 나타냅니다.

$$
\left|+\dfrac{7}{2}\right| = \dfrac{7}{2},\qquad \left|-\dfrac{7}{2}\right| = \dfrac{7}{2},\qquad |0| = 0
$$

거리는 방향과 상관이 없으므로, 양수와 음수의 절댓값은 그 수에서 **부호를 떼어 낸 수**와 같습니다.

## 성질이 나오는 까닭

- 거리는 음수가 될 수 없으므로 절댓값은 항상 0 이상이고, 0은 원점 자신이므로 절댓값이 0입니다.
- 원점에서 오른쪽으로 $a$만큼, 왼쪽으로 $a$만큼 떨어진 점이 하나씩 있으므로, 절댓값이 $a\ (a>0)$인 수는 $+a$와 $-a$ 두 개입니다.

절댓값을 이용한 크기 비교는 [수의 대소 관계](../number-comparison/)에 있습니다.

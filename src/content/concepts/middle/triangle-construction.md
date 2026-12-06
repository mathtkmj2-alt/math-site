---
title: 삼각형의 작도
level: middle
grade: 중1
category: 기본 도형
summary: 세 변의 길이, 두 변의 길이와 그 끼인각의 크기, 한 변의 길이와 그 양 끝 각의 크기 중 하나가 주어지면 길이가 같은 선분의 작도와 크기가 같은 각의 작도를 이용해 삼각형을 하나로 작도할 수 있습니다.
formula: '\begin{aligned}&a,\ b,\ c \\ &a,\ c,\ \angle B \\ &a,\ \angle B,\ \angle C\end{aligned}'
formulas:
  - name: 세 변의 길이가 주어질 때
    tex: 'a,\ b,\ c'
    note: '(가장 긴 변의 길이) < (나머지 두 변의 길이의 합)'
  - name: 두 변의 길이와 그 끼인각의 크기가 주어질 때
    tex: 'a,\ c,\ \angle B'
    note: '$0^\circ < \angle B < 180^\circ$'
  - name: 한 변의 길이와 그 양 끝 각의 크기가 주어질 때
    tex: 'a,\ \angle B,\ \angle C'
    note: '$\angle B + \angle C < 180^\circ$'
points:
  - '$\triangle ABC$에서 $\overline{BC} = a$, $\overline{CA} = b$, $\overline{AB} = c$'
  - '길이가 같은 선분의 작도와 크기가 같은 각의 작도를 이용함'
order: 217
figure: |
  caption 세 변의 길이가 주어질 때: 두 원의 교점이 A
  size 300 240
  point B 0 0 sw
  point C 5 0 se
  point A 1.5 2.5 n
  poly A-B-C
  circle B through A dash
  circle C through A dash
  label B-C "a"
  label C-A "b"
  label A-B "c"
prerequisites: [middle/triangle-inequality, middle/angle-copy-construction]
---

## 세 변의 길이가 주어질 때

1. 직선 $l$을 긋고, 그 위에 길이가 $a$인 $\overline{BC}$를 작도합니다.
2. 점 B를 중심으로 반지름이 $c$인 원, 점 C를 중심으로 반지름이 $b$인 원을 그려 두 원의 교점을 A라고 합니다(맨 위 그림).
3. A와 B, A와 C를 이으면 $\triangle ABC$입니다.

## 두 변의 길이와 그 끼인각의 크기가 주어질 때

```figure
caption ∠B를 먼저 작도하고 두 변 위에 a, c를 옮긴다
size 280 180
point B 0 0 sw
point Q 7 0 e
point P 2.75 4.763 n
point C 6 0 s dot
point A 2 3.464 nw dot
seg B-Q B-P
dash A-C
angle Q B P 1
label B-C "a"
label A-B "c"
```

1. $\angle B$와 크기가 같은 $\angle PBQ$를 작도합니다.
2. 점 B를 중심으로 반지름이 $a$인 원을 그려 $\overrightarrow{BQ}$와 만나는 점을 C라고 합니다.
3. 점 B를 중심으로 반지름이 $c$인 원을 그려 $\overrightarrow{BP}$와 만나는 점을 A라고 합니다.
4. A와 C를 이으면 $\triangle ABC$입니다.

## 한 변의 길이와 그 양 끝 각의 크기가 주어질 때

```figure
caption 양 끝 각을 작도해 두 반직선의 교점이 A
size 280 200
point B 0 0 sw
point C 6 0 se
point A 2.196 3.804 w
point P 2.6 4.503 n
point R 1.642 4.358 n "Q"
seg B-C B-P C-R
angle C B A 1
angle A C B 2
label B-C "a"
```

1. 직선 $l$을 긋고, 그 위에 길이가 $a$인 $\overline{BC}$를 작도합니다.
2. 점 B에서 $\overrightarrow{BC}$를 한 변으로 하여 $\angle B$와 크기가 같은 $\angle PBC$를 작도합니다.
3. 점 C에서 $\overrightarrow{CB}$를 한 변으로 하여 $\angle C$와 크기가 같은 $\angle QCB$를 작도합니다.
4. $\overrightarrow{BP}$와 $\overrightarrow{CQ}$의 교점을 A라고 하면 $\triangle ABC$입니다.

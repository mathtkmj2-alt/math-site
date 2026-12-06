---
title: 점, 선, 면
level: middle
grade: 중1
category: 기본 도형
summary: 점, 선, 면은 도형의 기본 요소입니다. 선과 선 또는 선과 면이 만나 생기는 점이 교점, 면과 면이 만나 생기는 선이 교선이며, 서로 다른 두 점을 지나는 직선은 오직 하나뿐입니다.
formula: '\begin{aligned}&(\text{교점의 개수}) = (\text{꼭짓점의 개수}) \\ &(\text{교선의 개수}) = (\text{모서리의 개수})\end{aligned}'
formulas:
  - name: 교점의 개수
    tex: '(\text{교점의 개수}) = (\text{꼭짓점의 개수})'
    note: '평면으로만 둘러싸인 입체도형'
  - name: 교선의 개수
    tex: '(\text{교선의 개수}) = (\text{모서리의 개수})'
    note: '평면으로만 둘러싸인 입체도형'
points:
  - '**도형의 기본 요소**: 점, 선, 면. 점이 움직인 자리는 선, 선이 움직인 자리는 면이 됨'
  - '**평면도형**: 한 평면 위에 있는 도형 / **입체도형**: 한 평면 위에 있지 않은 도형'
  - '**교점**: 선과 선 또는 선과 면이 만나서 생기는 점'
  - '**교선**: 면과 면이 만나서 생기는 선 (직선일 수도, 곡선일 수도 있음)'
  - '한 점을 지나는 직선은 무수히 많지만, **서로 다른 두 점을 지나는 직선은 오직 하나**'
  - '점은 대문자 $A, B, C, \cdots$, 선은 소문자 $l, m, n, \cdots$, 평면은 대문자 $P, Q, R, \cdots$로 나타냄'
order: 200
figure: |
  caption 직육면체의 교점(꼭짓점)과 교선(모서리)
  point E 0 0 -
  point F 4 0 - dot
  point G 5.6 1.2 -
  point H 1.6 1.2 -
  point A 0 2.5 -
  point B 4 2.5 -
  point C 5.6 3.7 -
  point D 1.6 3.7 -
  poly A-B-C-D
  seg A-E B-F C-G E-F F-G
  dash H-E H-G H-D
  thick C-G
  text 4 -0.5 "교점"
  text 6.4 2.45 "교선"
prerequisites: [elementary/cuboid]
---

## 개념

- 점은 크기 없이 위치만 나타냅니다. 점이 움직이면 선, 선이 움직이면 면이 됩니다.
- 직육면체나 각뿔처럼 **평면으로만** 둘러싸인 입체도형도 있고, 원기둥·원뿔처럼 평면과 곡면으로, 구처럼 곡면으로만 둘러싸인 입체도형도 있습니다.
- 평면으로만 둘러싸인 입체도형에서는 교점이 곧 꼭짓점이고 교선이 곧 모서리입니다. 예를 들어 삼각기둥은 교점이 6개, 교선이 9개입니다.

## 직선이 하나로 정해지는 경우

```figure
caption 두 점을 지나는 직선은 하나뿐
size 300 140
point A 1 1 - dot
point P1 0 0 -
point P2 2 2 -
point P3 0 1 -
point P4 2 1 -
point P5 0.45 2 -
point P6 1.55 0 -
point P7 0 1.55 -
point P8 2 0.45 -
point S 4 0.5 nw dot "A"
point T 6 1.5 se dot "B"
seg P1-P2 P3-P4 P5-P6 P7-P8
line S-T 0.35
text 1 -0.5 "한 점 A"
text 5 -0.5 "서로 다른 두 점"
```

그림 왼쪽처럼 한 점 A만 정하면 A를 지나는 직선의 방향을 마음대로 돌릴 수 있으므로 직선이 무수히 많습니다. 점 B를 하나 더 정하면 방향이 A에서 B 쪽으로 고정되므로 두 점을 모두 지나는 직선은 하나뿐입니다.

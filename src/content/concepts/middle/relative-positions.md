---
title: 점과 직선, 평면에서 두 직선의 위치 관계
level: middle
grade: 중1
category: 기본 도형
summary: 점은 직선(평면) 위에 있거나 있지 않습니다. 한 평면 위의 두 직선은 한 점에서 만나거나, 평행하거나(l∥m), 일치하는 세 가지 위치 관계 중 하나입니다.
formula: 'l \parallel m'
formulas:
  - name: 두 직선의 평행
    tex: 'l \parallel m'
    note: '한 평면 위의 두 직선 $l$, $m$이 만나지 않을 때'
  - name: 평면에서 두 직선의 위치 관계 (3가지)
    tex: '\text{한 점에서 만남},\ \ \text{평행},\ \ \text{일치}'
    note: '교점이 각각 1개, 없음, 무수히 많음'
points:
  - '**점과 직선**: 점 A는 직선 $l$ 위에 있다(직선 $l$이 점 A를 지난다) / 점 B는 직선 $l$ 위에 있지 않다(점 B는 직선 $l$ 밖에 있다)'
  - '**점과 평면**: 점 A는 평면 $P$ 위에 있다(평면 $P$가 점 A를 포함한다) / 점 B는 평면 $P$ 위에 있지 않다'
  - '두 직선이 일치하면 한 직선으로 봄'
order: 206
figure: |
  caption 평면에서 두 직선의 위치 관계
  size 340 140
  point L1 0 0 -
  point L2 2.4 1.6 -
  point M1 0 1.6 -
  point M2 2.4 0 -
  seg L1-L2 M1-M2
  text 2.65 1.75 "l"
  text 2.65 -0.1 "m"
  point N1 3.4 1.3 -
  point N2 5.8 1.3 -
  point K1 3.4 0.3 -
  point K2 5.8 0.3 -
  seg N1-N2 K1-K2
  para N1-N2 K1-K2
  text 6.05 1.3 "l"
  text 6.05 0.3 "m"
  point E1 6.9 0.8 -
  point E2 9.3 0.8 -
  seg E1-E2
  text 8.1 1.15 "l = m"
  point Z 1.2 -0.9 -
  text 1.2 -0.65 "한 점에서 만남"
  text 4.6 -0.65 "평행 (l ∥ m)"
  text 8.1 -0.65 "일치"
prerequisites: [middle/points-lines-planes, elementary/perpendicular-parallel]
---

## 점과 직선, 점과 평면

```figure
caption 점과 직선, 점과 평면의 위치 관계
size 320 150
point P1 0 0 -
point P2 3.6 0 -
point A 1.2 0 s dot
point B 2.6 1.2 n dot
seg P1-P2
text 3.8 0.25 "l"
point Q1 4.6 -0.4 -
point Q2 8 -0.4 -
point Q3 9 0.9 -
point Q4 5.6 0.9 -
poly Q1-Q2-Q3-Q4
point C 6.6 0.25 s dot "A"
point D 7.4 2 n dot "B"
text 5.2 -0.15 "P"
```

- 왼쪽: 점 A는 직선 $l$ 위에 있고, 점 B는 직선 $l$ 위에 있지 않습니다.
- 오른쪽: 점 A는 평면 $P$ 위에 있고, 점 B는 평면 $P$ 위에 있지 않습니다.

## 평면에서 두 직선

한 평면 위의 두 직선은 맨 위 그림의 세 경우 중 하나입니다.

1. **한 점에서 만난다**: 교점이 1개
2. **평행하다**: 교점이 없음. $l \parallel m$으로 씀
3. **일치한다**: 교점이 무수히 많음. 이때는 한 직선으로 봅니다.

공간에서는 이 셋 말고 꼬인 위치가 더 생깁니다. → [공간에서 두 직선의 위치 관계](../skew-lines/)

---
title: 공간에서 두 직선의 위치 관계
level: middle
grade: 중1
category: 기본 도형
summary: 공간에서 두 직선은 한 점에서 만나거나, 평행하거나, 일치하거나, 꼬인 위치에 있습니다. 꼬인 위치는 만나지도 평행하지도 않은 관계로, 두 직선이 한 평면 위에 있지 않습니다.
formula: '\begin{aligned}&\text{한 점에서 만남},\ \ \text{평행},\ \ \text{일치} \\ &\text{꼬인 위치}\end{aligned}'
formulas:
  - name: 공간에서 두 직선의 위치 관계 (4가지)
    tex: '\begin{aligned}&\text{한 점에서 만남},\ \ \text{평행},\ \ \text{일치} \\ &\text{꼬인 위치}\end{aligned}'
  - name: 꼬인 위치
    tex: '\text{만나지도 않고 평행하지도 않음}'
    note: '두 직선이 한 평면 위에 있지 않음'
points:
  - '**꼬인 위치**: 공간에서 두 직선이 만나지도 않고 평행하지도 않은 위치 관계'
  - '한 점에서 만나는 두 직선, 평행한 두 직선은 한 평면 위에 있지만, 꼬인 위치의 두 직선은 한 평면 위에 있지 않음'
  - '**평면이 하나로 정해지는 조건**: ① 한 직선 위에 있지 않은 서로 다른 세 점 ② 한 직선과 그 직선 밖의 한 점 ③ 한 점에서 만나는 두 직선 ④ 평행한 두 직선'
  - '평면이 하나로 정해지지 않는 경우: 한 직선 위에 있는 세 점, 꼬인 위치에 있는 두 직선'
order: 207
figure: |
  caption 모서리 AB와 모서리 CG는 꼬인 위치
  size 280 200
  point E 0 0 sw
  point F 4 0 se
  point G 5.6 1.2 e
  point H 1.6 1.2 nw
  point A 0 2.5 w
  point B 4 2.5 se
  point C 5.6 3.7 ne
  point D 1.6 3.7 nw
  poly A-B-C-D
  seg A-E B-F C-G E-F F-G
  dash H-E H-G H-D
  thick A-B C-G
prerequisites: [middle/relative-positions]
---

## 개념

맨 위 직육면체에서 모서리 AB를 연장한 직선과 다른 모서리의 위치 관계는 다음과 같습니다.

- 한 점에서 만나는 모서리: $\overline{AD}$, $\overline{AE}$, $\overline{BC}$, $\overline{BF}$
- 평행한 모서리: $\overline{DC}$, $\overline{EF}$, $\overline{HG}$
- 꼬인 위치에 있는 모서리: $\overline{CG}$, $\overline{DH}$, $\overline{EH}$, $\overline{FG}$

꼬인 위치에 있는 모서리는 한 점에서 만나는 모서리와 평행한 모서리를 뺀 나머지입니다.

## 평면이 하나로 정해지는 조건

```figure
caption 평면이 하나로 정해지는 네 경우
size 340 120
point a1 0 0 -
point a2 2 0 -
point a3 2.6 1 -
point a4 0.6 1 -
poly a1-a2-a3-a4
point A 0.7 0.35 - dot
point B 1.6 0.25 - dot
point C 1.4 0.75 - dot
point b1 3 0 -
point b2 5 0 -
point b3 5.6 1 -
point b4 3.6 1 -
poly b1-b2-b3-b4
point B1 3.4 0.3 -
point B2 5 0.7 -
seg B1-B2
point D 4 0.7 - dot
point c1 6 0 -
point c2 8 0 -
point c3 8.6 1 -
point c4 6.6 1 -
poly c1-c2-c3-c4
point C1 6.5 0.2 -
point C2 8 0.8 -
point C3 6.8 0.8 -
point C4 7.9 0.2 -
seg C1-C2 C3-C4
point d1 9 0 -
point d2 11 0 -
point d3 11.6 1 -
point d4 9.6 1 -
poly d1-d2-d3-d4
point D1 9.4 0.25 -
point D2 10.9 0.25 -
point D3 9.8 0.75 -
point D4 11.3 0.75 -
seg D1-D2 D3-D4
para D1-D2 D3-D4
text 1.3 -0.4 "①"
text 4.3 -0.4 "②"
text 7.3 -0.4 "③"
text 10.3 -0.4 "④"
```

① 한 직선 위에 있지 않은 세 점, ② 한 직선과 그 밖의 한 점, ③ 한 점에서 만나는 두 직선, ④ 평행한 두 직선이 주어지면 이들을 모두 포함하는 평면은 하나뿐입니다. ②, ③, ④는 모두 직선 위의 두 점과 나머지 한 점을 골라 ①로 바꿀 수 있습니다.

반면 세 점이 한 직선 위에 있으면 그 직선을 축으로 평면을 돌릴 수 있어 평면이 무수히 많고, 꼬인 위치의 두 직선은 둘을 함께 포함하는 평면이 없습니다.

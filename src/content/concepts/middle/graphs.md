---
title: 변수와 그래프
level: middle
grade: 중1
category: 좌표평면과 그래프
summary: 여러 가지로 변하는 값을 나타내는 문자를 변수라 하고, 두 변수 사이의 관계를 좌표평면 위에 점, 직선, 곡선 등으로 나타낸 그림을 그래프라고 합니다.
formula: '(x,\ y) \ \to\ \text{좌표평면 위의 점}'
formulas:
  - name: 그래프 그리기
    tex: '\text{두 변수의 값의 짝 } (x,\ y) \to \text{점 } (x,\ y)'
    note: '순서쌍 $(x, y)$를 좌표로 하는 점을 모두 찍음'
points:
  - '**변수**: $x$, $y$처럼 여러 가지로 변하는 값을 나타내는 문자'
  - '**그래프**: 두 변수 사이의 관계를 좌표평면 위에 점, 직선, 곡선 등으로 나타낸 그림'
  - '가로축에는 $x$의 값, 세로축에는 $y$의 값을 나타냄'
order: 150
prerequisites: [middle/coordinate-plane]
figure: |
  size 260 220
  caption 두 변수 x, y의 순서쌍을 점으로 나타낸 그래프
  axes -0.6 6 -0.6 5.4
  point A 0 1 - dot
  point B 1 1.5 - dot
  point C 2 2.5 - dot
  point D 3 3 - dot
  point E 4 4 - dot
  point F 5 4.5 - dot
  text 1 -0.45 "1"
  text 2 -0.45 "2"
  text 3 -0.45 "3"
  text 4 -0.45 "4"
  text 5 -0.45 "5"
  text -0.35 1 "1"
  text -0.35 2 "2"
  text -0.35 3 "3"
  text -0.35 4 "4"
---

## 개념

$x$, $y$처럼 여러 가지로 변하는 값을 나타내는 문자를 **변수**라고 합니다. 두 변수 사이의 관계를 좌표평면 위에 점, 직선, 곡선 등으로 나타낸 그림을 **그래프**라고 합니다.

## 그래프를 그리는 과정

**1단계.** 두 변수 $x$, $y$의 대응하는 값을 표로 정리합니다. 예를 들어 물을 데우기 시작한 지 $x$분 후의 온도를 $y$°C라 하고, 1분마다 잰 값을 적습니다.

| $x$(분) | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $y$(°C) | 20 | 35 | 50 | 65 |

**2단계.** 표의 값을 순서쌍 $(x, y)$로 나타냅니다. $(0, 20)$, $(1, 35)$, $(2, 50)$, $(3, 65)$

**3단계.** 이 순서쌍을 좌표로 하는 점을 좌표평면 위에 찍으면 그래프가 됩니다. $x$의 값이 띄엄띄엄 정해져 있으면 그래프는 점으로, $x$의 값이 끊김 없이 변하면 그래프는 직선이나 곡선으로 나타납니다.

```figure
size 280 150
caption 점, 직선, 곡선으로 나타낸 그래프
point O1 0 0 -
point X1 3 0 -
point Y1 0 3 -
seg O1-X1 O1-Y1
point A1 0.7 0.8 - dot
point A2 1.4 1.4 - dot
point A3 2.1 2 - dot
point A4 2.8 2.6 - dot
point O2 4 0 -
point X2 7 0 -
point Y2 4 3 -
seg O2-X2 O2-Y2
point B1 4 0.4 -
point B2 6.8 2.8 -
seg B1-B2
point O3 8 0 -
point X3 11 0 -
point Y3 8 3 -
seg O3-X3 O3-Y3
point C1 8 0.2 -
point C2 8.7 1.4 -
point C3 9.4 2.1 -
point C4 10.1 2.5 -
point C5 10.8 2.7 -
seg C1-C2 C2-C3 C3-C4 C4-C5
text 1.5 -0.5 "점"
text 5.5 -0.5 "직선"
text 9.5 -0.5 "곡선"
```

---
title: 실수와 수직선
level: middle
grade: 중3
category: 실수와 그 계산
summary: 모든 실수는 수직선 위의 한 점에 대응하고, 수직선은 실수에 대응하는 점들로 빈틈없이 메워져 있습니다. √2 같은 무리수는 직각삼각형의 빗변과 원을 이용해 수직선 위에 나타냅니다.
formula: '\begin{aligned}&\overline{OB} = \sqrt{1^2 + 1^2} = \sqrt{2} \\ &\text{기준점 } a\text{, 반지름 } \sqrt{k} \\ &\;\Rightarrow\; a + \sqrt{k},\ a - \sqrt{k}\end{aligned}'
formulas:
  - name: $\sqrt{2}$, $-\sqrt{2}$를 수직선에 나타내기
    tex: '\overline{OB} = \sqrt{1^2 + 1^2} = \sqrt{2}'
    note: '원점 O를 중심, 반지름 $\overline{OB}$인 원이 수직선과 만나는 오른쪽 점이 $\sqrt{2}$, 왼쪽 점이 $-\sqrt{2}$'
  - name: 기준점이 $a$일 때
    tex: 'a + \sqrt{k}, \quad a - \sqrt{k}'
    note: '수직선 위의 점 $a$를 중심, 반지름 $\sqrt{k}$인 원이 수직선과 만나는 오른쪽 점과 왼쪽 점'
points:
  - '모든 실수는 각각 수직선 위의 한 점에 대응하고, 수직선 위의 한 점에는 실수 하나가 대응함'
  - '서로 다른 두 실수 사이에는 무수히 많은 실수(유리수, 무리수 모두)가 있음'
  - '수직선은 실수에 대응하는 점들로 **완전히 메워져** 있음'
  - '유리수만으로는, 또는 무리수만으로는 수직선을 완전히 메울 수 없음'
  - '빗변의 길이는 피타고라스 정리로 구함: 직각을 낀 두 변이 $m$, $n$이면 빗변은 $\sqrt{m^2 + n^2}$'
order: 510
figure: |
  caption 직각을 낀 두 변이 1인 직각삼각형의 빗변을 반지름으로 하는 원
  size 300 200
  point L -2.6 0 -
  point R 2.6 0 -
  point N2 -2 0 s dot "-2"
  point N1 -1 0 s dot "-1"
  point O 0 0 s dot "0"
  point A 1 0 s dot "1"
  point T2 2 0 s dot "2"
  point B 1 1 ne
  point P 1.4142 0 ne dot "√2"
  point Q -1.4142 0 nw dot "-√2"
  seg L-R
  poly O-A-B
  right O A B
  circle O through B dash
prerequisites: [middle/irrational-numbers, middle/pythagorean-theorem]
---

## 개념

수직선 위의 점에는 유리수만 있는 것이 아닙니다. $\sqrt{2}$처럼 무리수에 대응하는 점도 있고, 유리수와 무리수에 대응하는 점을 모두 모아야 수직선이 빈틈없이 메워집니다. 그래서 **모든 실수는 수직선 위의 한 점에 대응**하고, 수직선 위의 각 점은 실수 하나를 나타냅니다.

## $\sqrt{2}$를 수직선에 나타내기

1. 원점 O와 1을 나타내는 점 A를 잡고, 점 A에서 수직으로 길이 1인 선분 AB를 긋습니다.
2. 피타고라스 정리로 $\overline{OB} = \sqrt{1^2 + 1^2} = \sqrt{2}$입니다.
3. 점 O를 중심으로 반지름이 $\overline{OB}$인 원을 그리면, 수직선과 만나는 오른쪽 점은 원점에서 오른쪽으로 $\sqrt{2}$, 왼쪽 점은 왼쪽으로 $\sqrt{2}$만큼 떨어져 있으므로 각각 $\sqrt{2}$, $-\sqrt{2}$를 나타냅니다.

## 기준점이 원점이 아닐 때

기준점이 $a$이고 반지름이 $\sqrt{k}$이면 오른쪽 점은 $a + \sqrt{k}$, 왼쪽 점은 $a - \sqrt{k}$입니다. 아래 그림은 $-1$을 나타내는 점 A에서 직각을 낀 두 변이 1, 2인 직각삼각형을 그린 것입니다.

```figure
caption AC = √(1²+2²) = √5
size 320 220
point L -3.8 0 -
point R 2 0 -
point A -1 0 s dot "A(-1)"
point B 0 0 s dot "B(0)"
point C 0 2 ne
point P 1.2361 0 ne dot "-1+√5"
point Q -3.2361 0 nw dot "-1-√5"
seg L-R
poly A-B-C
right A B C
label A-B "1" in
label B-C "2"
circle A through C dash
```

$\overline{AC} = \sqrt{1^2 + 2^2} = \sqrt{5}$이므로 점 A를 중심으로 반지름이 $\overline{AC}$인 원이 수직선과 만나는 두 점은 $-1 + \sqrt{5}$, $-1 - \sqrt{5}$입니다.

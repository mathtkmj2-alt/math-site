---
title: 일차함수의 그래프의 x절편과 y절편
level: middle
grade: 중2
category: 일차함수
summary: 그래프가 x축과 만나는 점의 x좌표를 x절편, y축과 만나는 점의 y좌표를 y절편이라 합니다. y = ax + b의 x절편은 −b/a, y절편은 b입니다.
formula: '\begin{aligned}&x\text{절편}: -\frac{b}{a},\quad y\text{절편}: b \\ &(y = ax + b,\ a \neq 0)\end{aligned}'
formulas:
  - name: '$x$절편'
    tex: '-\frac{b}{a}'
    note: '$x$축과 만나는 점 $\left(-\dfrac{b}{a}, 0\right)$'
  - name: '$y$절편'
    tex: 'b'
    note: '$y$축과 만나는 점 $(0, b)$'
points:
  - '**$x$절편**: 일차함수의 그래프가 $x$축과 만나는 점의 $x$좌표 → $y = 0$일 때의 $x$의 값'
  - '**$y$절편**: 일차함수의 그래프가 $y$축과 만나는 점의 $y$좌표 → $x = 0$일 때의 $y$의 값'
  - '$x$절편이 $m$ ⇔ 점 $(m, 0)$을 지남, $y$절편이 $n$ ⇔ 점 $(0, n)$을 지남'
  - '절편은 순서쌍이 아니라 **수**'
  - '**절편으로 그리기**: ① $x$절편과 $y$절편을 구함 ② 두 점 $(x\text{절편}, 0)$, $(0, y\text{절편})$을 좌표평면 위에 나타냄 ③ 두 점을 직선으로 연결'
order: 383
prerequisites: [middle/linear-function]
figure: |
  size 260 200
  axes -1.4 5.6 -1.5 3.4
  point L1 -1.2 2.6 -
  point L2 4.9 -0.45 -
  seg L1-L2
  point P 4 0 n dot "4"
  point Q 0 2 w dot "2"
  text 3.3 -0.6 "x절편"
  text 3.4 1.5 "y=−½x+2"
  text 0.95 2.55 "y절편"
---

## 개념

일차함수 $y = ax + b$의 그래프에서

- **$y$절편**: $y$축 위의 점은 $x$좌표가 $0$이므로 $x = 0$을 대입하면 $y = b$입니다. 그래서 $y$절편은 $b$이고 그래프는 점 $(0, b)$를 지납니다.
- **$x$절편**: $x$축 위의 점은 $y$좌표가 $0$이므로 $y = 0$을 대입하면

$$
0 = ax + b, \quad x = -\frac{b}{a}
$$

입니다. 그래서 $x$절편은 $-\dfrac{b}{a}$이고 그래프는 점 $\left(-\dfrac{b}{a}, 0\right)$을 지납니다.

## 절편으로 그래프 그리기

위 그림의 $y = -\dfrac{1}{2}x + 2$에서 $x = 0$이면 $y = 2$, $y = 0$이면 $x = 4$입니다. 따라서 $x$절편은 $4$, $y$절편은 $2$이고, 두 점 $(4, 0)$, $(0, 2)$를 이은 직선이 그래프입니다.

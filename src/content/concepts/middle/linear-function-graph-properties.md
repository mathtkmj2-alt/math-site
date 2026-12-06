---
title: 일차함수의 그래프의 성질
level: middle
grade: 중2
category: 일차함수
summary: 일차함수 y = ax + b의 그래프에서 a의 부호는 그래프가 오른쪽 위로 향하는지 아래로 향하는지를, b의 부호는 y축과 만나는 부분을 결정합니다. a, b의 부호로 그래프가 지나는 사분면을 알 수 있습니다.
formula: '\begin{aligned}&a > 0 \Rightarrow \text{오른쪽 위로 (증가)} \\ &a < 0 \Rightarrow \text{오른쪽 아래로 (감소)} \\ &b > 0 \Rightarrow y\text{절편이 양수},\ b < 0 \Rightarrow \text{음수}\end{aligned}'
formulas:
  - name: '$a > 0$일 때'
    tex: 'x \uparrow \Rightarrow y \uparrow'
    note: '오른쪽 위로 향하는 직선'
  - name: '$a < 0$일 때'
    tex: 'x \uparrow \Rightarrow y \downarrow'
    note: '오른쪽 아래로 향하는 직선'
  - name: '$b > 0$일 때'
    tex: 'y\text{절편} > 0'
    note: '$y$축과 양의 부분에서 만남'
  - name: '$b < 0$일 때'
    tex: 'y\text{절편} < 0'
    note: '$y$축과 음의 부분에서 만남'
  - name: '$a$, $b$의 부호와 지나는 사분면'
    tex: '\begin{aligned}&a > 0,\ b > 0: \text{제1, 2, 3사분면} \\ &a > 0,\ b < 0: \text{제1, 3, 4사분면} \\ &a < 0,\ b > 0: \text{제1, 2, 4사분면} \\ &a < 0,\ b < 0: \text{제2, 3, 4사분면}\end{aligned}'
points:
  - '**$a$의 부호**: 그래프의 모양(방향)을 결정'
  - '**$b$의 부호**: 그래프가 $y$축과 만나는 부분을 결정'
  - '$|a|$의 값이 클수록 그래프는 $y$축에 가까워짐 (가파름)'
order: 385
prerequisites: [middle/linear-function-slope, middle/quadrants]
figure: |
  size 260 240
  axes -3.2 3.4 -3.6 4.2
  point A1 -2.3 -3.6 -
  point A2 1.5 4 -
  text 2.5 3.3 "y=2x+1"
  seg A1-A2
  point B2 3.2 -2.6 -
  point B0 -3 0.5 n "y=−½x−1"
  seg B0-B2
  point P 0 1 w dot "1"
  point Q 0 -1 sw dot "−1"
---

## 개념

일차함수 $y = ax + b$의 그래프에서 기울기 $a$는 $x$가 $1$만큼 증가할 때 $y$의 증가량입니다.

- $a > 0$이면 $x$가 증가할 때 $y$도 증가하므로 **오른쪽 위로** 향하는 직선입니다.
- $a < 0$이면 $x$가 증가할 때 $y$는 감소하므로 **오른쪽 아래로** 향하는 직선입니다.
- $y$절편이 $b$이므로 $b > 0$이면 $y$축의 양의 부분, $b < 0$이면 음의 부분에서 만납니다.

위 그림의 $y = 2x + 1$은 $a > 0$, $b > 0$이고, $y = -\dfrac{1}{2}x - 1$은 $a < 0$, $b < 0$입니다.

## a의 절댓값과 기울어진 정도

```figure
caption |a|가 클수록 y축에 가깝다
size 260 240
axes -2.6 3.4 -2.4 3.4
point A1 -0.7 -2.1 -
point A2 1.1 3.3 -
text 1.75 3.0 "y=3x"
seg A1-A2
point B1 -2.1 -2.1 -
point B2 2.4 2.4 -
text 2.95 2.45 "y=x"
seg B1-B2
point C1 -2.6 -1.3 -
point C2 2.6 1.3 -
text 3.25 1.3 "y=½x"
seg C1-C2
```

$x$가 $1$만큼 증가할 때 $y$가 $|a|$만큼 변하므로, $|a|$가 클수록 직선이 가파르게 서서 $y$축에 가까워집니다.

## 지나는 사분면

$x$절편은 $-\dfrac{b}{a}$입니다. 예를 들어 $a > 0$, $b > 0$이면 $y$절편은 양수, $x$절편은 음수입니다. 오른쪽 위로 향하는 직선이 $y$축의 양의 부분과 $x$축의 음의 부분을 지나므로 제1, 2, 3사분면을 지나고 제4사분면은 지나지 않습니다. 나머지 경우도 같은 방법으로 정해집니다.

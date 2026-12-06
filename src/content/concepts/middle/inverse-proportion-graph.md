---
title: 반비례 관계 y = a/x의 그래프
level: middle
grade: 중1
category: 좌표평면과 그래프
summary: 반비례 관계 y = a/x (a ≠ 0)의 그래프는 원점에 대칭인 한 쌍의 매끄러운 곡선이고 좌표축과 만나지 않습니다. a > 0이면 제1, 3사분면, a < 0이면 제2, 4사분면을 지나고, a의 절댓값이 클수록 원점에서 멀어집니다.
formula: '\begin{aligned}&y = \dfrac{a}{x}\ (a \neq 0)\text{: 원점에 대칭인} \\ &\text{한 쌍의 곡선, 점 } (1,\ a)\text{를 지남}\end{aligned}'
formulas:
  - name: '$y = \frac{a}{x}$의 그래프'
    tex: '\text{원점에 대칭인 한 쌍의 매끄러운 곡선}'
    note: '$x \neq 0$인 수 전체에서, 점 $(1, a)$를 지남'
  - name: '$a > 0$일 때'
    tex: '\text{제1, 3사분면},\ x \uparrow \Rightarrow y \downarrow'
    note: '각 사분면에서'
  - name: '$a < 0$일 때'
    tex: '\text{제2, 4사분면},\ x \uparrow \Rightarrow y \uparrow'
    note: '각 사분면에서'
points:
  - '그래프는 좌표축에 한없이 가까워지지만 **좌표축과 만나지 않음** ($x \neq 0$, $y \neq 0$)'
  - '$a > 0$: 제1사분면과 제3사분면을 지나고, 각 사분면에서 $x$의 값이 증가하면 $y$의 값은 감소'
  - '$a < 0$: 제2사분면과 제4사분면을 지나고, 각 사분면에서 $x$의 값이 증가하면 $y$의 값도 증가'
  - '$a$의 **절댓값이 클수록** 그래프는 **원점에서 멀어짐**'
order: 155
prerequisites: [middle/inverse-proportion, middle/quadrants, middle/symmetric-points]
figure: |
  size 280 280
  axes -5.6 5.6 -5.6 5.6
  point H1 0.8 5.0 -
  point H2 0.9 4.444 -
  point H3 1.0 4.0 -
  point H4 1.15 3.478 -
  point H5 1.35 2.963 -
  point H6 1.6 2.5 -
  point H7 2.0 2.0 -
  point H8 2.5 1.6 -
  point H9 3.2 1.25 -
  point H10 4.0 1.0 -
  point H11 5.0 0.8 n "y=4/x"
  seg H1-H2 H2-H3 H3-H4 H4-H5 H5-H6 H6-H7 H7-H8 H8-H9 H9-H10 H10-H11
  point J1 -0.8 -5.0 -
  point J2 -0.9 -4.444 -
  point J3 -1.0 -4.0 -
  point J4 -1.15 -3.478 -
  point J5 -1.35 -2.963 -
  point J6 -1.6 -2.5 -
  point J7 -2.0 -2.0 -
  point J8 -2.5 -1.6 -
  point J9 -3.2 -1.25 -
  point J10 -4.0 -1.0 -
  point J11 -5.0 -0.8 -
  seg J1-J2 J2-J3 J3-J4 J4-J5 J5-J6 J6-J7 J7-J8 J8-J9 J9-J10 J10-J11
  point K1 -0.8 5.0 -
  point K2 -0.9 4.444 -
  point K3 -1.0 4.0 -
  point K4 -1.15 3.478 -
  point K5 -1.35 2.963 -
  point K6 -1.6 2.5 -
  point K7 -2.0 2.0 -
  point K8 -2.5 1.6 -
  point K9 -3.2 1.25 -
  point K10 -4.0 1.0 -
  point K11 -5.0 0.8 n "y=−4/x"
  seg K1-K2 K2-K3 K3-K4 K4-K5 K5-K6 K6-K7 K7-K8 K8-K9 K9-K10 K10-K11
  point M1 0.8 -5.0 -
  point M2 0.9 -4.444 -
  point M3 1.0 -4.0 -
  point M4 1.15 -3.478 -
  point M5 1.35 -2.963 -
  point M6 1.6 -2.5 -
  point M7 2.0 -2.0 -
  point M8 2.5 -1.6 -
  point M9 3.2 -1.25 -
  point M10 4.0 -1.0 -
  point M11 5.0 -0.8 -
  seg M1-M2 M2-M3 M3-M4 M4-M5 M5-M6 M6-M7 M7-M8 M8-M9 M9-M10 M10-M11
  point A 1 4 - dot
  text 2.3 4 "(1, 4)"
---

## 개념

반비례 관계 $y = \dfrac{a}{x}$ ($a \neq 0$)에서 0으로 나눌 수 없으므로 $x$의 값의 범위는 0이 아닌 수 전체입니다. 이때 그래프는 **원점에 대하여 대칭인 한 쌍의 매끄러운 곡선**입니다.

| | $a > 0$ | $a < 0$ |
|---|---|---|
| 지나는 사분면 | 제1, 3사분면 | 제2, 4사분면 |
| 증가·감소 (각 사분면에서) | $x$ 증가 → $y$ 감소 | $x$ 증가 → $y$ 증가 |

## 왜 그럴까?

**1단계. 좌표축과 만나지 않습니다.** $x = 0$일 수 없으므로 $y$축과 만나지 않고, $xy = a \neq 0$이므로 $y = 0$일 수도 없어 $x$축과도 만나지 않습니다. $x$의 절댓값이 커질수록 $y$는 0에 가까워지고, $x$가 0에 가까워질수록 $y$의 절댓값은 한없이 커집니다.

**2단계. 원점에 대칭입니다.** 점 $(p, q)$가 그래프 위에 있으면 $pq = a$이고, $(-p)(-q) = pq = a$이므로 원점에 대칭인 점 $(-p, -q)$도 그래프 위에 있습니다.

**3단계. 지나는 사분면.** $xy = a$이므로 $a > 0$이면 $x$, $y$의 부호가 같아 제1, 3사분면에, $a < 0$이면 부호가 달라 제2, 4사분면에 있습니다. 또 $x = 1$이면 $y = a$이므로 점 $(1, a)$를 지납니다.

**4단계. $a$의 절댓값과 원점에서의 거리.** 같은 $x$에서 $|y| = \dfrac{|a|}{|x|}$는 $|a|$가 클수록 크므로, $|a|$가 클수록 그래프가 원점에서 멀어집니다.

```figure
size 260 260
caption |a|가 클수록 원점에서 멀다
axes -5.4 5.4 -5.4 5.4
point H1 0.5 4.0 -
point H2 0.55 3.636 -
point H3 0.62 3.226 -
point H4 0.72 2.778 -
point H5 0.85 2.353 -
point H6 1.0 2.0 -
point H7 1.2 1.667 -
point H8 1.5 1.333 -
point H9 2.0 1.0 -
point H10 2.6 0.769 -
point H11 3.3 0.606 -
point H12 4.0 0.5 -
seg H1-H2 H2-H3 H3-H4 H4-H5 H5-H6 H6-H7 H7-H8 H8-H9 H9-H10 H10-H11 H11-H12
point J1 -0.5 -4.0 -
point J2 -0.55 -3.636 -
point J3 -0.62 -3.226 -
point J4 -0.72 -2.778 -
point J5 -0.85 -2.353 -
point J6 -1.0 -2.0 -
point J7 -1.2 -1.667 -
point J8 -1.5 -1.333 -
point J9 -2.0 -1.0 -
point J10 -2.6 -0.769 -
point J11 -3.3 -0.606 -
point J12 -4.0 -0.5 -
seg J1-J2 J2-J3 J3-J4 J4-J5 J5-J6 J6-J7 J7-J8 J8-J9 J9-J10 J10-J11 J11-J12
point K1 1.25 4.8 -
point K2 1.4 4.286 -
point K3 1.6 3.75 -
point K4 1.85 3.243 -
point K5 2.15 2.791 -
point K6 2.5 2.4 -
point K7 3.0 2.0 -
point K8 3.5 1.714 -
point K9 4.0 1.5 -
seg K1-K2 K2-K3 K3-K4 K4-K5 K5-K6 K6-K7 K7-K8 K8-K9
point M1 -1.25 -4.8 -
point M2 -1.4 -4.286 -
point M3 -1.6 -3.75 -
point M4 -1.85 -3.243 -
point M5 -2.15 -2.791 -
point M6 -2.5 -2.4 -
point M7 -3.0 -2.0 -
point M8 -3.5 -1.714 -
point M9 -4.0 -1.5 -
seg M1-M2 M2-M3 M3-M4 M4-M5 M5-M6 M6-M7 M7-M8 M8-M9
text 5.0 0.55 "y=2/x"
text 5.0 1.55 "y=6/x"
```

> 참고: 반비례 그래프를 평행이동한 곡선은 고등학교에서 [유리함수](../../high/rational-functions/)로 다룹니다.

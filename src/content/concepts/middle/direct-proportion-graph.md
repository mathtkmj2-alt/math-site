---
title: 정비례 관계 y = ax의 그래프
level: middle
grade: 중1
category: 좌표평면과 그래프
summary: 정비례 관계 y = ax (a ≠ 0)의 그래프는 원점을 지나는 직선입니다. a > 0이면 오른쪽 위로 향하며 제1, 3사분면을, a < 0이면 오른쪽 아래로 향하며 제2, 4사분면을 지나고, a의 절댓값이 클수록 y축에 가깝습니다.
formula: '\begin{aligned}&y = ax\ (a \neq 0)\text{: 원점을 지나는 직선} \\ &\text{점 } (1,\ a)\text{를 지남}\end{aligned}'
formulas:
  - name: '$y = ax$의 그래프'
    tex: '\text{원점 } (0,\ 0)\text{과 점 } (1,\ a)\text{를 지나는 직선}'
    note: '$x$의 값의 범위가 수 전체일 때'
  - name: '$a > 0$일 때'
    tex: '\text{제1, 3사분면},\ x \uparrow \Rightarrow y \uparrow'
    note: '오른쪽 위로 향하는 직선'
  - name: '$a < 0$일 때'
    tex: '\text{제2, 4사분면},\ x \uparrow \Rightarrow y \downarrow'
    note: '오른쪽 아래로 향하는 직선'
points:
  - '$a > 0$: 원점을 지나고 오른쪽 위로 향하는 직선, 제1사분면과 제3사분면을 지남, $x$의 값이 증가하면 $y$의 값도 증가'
  - '$a < 0$: 원점을 지나고 오른쪽 아래로 향하는 직선, 제2사분면과 제4사분면을 지남, $x$의 값이 증가하면 $y$의 값은 감소'
  - '$a$의 **절댓값이 클수록** 그래프는 **$y$축에 가까움**'
  - '그래프는 원점과 다른 한 점만 알면 두 점을 이은 직선으로 그릴 수 있음'
order: 153
prerequisites: [middle/direct-inverse-proportion, middle/quadrants]
figure: |
  size 260 240
  axes -3.4 3.4 -3.4 3.4
  point P1 -1.6 -3.2 -
  point P2 1.6 3.2 ne "y=2x"
  point N1 -3 3 nw "y=−x"
  point N2 3 -3 -
  seg P1-P2 N1-N2
  point A 1 2 - dot
  point B 1 -1 - dot
  text 1.9 2 "(1, 2)"
  text 2.1 -0.7 "(1, −1)"
  point A0 1 0 -
  dash A-A0
---

## 개념

정비례 관계 $y = ax$ ($a \neq 0$)에서 $x$의 값의 범위가 수 전체일 때, 그래프는 **원점을 지나는 직선**입니다. 특별한 말이 없으면 $x$의 값의 범위는 수 전체로 생각합니다.

| | $a > 0$ | $a < 0$ |
|---|---|---|
| 모양 | 오른쪽 위로 향하는 직선 | 오른쪽 아래로 향하는 직선 |
| 지나는 사분면 | 제1, 3사분면 | 제2, 4사분면 |
| 증가·감소 | $x$ 증가 → $y$ 증가 | $x$ 증가 → $y$ 감소 |

## 왜 그럴까?

**1단계. 원점과 점 $(1, a)$를 지납니다.** $x = 0$이면 $y = a \times 0 = 0$이므로 원점을 지나고, $x = 1$이면 $y = a$이므로 점 $(1, a)$를 지납니다.

**2단계. 지나는 사분면.** $a > 0$이면 $x$와 $y = ax$의 부호가 같으므로 점 $(x, y)$는 $(+, +)$ 또는 $(-, -)$, 즉 제1, 3사분면에 있습니다. $a < 0$이면 부호가 반대이므로 제2, 4사분면에 있습니다.

**3단계. $a$의 절댓값과 기울어진 정도.** $x = 1$일 때의 점 $(1, a)$는 $|a|$가 클수록 $x$축에서 멀리 있으므로 그래프가 더 가파르게 서고 $y$축에 가까워집니다.

```figure
size 260 240
caption |a|가 클수록 y축에 가깝다
axes -3.4 3.4 -3.4 3.4
point A1 -1.1 -3.3 -
point A2 1.1 3.3 -
text 1.85 3.3 "y=3x"
point B1 -3 -3 -
point B2 3 3 ne "y=x"
point C1 -3.3 -1.1 -
point C2 3.3 1.1 n "y=x/3"
seg A1-A2 B1-B2 C1-C2
```

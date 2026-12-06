---
title: 삼각비를 이용한 평행사변형의 넓이
level: middle
grade: 중3
category: 삼각비
summary: 평행사변형에서 이웃하는 두 변의 길이 a, b와 그 끼인각 x의 크기를 알면 넓이는 ab sin x(x가 둔각이면 ab sin(180°−x))입니다.
formula: '\begin{aligned}&S = ab\sin x \ (x \le 90^\circ) \\ &S = ab\sin(180^\circ - x) \ (x > 90^\circ)\end{aligned}'
formulas:
  - name: 평행사변형의 넓이 (끼인각이 예각)
    tex: 'S = ab\sin x'
  - name: 평행사변형의 넓이 (끼인각이 둔각)
    tex: 'S = ab\sin(180^\circ - x)'
points:
  - '$a$, $b$: 평행사변형 $ABCD$의 이웃하는 두 변의 길이, $x$: 그 끼인각'
  - '대각선 $\overline{AC}$로 나눈 두 삼각형은 합동이므로 넓이는 $\triangle ABC$의 2배'
order: 610
figure: |
  size 360 150
  point A 2 3 nw
  point B 0 0 sw
  point C 6 0 se
  point D 8 3 ne
  poly A-B-C-D
  para A-D B-C
  para A-B D-C 3
  angle C B A 1 "x"
  text 3 -0.55 "a"
  text 0.35 2.2 "b"
  point A2 10 3 nw "A"
  point B2 11.5 0 sw "B"
  point C2 17.5 0 se "C"
  point D2 16 3 ne "D"
  poly A2-B2-C2-D2
  para A2-D2 B2-C2
  para A2-B2 D2-C2 3
  angle C2 B2 A2 1 "x"
  text 14.5 -0.55 "a"
  text 10.3 0.55 "b"
prerequisites: [middle/triangle-area-trig, middle/parallelogram-properties]
---

## 개념

평행사변형 $ABCD$에서 이웃하는 두 변 $\overline{BC} = a$, $\overline{AB} = b$와 그 끼인각 $\angle B = x$를 알면 넓이를 구할 수 있습니다.

## 유도 과정

```figure
caption △ABC ≡ △CDA (SSS 합동)
point A 2 3 nw
point B 0 0 sw
point C 6 0 se
point D 8 3 ne
fill A-B-C 1
fill C-D-A 2
poly A-B-C-D
seg A-C
ticks 1 A-B D-C
ticks 2 A-D B-C
angle C B A 1 "x"
```

**1단계.** 대각선 $\overline{AC}$를 그으면 $\triangle ABC$와 $\triangle CDA$에서 $\overline{AB} = \overline{CD}$, $\overline{BC} = \overline{DA}$이고 $\overline{AC}$는 공통이므로 **SSS 합동**입니다. 따라서 두 삼각형의 넓이는 같습니다.

**2단계.** $x$가 예각이면 [삼각형의 넓이](../triangle-area-trig/)에서 $\triangle ABC = \dfrac{1}{2}ab\sin x$이므로

$$
S = 2\triangle ABC = 2 \times \frac{1}{2}ab\sin x = ab\sin x
$$

**3단계.** $x$가 둔각이면 $\triangle ABC = \dfrac{1}{2}ab\sin(180^\circ - x)$이므로 $S = ab\sin(180^\circ - x)$입니다.

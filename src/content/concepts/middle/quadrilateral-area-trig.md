---
title: 삼각비를 이용한 사각형의 넓이
level: middle
grade: 중3
category: 삼각비
summary: 사각형에서 두 대각선의 길이 a, b와 두 대각선이 이루는 각 x의 크기를 알면 넓이는 ½ab sin x(x가 둔각이면 ½ab sin(180°−x))입니다.
formula: '\begin{aligned}&S = \frac{1}{2}ab\sin x \ (x \le 90^\circ) \\ &S = \frac{1}{2}ab\sin(180^\circ - x) \ (x > 90^\circ)\end{aligned}'
formulas:
  - name: 사각형의 넓이 (대각선이 이루는 각이 예각)
    tex: 'S = \frac{1}{2}ab\sin x'
  - name: 사각형의 넓이 (대각선이 이루는 각이 둔각)
    tex: 'S = \frac{1}{2}ab\sin(180^\circ - x)'
points:
  - '$a = \overline{AC}$, $b = \overline{BD}$: 사각형 $ABCD$의 두 대각선의 길이, $x$: 두 대각선이 이루는 각'
  - '각 꼭짓점을 지나고 대각선에 평행한 직선으로 만든 평행사변형 $EFGH$의 넓이의 $\dfrac{1}{2}$'
order: 611
figure: |
  point A 3 5 n
  point B 0 1.5 w
  point C 5 0 s
  point D 9 3 e
  point O 4.125 2.1875 -
  poly A-B-C-D
  seg A-C B-D
  angle B O A 1 "x"
  text 3.1 3.6 "a"
  text 6.8 3.0 "b"
prerequisites: [middle/parallelogram-area-trig]
---

## 개념

볼록한 사각형 $ABCD$에서 두 대각선 $\overline{AC} = a$, $\overline{BD} = b$와 두 대각선이 이루는 각 $x$를 알면 넓이를 구할 수 있습니다. 사각형의 모양이 달라도 대각선의 길이와 그 사이의 각만으로 넓이가 정해집니다.

## 유도 과정

```figure
caption EFGH는 이웃하는 두 변이 a, b이고 끼인각이 x인 평행사변형
size 280 230
point A 3 5 n
point B 0 1.5 w
point C 5 0 s
point D 9 3 e
point O 4.125 2.1875 -
point E -1.125 4.3125 nw
point F 0.875 -0.6875 sw
point G 9.875 0.8125 se
point H 7.875 5.8125 ne
fill A-B-C-D 1
polydash E-F-G-H
poly A-B-C-D
seg A-C B-D
angle B O A 1 "x"
angle F E H 1 "x"
```

**1단계.** 네 꼭짓점 $A$, $C$를 지나 대각선 $\overline{BD}$에 평행한 직선과, $B$, $D$를 지나 대각선 $\overline{AC}$에 평행한 직선을 그어 만나는 점을 $E$, $F$, $G$, $H$라 합니다.

**2단계.** $\square EFGH$는 평행사변형이고, 이웃하는 두 변의 길이는 대각선의 길이 $a$, $b$와 같으며 끼인각은 $x$입니다.

**3단계.** 두 대각선은 $\square EFGH$를 작은 평행사변형 4개로 나누고, 각 작은 평행사변형은 사각형 $ABCD$의 한 변을 대각선으로 하여 반으로 나뉩니다. 그 절반이 사각형 $ABCD$에 들어가므로

$$
\begin{aligned}
S &= \frac{1}{2}\square EFGH \\
&= \frac{1}{2}ab\sin x
\end{aligned}
$$

$x$가 둔각이면 같은 방법으로 $S = \dfrac{1}{2}ab\sin(180^\circ - x)$입니다.

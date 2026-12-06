---
title: 내접원의 반지름과 삼각형의 넓이
level: middle
grade: 중2
category: 삼각형의 성질
summary: 내접원의 반지름이 r이고 세 변의 길이가 a, b, c인 삼각형의 넓이는 ½r(a+b+c)입니다. 내심을 꼭짓점으로 하는 세 삼각형으로 나누어 구합니다.
formula: '\triangle ABC = \frac{1}{2}r(a + b + c)'
formulas:
  - name: 내접원의 반지름과 삼각형의 넓이
    tex: '\triangle ABC = \frac{1}{2}r(a + b + c)'
    note: '$r$: 내접원의 반지름, $a = \overline{BC}$, $b = \overline{CA}$, $c = \overline{AB}$'
  - name: 내접원의 반지름
    tex: 'r = \frac{2 \times \triangle ABC}{a + b + c}'
  - name: 직각삼각형의 내접원의 반지름
    tex: 'r = \frac{a + b - c}{2}'
    note: '$\angle C = 90^\circ$인 직각삼각형에서 $c$는 빗변의 길이, $a$, $b$는 나머지 두 변의 길이'
points:
  - '$\triangle ABC = \triangle IBC + \triangle ICA + \triangle IAB$이고, 세 삼각형의 높이는 모두 $r$'
  - '말로 하면 (삼각형의 넓이) $= \dfrac{1}{2} \times (\text{내접원의 반지름}) \times (\text{둘레})$'
  - '직각삼각형에서는 직각인 꼭짓점 $C$, 두 접점, 내심 $I$가 한 변이 $r$인 **정사각형**을 이룸'
order: 425
figure: |
  size 300 260
  point A 5 12 n
  point B 0 0 sw
  point C 14 0 se
  point I 6 4 ne dot
  point E 6 0 s
  poly A-B-C
  circle I 4
  seg I-E
  right C E I
  label I-E "r" in
  text 10.5 -0.9 "a"
  text 12.5 3.5 "b"
  text 0.6 4.0 "c"
prerequisites: [middle/incenter, middle/incircle-tangent-length]
---

## 개념

삼각형의 내접원의 반지름 $r$과 세 변의 길이 $a$, $b$, $c$를 알면 삼각형의 넓이를 구할 수 있고, 거꾸로 넓이와 세 변의 길이를 알면 내접원의 반지름을 구할 수 있습니다.

$$
\triangle ABC = \frac{1}{2}r(a + b + c), \quad r = \frac{2 \times \triangle ABC}{a + b + c}
$$

## 왜 그럴까?

**1단계.** 내심 $I$와 세 꼭짓점을 이어 $\triangle ABC$를 세 삼각형 $\triangle IBC$, $\triangle ICA$, $\triangle IAB$로 나눕니다.

```figure
size 300 260
caption △IBC, △ICA, △IAB로 나누기
point A 5 12 n
point B 0 0 sw
point C 14 0 se
point I 6 4 e
point D 2.3077 5.5385 w
point E 6 0 s
point F 9.2 6.4 ne
fill I-B-C 1
fill I-C-A 2
fill I-A-B 3
poly A-B-C
seg I-A I-B I-C
dash I-D I-E I-F
right A D I
right C E I
right C F I
text 10.5 -0.9 "a"
text 12.5 3.5 "b"
text 0.6 4.0 "c"
```

**2단계.** 원의 접선은 접점을 지나는 반지름과 수직이므로 $\overline{IE} \perp \overline{BC}$, $\overline{IF} \perp \overline{CA}$, $\overline{ID} \perp \overline{AB}$입니다. 즉 세 삼각형의 밑변을 각각 $a$, $b$, $c$로 보면 높이는 모두 반지름 $r$입니다.

**3단계.** 세 삼각형의 넓이를 더하면

$$
\begin{aligned}
\triangle ABC &= \frac{1}{2}ar + \frac{1}{2}br + \frac{1}{2}cr \\
&= \frac{1}{2}r(a + b + c)
\end{aligned}
$$

## 직각삼각형의 내접원의 반지름

$\angle C = 90^\circ$인 직각삼각형 $ABC$에서 $a = \overline{BC}$, $b = \overline{CA}$, 빗변 $c = \overline{AB}$라 하고, 내접원과 세 변의 접점을 $D$, $E$, $F$라고 합니다.

```figure
caption ∠C = 90°: 사각형 IECF는 정사각형
point C 0 0 sw
point B 21 0 se
point A 0 20 nw
point I 6 6 ne dot
point E 6 0 s
point F 0 6 w
point D 10.138 10.345 ne
fill I-E-C-F 1
poly A-B-C
circle I 6
seg I-E I-F
right B C A
right C E I
right C F I
ticks 2 B-E B-D
ticks 3 A-F A-D
```

**1단계.** $\angle C = \angle IEC = \angle IFC = 90^\circ$이고 $\overline{IE} = \overline{IF} = r$이므로 사각형 $IECF$는 한 변의 길이가 $r$인 정사각형입니다. 따라서 $\overline{CE} = \overline{CF} = r$입니다.

**2단계.** [접선의 길이](../incircle-tangent-length/)가 같으므로

$$
\begin{aligned}
\overline{BD} &= \overline{BE} = a - r \\
\overline{AD} &= \overline{AF} = b - r
\end{aligned}
$$

**3단계.** $c = \overline{BD} + \overline{AD} = (a - r) + (b - r)$이므로

$$
r = \frac{a + b - c}{2}
$$

넓이 공식으로 구해도 같습니다. 직각삼각형의 넓이는 $\dfrac{1}{2}ab$이므로 $\dfrac{1}{2}ab = \dfrac{1}{2}r(a + b + c)$, 즉 $r = \dfrac{ab}{a + b + c}$입니다.

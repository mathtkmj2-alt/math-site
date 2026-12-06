---
title: 삼각형의 내접원의 성질
level: middle
grade: 중3
category: 원의 성질
summary: 원 O가 삼각형 ABC의 내접원이면 각 꼭짓점에서 두 접점까지의 거리가 같습니다. 그래서 둘레는 2(x+y+z)이고, 반지름이 r이면 넓이는 ½r(a+b+c)입니다.
formula: '\begin{aligned}&\overline{AD} = \overline{AF},\ \overline{BD} = \overline{BE},\ \overline{CE} = \overline{CF} \\ &a + b + c = 2(x + y + z) \\ &\triangle ABC = \frac{1}{2}r(a + b + c)\end{aligned}'
formulas:
  - name: 꼭짓점에서 두 접점까지의 길이
    tex: '\begin{aligned}&\overline{AD} = \overline{AF},\ \overline{BD} = \overline{BE} \\ &\overline{CE} = \overline{CF}\end{aligned}'
    note: '원 $O$가 $\triangle ABC$의 내접원이고 $D$, $E$, $F$가 $\overline{AB}$, $\overline{BC}$, $\overline{CA}$ 위의 접점일 때'
  - name: 삼각형의 둘레의 길이
    tex: 'a + b + c = 2(x + y + z)'
    note: '$x = \overline{AD} = \overline{AF}$, $y = \overline{BD} = \overline{BE}$, $z = \overline{CE} = \overline{CF}$'
  - name: 삼각형의 넓이
    tex: '\triangle ABC = \frac{1}{2}r(a + b + c)'
    note: '$r$: 내접원의 반지름, $a = \overline{BC}$, $b = \overline{CA}$, $c = \overline{AB}$'
points:
  - '원 밖의 한 점에서 그은 두 접선의 길이는 같으므로 꼭짓점마다 두 접선의 길이가 같음'
  - '$a = y + z$, $b = z + x$, $c = x + y$'
  - '$\triangle ABC = \triangle OBC + \triangle OCA + \triangle OAB$이고 세 삼각형의 높이는 모두 $r$'
order: 633
figure: |
  size 300 260
  point A 5 12 n
  point B 0 0 sw
  point C 14 0 se
  point O 6 4 e dot
  point D 2.3077 5.5385 nw
  point E 6 0 s
  point F 9.2 6.4 ne
  poly A-B-C
  circle O 4
  seg O-E
  right O E C
  label A-D "x"
  label A-F "x"
  label B-D "y"
  label B-E "y"
  label C-E "z"
  label C-F "z"
  text 6.4 2 "r"
prerequisites: [middle/tangent-properties, middle/incircle-tangent-length, middle/incircle-area]
---

## 개념

삼각형의 세 변에 모두 접하는 원을 그 삼각형의 **내접원**이라고 합니다. 원 $O$가 $\triangle ABC$의 내접원이고 세 접점이 $D$, $E$, $F$일 때, 각 꼭짓점은 원 밖의 점이므로 [원의 접선의 길이](../tangent-properties/)의 성질을 쓸 수 있습니다.

## 왜 그럴까?

**① 접선의 길이.** 꼭짓점 $A$에서 원 $O$에 그은 두 접선의 접점이 $D$, $F$이므로 $\overline{AD} = \overline{AF}$입니다. $B$, $C$에서도 같은 방법으로 $\overline{BD} = \overline{BE}$, $\overline{CE} = \overline{CF}$입니다.

**② 둘레의 길이.** 각 변이 두 접선의 길이로 나뉘므로

$$
\begin{aligned}
a + b + c &= (y + z) + (z + x) + (x + y) \\
&= 2(x + y + z)
\end{aligned}
$$

```figure
caption 세 삼각형 OBC, OCA, OAB의 높이는 모두 r
size 300 260
point A 5 12 n
point B 0 0 sw
point C 14 0 se
point O 6 4 n dot
point D 2.3077 5.5385 nw
point E 6 0 s
point F 9.2 6.4 ne
fill O-B-C 1
fill O-C-A 2
fill O-A-B 3
poly A-B-C
circle O 4
seg O-A O-B O-C O-D O-E O-F
right O E C
right O F A
right O D B
```

**③ 넓이.** 접선은 접점을 지나는 반지름과 수직이므로 $\overline{OD}$, $\overline{OE}$, $\overline{OF}$는 각각 $\triangle OAB$, $\triangle OBC$, $\triangle OCA$의 높이이고 길이는 모두 $r$입니다.

$$
\begin{aligned}
\triangle ABC &= \triangle OBC + \triangle OCA + \triangle OAB \\
&= \frac{1}{2}ar + \frac{1}{2}br + \frac{1}{2}cr \\
&= \frac{1}{2}r(a + b + c)
\end{aligned}
$$

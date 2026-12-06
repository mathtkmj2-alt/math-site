---
title: 피타고라스 정리를 이용한 도형의 성질
level: middle
grade: 중2
category: 피타고라스 정리
summary: 직각삼각형 안의 두 점, 두 대각선이 직교하는 사각형, 직사각형 안의 한 점에서 '마주 보는 두 선분의 제곱의 합이 같다'는 성질을 피타고라스 정리로 이끌어 냅니다.
formula: '\overline{DE}^2 + \overline{BC}^2 = \overline{BE}^2 + \overline{CD}^2'
formulas:
  - name: 직각삼각형 안의 두 점
    tex: '\overline{DE}^2 + \overline{BC}^2 = \overline{BE}^2 + \overline{CD}^2'
    note: '$\angle A = 90^\circ$인 $\triangle ABC$에서 점 $D$는 $\overline{AB}$ 위, 점 $E$는 $\overline{AC}$ 위'
  - name: 두 대각선이 직교하는 사각형
    tex: '\overline{AB}^2 + \overline{CD}^2 = \overline{AD}^2 + \overline{BC}^2'
    note: '사각형 $ABCD$에서 $\overline{AC} \perp \overline{BD}$'
  - name: 직사각형 내부의 한 점
    tex: '\overline{PA}^2 + \overline{PC}^2 = \overline{PB}^2 + \overline{PD}^2'
    note: '점 $P$는 직사각형 $ABCD$의 내부의 점'
points:
  - '직각삼각형: 꼭짓점끼리 엇갈려 이은 두 선분 $\overline{BE}$, $\overline{CD}$의 제곱의 합 = 나란한 두 선분 $\overline{DE}$, $\overline{BC}$의 제곱의 합'
  - '대각선이 직교하는 사각형: **마주 보는 두 변**의 제곱의 합끼리 같습니다.'
  - '직사각형: 점 $P$에서 **마주 보는 두 꼭짓점**($A$와 $C$, $B$와 $D$)까지의 거리의 제곱의 합끼리 같습니다.'
  - '세 성질 모두 각 선분을 빗변으로 하는 직각삼각형을 찾아 피타고라스 정리를 쓰고, 같은 항끼리 묶으면 나옵니다.'
order: 455
figure: |
  size 360 170
  point A1 0 0 sw "A"
  point B1 0 4 nw "B"
  point C1 5.5 0 s "C"
  point D1 0 2.3 w "D"
  point E1 3 0 s "E"
  poly A1-B1-C1
  seg D1-E1 B1-E1 C1-D1
  right B1 A1 C1
  point A2 11.5 3 n "A"
  point B2 8.5 0 w "B"
  point C2 11.5 -2 s "C"
  point D2 13.3 0 e "D"
  point O2 11.5 0 - 
  poly A2-B2-C2-D2
  seg A2-C2 B2-D2
  right A2 O2 D2
  point A3 15.5 3.5 nw "A"
  point B3 15.5 -1.5 sw "B"
  point C3 21.5 -1.5 se "C"
  point D3 21.5 3.5 ne "D"
  point P3 17.7 0.5 s "P"
  poly A3-B3-C3-D3
  seg P3-A3 P3-B3 P3-C3 P3-D3
  para A3-D3 B3-C3
  para A3-B3 D3-C3 3
prerequisites: [middle/pythagorean-theorem]
---

## 1. 직각삼각형 안의 두 점

```figure
caption ∠A = 90°, D는 AB 위, E는 AC 위
point A 0 0 sw
point B 0 4 nw
point C 6 0 se
point D 0 2.5 w
point E 3.5 0 s
poly A-B-C
seg D-E B-E C-D
right B A C
```

$\angle A = 90^\circ$인 직각삼각형 $ABC$에서 두 점 $D$, $E$가 각각 $\overline{AB}$, $\overline{AC}$ 위에 있으면

$$
\overline{DE}^2 + \overline{BC}^2 = \overline{BE}^2 + \overline{CD}^2
$$

### 왜 그럴까?

**1단계. 왼쪽 두 선분: $\overline{DE}$, $\overline{BC}$**

```figure
caption △ADE와 △ABC는 모두 ∠A가 직각
point A 0 0 sw
point B 0 4 nw
point C 6 0 se
point D 0 2.5 w
point E 3.5 0 s
fill A-B-C 1
fill A-D-E 2
poly A-B-C
seg D-E
thick D-E B-C
right B A C
```

$\triangle ADE$와 $\triangle ABC$는 $\angle A = 90^\circ$인 직각삼각형이므로

$$
\begin{aligned}
\overline{DE}^2 &= \overline{AD}^2 + \overline{AE}^2 \\
\overline{BC}^2 &= \overline{AB}^2 + \overline{AC}^2
\end{aligned}
$$

**2단계. 오른쪽 두 선분: $\overline{BE}$, $\overline{CD}$**

```figure
caption △ABE와 △ADC도 ∠A가 직각
point A 0 0 sw
point B 0 4 nw
point C 6 0 se
point D 0 2.5 w
point E 3.5 0 s
fill A-B-E 1
fill A-D-C 2
poly A-B-C
seg B-E C-D
thick B-E C-D
right B A C
```

$\triangle ABE$와 $\triangle ADC$도 $\angle A = 90^\circ$인 직각삼각형이므로

$$
\begin{aligned}
\overline{BE}^2 &= \overline{AB}^2 + \overline{AE}^2 \\
\overline{CD}^2 &= \overline{AD}^2 + \overline{AC}^2
\end{aligned}
$$

**3단계. 묶어서 비교하기**

1단계의 두 식을 더한 것과 2단계의 두 식을 더한 것은 모두 $\overline{AD}^2 + \overline{AE}^2 + \overline{AB}^2 + \overline{AC}^2$입니다.

$$
\begin{aligned}
\overline{DE}^2 + \overline{BC}^2
&= (\overline{AD}^2 + \overline{AE}^2) \\
&\quad + (\overline{AB}^2 + \overline{AC}^2) \\
&= (\overline{AB}^2 + \overline{AE}^2) \\
&\quad + (\overline{AD}^2 + \overline{AC}^2) \\
&= \overline{BE}^2 + \overline{CD}^2
\end{aligned}
$$

## 2. 두 대각선이 직교하는 사각형

```figure
caption AC ⊥ BD, 대각선의 교점 O
point A 0 3 n
point B -4 0 w
point C 0 -2.5 s
point D 2 0 e
point O 0 0 sw
fill A-B-O 1
fill C-D-O 1
fill A-D-O 2
fill B-C-O 2
poly A-B-C-D
seg A-C B-D
right A O D
label A-O "a" in
label B-O "b"
label C-O "c" in
label D-O "d" 
```

사각형 $ABCD$에서 두 대각선 $\overline{AC}$, $\overline{BD}$가 점 $O$에서 직교하면

$$
\overline{AB}^2 + \overline{CD}^2 = \overline{AD}^2 + \overline{BC}^2
$$

즉 **마주 보는 두 변의 길이의 제곱의 합**이 서로 같습니다.

### 왜 그럴까?

$\overline{OA} = a$, $\overline{OB} = b$, $\overline{OC} = c$, $\overline{OD} = d$라 합니다. 두 대각선이 직교하므로 점 $O$ 주위의 네 삼각형은 모두 $O$에서 직각인 직각삼각형입니다. 피타고라스 정리에 의해

$$
\begin{aligned}
\overline{AB}^2 &= a^2 + b^2, & \overline{CD}^2 &= c^2 + d^2 \\
\overline{AD}^2 &= a^2 + d^2, & \overline{BC}^2 &= b^2 + c^2
\end{aligned}
$$

따라서

$$
\begin{aligned}
\overline{AB}^2 + \overline{CD}^2 &= a^2 + b^2 + c^2 + d^2 \\
&= \overline{AD}^2 + \overline{BC}^2
\end{aligned}
$$

그림에서 파란 두 삼각형의 빗변($\overline{AB}$, $\overline{CD}$)과 주황 두 삼각형의 빗변($\overline{AD}$, $\overline{BC}$)이 각각 짝입니다.

## 3. 직사각형 내부의 한 점

```figure
caption 직사각형 ABCD의 내부의 점 P
size 280 210
point A 0 5 nw
point B 0 0 sw
point C 7 0 se
point D 7 5 ne
point P 2.5 1.8 s
point H 2.5 5 n
point F 2.5 0 s
point E 0 1.8 w
point G 7 1.8 e
fill A-E-P 1
fill P-F-C 1
fill E-B-P 2
fill P-G-D 2
poly A-B-C-D
dash H-F E-G
seg P-A P-B P-C P-D
label A-H "a"
label H-D "b"
label B-E "d"
label E-A "c"
para A-D B-C
para A-B D-C 3
```

직사각형 $ABCD$의 내부의 한 점 $P$에 대하여

$$
\overline{PA}^2 + \overline{PC}^2 = \overline{PB}^2 + \overline{PD}^2
$$

### 왜 그럴까?

점 $P$를 지나고 직사각형의 변에 평행한 두 선분 $\overline{HF}$, $\overline{EG}$를 긋습니다. 그러면 직사각형이 작은 직사각형 4개로 나뉘고, $\overline{AH} = \overline{BF} = \overline{EP} = a$, $\overline{HD} = \overline{FC} = \overline{PG} = b$, $\overline{AE} = \overline{HP} = \overline{DG} = c$, $\overline{EB} = \overline{PF} = \overline{GC} = d$입니다.

각 선분은 작은 직사각형의 대각선이므로, 직각삼각형의 빗변으로 보고 피타고라스 정리를 쓰면

$$
\begin{aligned}
\overline{PA}^2 &= a^2 + c^2, & \overline{PC}^2 &= b^2 + d^2 \\
\overline{PB}^2 &= a^2 + d^2, & \overline{PD}^2 &= b^2 + c^2
\end{aligned}
$$

따라서

$$
\begin{aligned}
\overline{PA}^2 + \overline{PC}^2 &= a^2 + b^2 + c^2 + d^2 \\
&= \overline{PB}^2 + \overline{PD}^2
\end{aligned}
$$

> 참고: 점 $P$가 직사각형의 바깥에 있어도 같은 방법으로 이 관계가 성립합니다.


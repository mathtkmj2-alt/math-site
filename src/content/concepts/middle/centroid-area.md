---
title: 삼각형의 무게중심과 넓이
level: middle
grade: 중2
category: 닮음의 응용
summary: 세 중선은 삼각형을 넓이가 같은 6개의 삼각형으로 나누고, 무게중심과 세 꼭짓점을 이은 세 삼각형의 넓이는 각각 전체의 1/3입니다. 평행사변형에서는 대각선을 3등분하는 데 무게중심을 씁니다.
formula: '\begin{aligned}&(\text{6개의 작은 삼각형}) = \tfrac{1}{6}\triangle ABC \\ &\triangle GAB = \triangle GBC = \triangle GCA = \tfrac{1}{3}\triangle ABC \\ &\overline{BP} = \overline{PQ} = \overline{QD} = \tfrac{1}{3}\overline{BD}\end{aligned}'
formulas:
  - name: 세 중선이 나눈 6개의 삼각형
    tex: '\begin{aligned}&\triangle GAF = \triangle GBF = \triangle GBD \\ &= \triangle GCD = \triangle GCE = \triangle GAE \\ &= \tfrac{1}{6}\triangle ABC\end{aligned}'
  - name: 무게중심과 세 꼭짓점을 이은 삼각형
    tex: '\triangle GAB = \triangle GBC = \triangle GCA = \tfrac{1}{3}\triangle ABC'
  - name: 평행사변형의 대각선 3등분
    tex: '\overline{BP} = \overline{PQ} = \overline{QD} = \tfrac{1}{3}\overline{BD}'
    note: '평행사변형 $ABCD$에서 $M$, $N$은 $\overline{BC}$, $\overline{CD}$의 중점, $P$, $Q$는 $\overline{AM}$, $\overline{AN}$과 $\overline{BD}$의 교점'
  - name: 평행사변형에서 나뉜 선분의 비
    tex: '\overline{BP} : \overline{PO} : \overline{OQ} : \overline{QD} = 2 : 1 : 1 : 2'
  - name: 평행사변형에서 중점을 이은 선분
    tex: '\overline{MN} = \tfrac{1}{2}\overline{BD}'
  - name: 평행사변형에서 생기는 세 삼각형의 넓이
    tex: '\begin{aligned}&\triangle ABP = \triangle APQ = \triangle AQD \\ &= \tfrac{1}{6}\square ABCD\end{aligned}'
points:
  - '$G$는 $\triangle ABC$의 무게중심, $D$, $E$, $F$는 $\overline{BC}$, $\overline{CA}$, $\overline{AB}$의 중점'
  - '세 중선에 의해 삼각형의 넓이는 **6등분**됨'
  - '$\triangle GAB$, $\triangle GBC$, $\triangle GCA$는 넓이는 같지만 **합동은 아님**'
  - '$\square AFGE = \triangle GAF + \triangle GAE = \frac{1}{3}\triangle ABC$'
  - '평행사변형 $ABCD$에서 대각선의 교점 $O$에 대해 $P$는 $\triangle ABC$의 무게중심, $Q$는 $\triangle ACD$의 무게중심'
order: 447
figure: |
  point A 3 6 n
  point B 0 0 sw
  point C 9 0 se
  point D 4.5 0 s
  point E 6 3 ne
  point F 1.5 3 nw
  point G 4 2 se
  fill G-A-F 1
  fill G-B-D 1
  fill G-C-E 1
  fill G-F-B 2
  fill G-D-C 2
  fill G-E-A 2
  poly A-B-C
  seg A-D B-E C-F
  ticks 1 B-D D-C
  ticks 2 C-E E-A
  ticks 3 A-F F-B
prerequisites: [middle/centroid, middle/parallelogram-properties]
---

## 무게중심과 넓이

점 $G$가 $\triangle ABC$의 무게중심이면

1. 세 중선에 의해 $\triangle ABC$의 넓이는 6등분됩니다.

$$
\begin{aligned}
&\triangle GAF = \triangle GBF = \triangle GBD \\
&= \triangle GCD = \triangle GCE = \triangle GAE = \tfrac{1}{6}\triangle ABC
\end{aligned}
$$

2. 무게중심과 세 꼭짓점을 이어서 생기는 세 삼각형의 넓이는 같습니다.

$$
\triangle GAB = \triangle GBC = \triangle GCA = \frac{1}{3}\triangle ABC
$$

세 삼각형은 넓이만 같을 뿐, 모양이 다르므로 합동은 아닙니다.

## 왜 그럴까? (6등분)

**1단계. 중선은 넓이를 이등분합니다.** $\overline{BD} = \overline{DC}$이고 높이가 같으므로

```figure
caption △ABD = ½△ABC
point A 3 6 n
point B 0 0 sw
point C 9 0 se
point D 4.5 0 s
point G 4 2 se
fill A-B-D 1
poly A-B-C
seg A-D
ticks 1 B-D D-C
```

$$
\triangle ABD = \frac{1}{2}\triangle ABC
$$

**2단계. $\overline{AG} : \overline{GD} = 2 : 1$을 씁니다.** $\triangle ABG$(파랑)와 $\triangle GBD$(주황)는 꼭짓점 $B$를 함께 쓰고 밑변 $\overline{AG}$, $\overline{GD}$가 한 직선 위에 있으므로 높이가 같습니다. 그래서 넓이의 비는 밑변의 비 $2 : 1$입니다.

```figure
caption △ABG : △GBD = AG : GD = 2 : 1
point A 3 6 n
point B 0 0 sw
point C 9 0 se
point D 4.5 0 s
point G 4 2 se
fill A-B-G 1
fill G-B-D 2
poly A-B-C
seg A-D B-G
label A-G "2"
label G-D "1"
```

$$
\begin{aligned}
\triangle GBD &= \frac{1}{3}\triangle ABD \\
&= \frac{1}{3} \times \frac{1}{2}\triangle ABC \\
&= \frac{1}{6}\triangle ABC
\end{aligned}
$$

**3단계.** 나머지 다섯 삼각형도 같은 방법(다른 중선과 다른 꼭짓점)으로 각각 $\dfrac{1}{6}\triangle ABC$입니다.

## 왜 그럴까? (3등분)

```figure
caption △GAB, △GBC, △GCA는 각각 작은 삼각형 2개
point A 3 6 n
point B 0 0 sw
point C 9 0 se
point D 4.5 0 s
point E 6 3 ne
point F 1.5 3 nw
point G 4 2 se
fill G-A-B 1
fill G-B-C 2
fill G-C-A 3
poly A-B-C
seg G-A G-B G-C
dash G-D G-E G-F
```

$\triangle GAB$는 작은 삼각형 $\triangle GAF$와 $\triangle GBF$로 이루어지므로

$$
\triangle GAB = \frac{1}{6}\triangle ABC + \frac{1}{6}\triangle ABC = \frac{1}{3}\triangle ABC
$$

$\triangle GBC$, $\triangle GCA$도 같은 방법으로 $\dfrac{1}{3}\triangle ABC$입니다. 같은 이유로 사각형 $AFGE$의 넓이도 작은 삼각형 2개, 즉 $\dfrac{1}{3}\triangle ABC$입니다.

## 평행사변형에서 삼각형의 무게중심의 활용

```figure
size 300 180
caption 평행사변형 ABCD, M, N은 BC, CD의 중점
point A 2 5 nw
point B 0 0 sw
point C 8 0 se
point D 10 5 ne
point M 4 0 s
point N 9 2.5 e
point O 5 2.5 s
point P 3.333 1.667 s
point Q 6.667 3.333 n
poly A-B-C-D
seg B-D A-M A-N M-N
dash A-C
ticks 1 B-M M-C
ticks 2 C-N N-D
point V 6 0 -
para A-D B-V 3
para A-B N-D
```

평행사변형 $ABCD$에서 $\overline{BC}$, $\overline{CD}$의 중점을 각각 $M$, $N$이라 하고, 두 대각선 $\overline{AC}$, $\overline{BD}$의 교점을 $O$, $\overline{AM}$, $\overline{AN}$이 대각선 $\overline{BD}$와 만나는 점을 각각 $P$, $Q$라 하면

1. $P$는 $\triangle ABC$의 무게중심, $Q$는 $\triangle ACD$의 무게중심입니다.
2. $\overline{BP} = \overline{PQ} = \overline{QD} = \dfrac{1}{3}\overline{BD}$
3. $\overline{BP} : \overline{PO} : \overline{OQ} : \overline{QD} = 2 : 1 : 1 : 2$
4. $\overline{MN} = \dfrac{1}{2}\overline{BD}$
5. $\triangle ABP = \triangle APQ = \triangle AQD = \dfrac{1}{6}\square ABCD$

**1단계. $P$는 $\triangle ABC$의 무게중심.** 평행사변형의 두 대각선은 서로를 이등분하므로 $\overline{AO} = \overline{OC}$입니다. 그러면 $\overline{BO}$와 $\overline{AM}$은 모두 $\triangle ABC$의 중선이고, 그 교점 $P$는 무게중심입니다.

```figure
size 300 180
caption △ABC의 두 중선 BO, AM의 교점 P
point A 2 5 nw
point B 0 0 sw
point C 8 0 se
point D 10 5 ne
point M 4 0 s
point O 5 2.5 n
point P 3.333 1.667 s
fill A-B-C 1
poly A-B-C-D
seg B-O A-M A-C
ticks 1 B-M M-C
ticks 2 A-O O-C
point V 6 0 -
para A-D B-V 3
para A-B D-C
```

따라서 $\overline{BP} : \overline{PO} = 2 : 1$입니다.

**2단계. $Q$는 $\triangle ACD$의 무게중심.** 마찬가지로 $\overline{DO}$와 $\overline{AN}$은 $\triangle ACD$의 중선이므로 그 교점 $Q$는 무게중심이고 $\overline{DQ} : \overline{QO} = 2 : 1$입니다.

```figure
size 300 180
caption △ACD의 두 중선 DO, AN의 교점 Q
point A 2 5 nw
point B 0 0 sw
point C 8 0 se
point D 10 5 ne
point N 9 2.5 e
point O 5 2.5 s
point Q 6.667 3.333 n
fill A-C-D 2
poly A-B-C-D
seg D-O A-N A-C
ticks 1 C-N N-D
ticks 2 A-O O-C
para A-D B-C 3
para A-B N-D
```

**3단계. 대각선 3등분.** $\overline{BO} = \overline{OD}$이고, 둘 다 $2 : 1$로 나뉘므로 $\overline{BO} = \overline{OD} = 3k$로 두면

$$
\overline{BP} = 2k,\ \overline{PO} = k,\ \overline{OQ} = k,\ \overline{QD} = 2k
$$

즉 $\overline{BP} : \overline{PO} : \overline{OQ} : \overline{QD} = 2 : 1 : 1 : 2$이고, $\overline{BP} = \overline{PQ} = \overline{QD} = 2k = \dfrac{1}{3}\overline{BD}$입니다.

**4단계. $\overline{MN}$.** $\triangle CBD$에서 $M$, $N$은 두 변 $\overline{CB}$, $\overline{CD}$의 중점이므로 $\overline{MN} \parallel \overline{BD}$, $\overline{MN} = \dfrac{1}{2}\overline{BD}$입니다.

```figure
size 300 180
caption △CBD에서 MN = ½BD
point A 2 5 nw
point B 0 0 sw
point C 8 0 se
point D 10 5 ne
point M 4 0 s
point N 9 2.5 e
fill B-C-D 3
poly A-B-C-D
thick B-D M-N
ticks 1 B-M M-C
ticks 2 C-N N-D
point V 6 0 -
para A-D B-V 3
para M-N B-D 4
para A-B N-D
```

**5단계. 넓이.** $\triangle ABP$, $\triangle APQ$, $\triangle AQD$는 꼭짓점 $A$를 함께 쓰고 밑변 $\overline{BP} = \overline{PQ} = \overline{QD}$가 한 직선 $BD$ 위에 있으므로 넓이가 같습니다.

```figure
size 300 180
caption △ABP = △APQ = △AQD = ⅓△ABD
point A 2 5 nw
point B 0 0 sw
point C 8 0 se
point D 10 5 ne
point P 3.333 1.667 s
point Q 6.667 3.333 se
fill A-B-P 1
fill A-P-Q 2
fill A-Q-D 3
poly A-B-C-D
seg B-D A-P A-Q
ticks 1 B-P P-Q Q-D
para A-D B-C 3
para A-B D-C
```

$\triangle ABD = \dfrac{1}{2}\square ABCD$이므로 각각

$$
\frac{1}{3}\triangle ABD = \frac{1}{3} \times \frac{1}{2}\square ABCD = \frac{1}{6}\square ABCD
$$

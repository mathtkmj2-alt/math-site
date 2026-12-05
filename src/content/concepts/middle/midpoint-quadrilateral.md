---
title: 사각형의 네 변의 중점을 연결한 사각형
level: middle
grade: 중2
category: 닮음의 응용
summary: 어떤 사각형이든 네 변의 중점을 차례로 이으면 평행사변형이 되고, 그 둘레는 두 대각선의 길이의 합과 같습니다. 처음 사각형의 대각선에 따라 마름모, 직사각형, 정사각형이 되기도 합니다.
formula: '\begin{aligned}&\overline{EF} = \overline{HG} = \tfrac{1}{2}\overline{AC} \\ &\overline{EH} = \overline{FG} = \tfrac{1}{2}\overline{BD} \\ &(\square EFGH\text{의 둘레}) = \overline{AC} + \overline{BD}\end{aligned}'
formulas:
  - name: 대각선 AC에 평행한 두 변
    tex: '\overline{EF} \parallel \overline{AC} \parallel \overline{HG},\ \ \overline{EF} = \overline{HG} = \tfrac{1}{2}\overline{AC}'
  - name: 대각선 BD에 평행한 두 변
    tex: '\overline{EH} \parallel \overline{BD} \parallel \overline{FG},\ \ \overline{EH} = \overline{FG} = \tfrac{1}{2}\overline{BD}'
  - name: 중점을 연결한 사각형의 둘레
    tex: '(\square EFGH\text{의 둘레}) = \overline{AC} + \overline{BD}'
points:
  - '$\square ABCD$에서 $E$, $F$, $G$, $H$는 각각 $\overline{AB}$, $\overline{BC}$, $\overline{CD}$, $\overline{DA}$의 중점'
  - '**어떤 사각형**이든 $\square EFGH$는 **평행사변형**'
  - '평행사변형 → 평행사변형, 직사각형 → **마름모**, 마름모 → **직사각형**'
  - '정사각형 → **정사각형**, 등변사다리꼴 → **마름모**'
  - '판단 기준: 대각선의 길이가 같으면 마름모, 대각선이 수직이면 직사각형, 둘 다이면 정사각형'
order: 244
figure: |
  point A 1 5 nw
  point B 0 0 sw
  point C 9 0 se
  point D 7 6 ne
  point E 0.5 2.5 w
  point F 4.5 0 s
  point G 8 3 e
  point H 4 5.5 n
  poly A-B-C-D
  poly E-F-G-H
  fill E-F-G-H 1
  ticks 1 A-E E-B
  ticks 2 B-F F-C
  ticks 3 C-G G-D
  ticks 4 D-H H-A
  para E-F H-G
  para E-H F-G 3
prerequisites: [middle/midpoint-theorem, middle/parallelogram-properties, middle/quadrilateral-relations]
---

## 개념

사각형 $ABCD$의 네 변 $\overline{AB}$, $\overline{BC}$, $\overline{CD}$, $\overline{DA}$의 중점을 각각 $E$, $F$, $G$, $H$라 하면

1. $\square EFGH$는 **평행사변형**입니다. 처음 사각형이 어떤 모양이든(볼록한 사각형이면) 항상 그렇습니다.
2. $\square EFGH$의 각 변은 처음 사각형의 대각선과 평행하고 길이는 대각선의 절반입니다.

$$
\begin{aligned}
&\overline{EF} = \overline{HG} = \tfrac{1}{2}\overline{AC} \\
&\overline{EH} = \overline{FG} = \tfrac{1}{2}\overline{BD}
\end{aligned}
$$

3. 그래서 둘레는 두 대각선의 길이의 합입니다.

$$
(\square EFGH\text{의 둘레}) = \overline{AC} + \overline{BD}
$$

## 왜 그럴까?

핵심은 대각선을 하나 그어 사각형을 삼각형 두 개로 나눈 뒤, 각 삼각형에서 [삼각형의 두 변의 중점을 연결한 선분](../midpoint-theorem/)의 성질을 쓰는 것입니다.

**1단계. 대각선 $\overline{AC}$를 긋고 $\triangle ABC$를 봅니다.** $E$, $F$는 $\overline{AB}$, $\overline{BC}$의 중점입니다.

```figure
caption △ABC에서 EF ∥ AC, EF = ½AC
point A 1 5 nw
point B 0 0 sw
point C 9 0 se
point D 7 6 ne
point E 0.5 2.5 w
point F 4.5 0 s
point G 8 3 e
point H 4 5.5 n
fill A-B-C 1
poly A-B-C-D
dash A-C
thick E-F
ticks 1 A-E E-B
ticks 2 B-F F-C
para E-F A-C
```

$$
\overline{EF} \parallel \overline{AC}, \quad \overline{EF} = \frac{1}{2}\overline{AC}
$$

**2단계. 같은 대각선으로 $\triangle ACD$를 봅니다.** $H$, $G$는 $\overline{DA}$, $\overline{CD}$의 중점입니다.

```figure
caption △ACD에서 HG ∥ AC, HG = ½AC
point A 1 5 nw
point B 0 0 sw
point C 9 0 se
point D 7 6 ne
point E 0.5 2.5 w
point F 4.5 0 s
point G 8 3 e
point H 4 5.5 n
fill A-C-D 2
poly A-B-C-D
dash A-C
thick H-G
ticks 3 C-G G-D
ticks 4 D-H H-A
para H-G A-C
```

$$
\overline{HG} \parallel \overline{AC}, \quad \overline{HG} = \frac{1}{2}\overline{AC}
$$

**3단계. 이제 대각선 $\overline{BD}$를 긋고 $\triangle ABD$, $\triangle BCD$를 봅니다.**

```figure
caption △ABD에서 EH = ½BD, △BCD에서 FG = ½BD
point A 1 5 nw
point B 0 0 sw
point C 9 0 se
point D 7 6 ne
point E 0.5 2.5 w
point F 4.5 0 s
point G 8 3 e
point H 4 5.5 n
fill A-B-D 1
fill B-C-D 2
poly A-B-C-D
dash B-D
thick E-H F-G
ticks 1 A-E E-B
ticks 2 B-F F-C
ticks 3 C-G G-D
ticks 4 D-H H-A
para E-H F-G B-D 3
```

$\triangle ABD$에서 $E$, $H$가 두 변의 중점이고, $\triangle BCD$에서 $F$, $G$가 두 변의 중점이므로

$$
\begin{aligned}
&\overline{EH} \parallel \overline{BD},\ \ \overline{EH} = \tfrac{1}{2}\overline{BD} \\
&\overline{FG} \parallel \overline{BD},\ \ \overline{FG} = \tfrac{1}{2}\overline{BD}
\end{aligned}
$$

**4단계. 평행사변형.** 1, 2단계에서 $\overline{EF} \parallel \overline{HG}$, $\overline{EF} = \overline{HG}$입니다. 한 쌍의 대변이 평행하고 그 길이가 같으므로 $\square EFGH$는 평행사변형입니다. (3단계까지 쓰면 두 쌍의 대변이 각각 평행하다고 해도 됩니다.)

**5단계. 둘레.**

$$
\begin{aligned}
&\overline{EF} + \overline{FG} + \overline{GH} + \overline{HE} \\
&= \tfrac{1}{2}\overline{AC} + \tfrac{1}{2}\overline{BD} + \tfrac{1}{2}\overline{AC} + \tfrac{1}{2}\overline{BD} \\
&= \overline{AC} + \overline{BD}
\end{aligned}
$$

## 사각형의 종류에 따른 결과

$\square EFGH$의 변은 대각선과 평행하고 대각선의 절반이므로, **처음 사각형의 대각선의 성질**이 그대로 $\square EFGH$의 변의 성질이 됩니다.

| 처음 사각형 | 대각선의 성질 | 중점을 이은 사각형 |
|---|---|---|
| 사각형 | (특별한 성질 없음) | 평행사변형 |
| 평행사변형 | 서로 이등분 | 평행사변형 |
| 직사각형 | 길이가 같음 | 마름모 |
| 마름모 | 서로 수직 | 직사각형 |
| 정사각형 | 길이가 같고 수직 | 정사각형 |
| 등변사다리꼴 | 길이가 같음 | 마름모 |

### 대각선의 길이가 같을 때 → 마름모 (직사각형, 등변사다리꼴)

$\overline{AC} = \overline{BD}$이면 네 변이 모두 $\dfrac{1}{2}\overline{AC}$로 같아지므로 $\square EFGH$는 마름모입니다.

```figure
caption 직사각형: AC = BD → EFGH는 마름모
point A 0 4 nw
point B 0 0 sw
point C 7 0 se
point D 7 4 ne
point E 0 2 w
point F 3.5 0 s
point G 7 2 e
point H 3.5 4 n
poly A-B-C-D
fill E-F-G-H 1
poly E-F-G-H
dash A-C B-D
ticks 1 E-F F-G G-H H-E
right A B C
para A-H B-F
para A-E D-G 3
```

```figure
caption 등변사다리꼴: AC = BD → EFGH는 마름모
point A 2 4 nw
point B 0 0 sw
point C 8 0 se
point D 6 4 ne
point E 1 2 w
point F 4 0 s
point G 7 2 e
point H 4 4 n
poly A-B-C-D
fill E-F-G-H 1
poly E-F-G-H
dash A-C B-D
ticks 1 E-F F-G G-H H-E
ticks 2 A-B D-C
para A-H B-F
```

### 대각선이 수직일 때 → 직사각형 (마름모)

마름모는 두 대각선이 수직입니다. $\overline{EF} \parallel \overline{AC}$, $\overline{EH} \parallel \overline{BD}$이고 $\overline{AC} \perp \overline{BD}$이므로 $\overline{EF} \perp \overline{EH}$, 즉 $\angle HEF = 90^\circ$입니다. 한 내각이 직각인 평행사변형이므로 직사각형입니다.

```figure
caption 마름모: AC ⊥ BD → EFGH는 직사각형
point A 0 3 n
point B -4 0 w
point C 0 -3 s
point D 4 0 e
point O 0 0 se
point E -2 1.5 nw
point F -2 -1.5 sw
point G 2 -1.5 se
point H 2 1.5 ne
poly A-B-C-D
fill E-F-G-H 1
poly E-F-G-H
dash A-C B-D
right A O D
right H E F
right E F G
ticks 1 A-B B-C C-D D-A
para A-E D-G
para A-H B-F 3
```

### 둘 다일 때 → 정사각형 (정사각형)

정사각형은 대각선의 길이가 같고 서로 수직이므로, 네 변의 길이가 같고(마름모) 한 내각이 직각인(직사각형) 사각형, 즉 정사각형이 됩니다.

```figure
caption 정사각형 → EFGH도 정사각형
point A 0 4 nw
point B 0 0 sw
point C 4 0 se
point D 4 4 ne
point E 0 2 w
point F 2 0 s
point G 4 2 e
point H 2 4 n
poly A-B-C-D
fill E-F-G-H 1
poly E-F-G-H
dash A-C B-D
ticks 1 E-F F-G G-H H-E
right H E F
para A-H B-F
para A-E D-G 3
```

평행사변형은 대각선이 서로를 이등분할 뿐 길이가 같거나 수직이라는 보장이 없으므로, 일반적으로는 평행사변형 그대로입니다.

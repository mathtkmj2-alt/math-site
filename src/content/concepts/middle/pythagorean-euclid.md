---
title: 피타고라스 정리의 설명 - 유클리드의 방법
level: middle
grade: 중2
category: 피타고라스 정리
summary: 직각삼각형의 세 변 위에 정사각형을 그리고, 넓이가 같은 삼각형으로 차례로 바꾸어 빗변 위 정사각형의 넓이가 나머지 두 정사각형의 넓이의 합과 같음을 보입니다.
formula: '\overline{AB}^2 = \overline{AC}^2 + \overline{BC}^2'
formulas:
  - name: 빗변 쪽 정사각형의 왼쪽 부분
    tex: '\square ACDE = \square AFKJ'
  - name: 빗변 쪽 정사각형의 오른쪽 부분
    tex: '\square CBHI = \square JKGB'
  - name: 세 정사각형의 넓이 관계
    tex: '\square AFGB = \square ACDE + \square CBHI'
  - name: 피타고라스 정리
    tex: '\overline{AB}^2 = \overline{AC}^2 + \overline{BC}^2'
points:
  - '$\angle C = 90^\circ$인 직각삼각형 $ABC$의 세 변 위에 정사각형 $ACDE$, $CBHI$, $AFGB$를 그리고, $C$에서 $\overline{AB}$에 내린 수선의 발을 $J$, 그 연장선과 $\overline{FG}$의 교점을 $K$라 합니다.'
  - '**넓이가 같은 삼각형**: 밑변이 같고, 꼭짓점이 밑변과 평행한 직선 위에 있으면 높이가 같으므로 넓이가 같습니다.'
  - '넓이 바꾸기 순서: $\triangle EAC = \triangle EAB = \triangle CAF = \triangle JAF$ (평행선 → SAS 합동 → 평행선)'
  - '$\triangle EAB \equiv \triangle CAF$ (SAS 합동): $\overline{EA} = \overline{CA}$, $\overline{AB} = \overline{AF}$, $\angle EAB = 90^\circ + \angle CAB = \angle CAF$'
  - '$\square ACDE = 2\triangle EAC = 2\triangle JAF = \square AFKJ$, 같은 방법으로 $\square CBHI = \square JKGB$'
order: 452
figure: |
  size 280 300
  point A 0 0 w
  point B 5 0 e
  point C 3.2 2.4 n
  point D 0.8 5.6 n
  point E -2.4 3.2 w
  point H 7.4 1.8 e
  point I 5.6 4.2 n
  point F 0 -5 sw
  point G 5 -5 se
  point J 3.2 0 nw
  point K 3.2 -5 s
  fill A-C-D-E 1
  fill C-B-H-I 2
  fill A-F-K-J 1
  fill J-K-G-B 2
  right C J B
  poly A-C-D-E C-B-H-I A-F-G-B
  seg C-K
  right A C B
prerequisites: [middle/pythagorean-theorem, middle/triangle-congruence]
---

## 그림 설정

$\angle C = 90^\circ$인 직각삼각형 $ABC$의 세 변을 각각 한 변으로 하는 정사각형 $ACDE$, $CBHI$, $AFGB$를 삼각형 바깥쪽에 그립니다. 꼭짓점 $C$에서 빗변 $\overline{AB}$에 내린 수선의 발을 $J$, 이 수선을 늘인 직선이 $\overline{FG}$와 만나는 점을 $K$라 합니다. 그러면 빗변 위의 정사각형 $AFGB$는 직사각형 $AFKJ$와 $JKGB$로 나뉩니다.

목표는 다음 두 가지입니다(같은 색끼리 넓이가 같음).

$$
\begin{aligned}
&\square ACDE = \square AFKJ \\
&\square CBHI = \square JKGB
\end{aligned}
$$

이 둘을 더하면 $\square AFGB = \square ACDE + \square CBHI$, 즉 $\overline{AB}^2 = \overline{AC}^2 + \overline{BC}^2$입니다.

## 미리 알아 둘 성질: 넓이가 같은 삼각형

```figure
caption l ∥ m이면 △PQR = △PQS
size 260 160
point P 0 0 sw
point Q 4 0 se
point R 1 3 n
point S 5 3 n
point L1 -1 3 -
point L2 6.5 3 -
point M1 -1 0 -
point M2 6.5 0 -
fill P-Q-R 1
fill P-Q-S 2
seg L1-L2 M1-M2
para L1-L2 M1-M2
poly P-Q-R P-Q-S
text 6.3 3.4 "l"
text 6.3 0.4 "m"
```

두 삼각형의 밑변 $\overline{PQ}$가 같고, 다른 꼭짓점 $R$, $S$가 밑변과 평행한 직선 위에 있으면 두 삼각형의 높이는 두 평행선 사이의 거리로 같습니다. 따라서 두 삼각형의 넓이는 같습니다. 아래 증명은 이 성질과 SAS 합동으로 삼각형을 한 단계씩 바꿉니다.

## 왜 그럴까? (단계별 증명)

**1단계. 정사각형의 넓이를 삼각형으로**

```figure
caption 1단계: △EAC = ½ □ACDE
size 280 300
point A 0 0 w
point B 5 0 e
point C 3.2 2.4 n
point D 0.8 5.6 n
point E -2.4 3.2 w
point H 7.4 1.8 e
point I 5.6 4.2 n
point F 0 -5 sw
point G 5 -5 se
point J 3.2 0 nw
point K 3.2 -5 s
fill E-A-C 1
seg E-C
poly A-C-D-E C-B-H-I A-F-G-B
right A C B
```

대각선 $\overline{EC}$는 정사각형 $ACDE$를 넓이가 같은 두 삼각형으로 나누므로 $\square ACDE = 2\triangle EAC$입니다.

**2단계. 평행선을 이용해 꼭짓점 옮기기**

```figure
caption 2단계: EA ∥ DB이므로 △EAC = △EAB
size 280 300
point A 0 0 w
point B 5 0 e
point C 3.2 2.4 n
point D 0.8 5.6 n
point E -2.4 3.2 w
point H 7.4 1.8 e
point I 5.6 4.2 n
point F 0 -5 sw
point G 5 -5 se
point J 3.2 0 nw
point K 3.2 -5 s
fill E-A-B 1
seg E-B
thick E-A D-B
para E-A D-C
poly A-C-D-E C-B-H-I A-F-G-B
right A C B
```

$\angle ACD = 90^\circ$, $\angle ACB = 90^\circ$이므로 세 점 $D$, $C$, $B$는 한 직선 위에 있습니다. 또 정사각형의 마주 보는 변이므로 $\overline{EA} \parallel \overline{DC}$, 즉 $\overline{EA} \parallel \overline{DB}$입니다. $\triangle EAC$와 $\triangle EAB$는 밑변 $\overline{EA}$가 같고 꼭짓점 $C$, $B$가 $\overline{EA}$와 평행한 직선 $DB$ 위에 있으므로

$$
\triangle EAC = \triangle EAB
$$

**3단계. SAS 합동으로 돌리기**

```figure
caption 3단계: △EAB ≡ △CAF (SAS 합동)
size 280 300
point A 0 0 w
point B 5 0 e
point C 3.2 2.4 n
point D 0.8 5.6 n
point E -2.4 3.2 w
point H 7.4 1.8 e
point I 5.6 4.2 n
point F 0 -5 sw
point G 5 -5 se
point J 3.2 0 nw
point K 3.2 -5 s
fill E-A-B 1
fill C-A-F 2
seg E-B C-F
ticks 1 E-A A-C
ticks 2 A-B A-F
poly A-C-D-E C-B-H-I A-F-G-B
right A C B
```

$\triangle EAB$와 $\triangle CAF$에서

- $\overline{EA} = \overline{CA}$ (정사각형 $ACDE$의 변)
- $\overline{AB} = \overline{AF}$ (정사각형 $AFGB$의 변)
- $\angle EAB = 90^\circ + \angle CAB = \angle CAF$

이므로 $\triangle EAB \equiv \triangle CAF$ (**SAS 합동**)이고, 넓이도 같습니다. ($\triangle CAF$는 $\triangle EAB$를 점 $A$를 중심으로 $90^\circ$ 돌린 것입니다.)

**4단계. 다시 평행선으로 꼭짓점 옮기기**

```figure
caption 4단계: AF ∥ CK이므로 △CAF = △JAF
size 280 300
point A 0 0 w
point B 5 0 e
point C 3.2 2.4 n
point D 0.8 5.6 n
point E -2.4 3.2 w
point H 7.4 1.8 e
point I 5.6 4.2 n
point F 0 -5 sw
point G 5 -5 se
point J 3.2 0 nw
point K 3.2 -5 s
fill J-A-F 2
seg C-F J-F
thick A-F C-K
para A-F C-K
right C J B
poly A-C-D-E C-B-H-I A-F-G-B
seg C-K
right A C B
```

$\overline{CK} \perp \overline{AB}$이고 $\overline{AF} \perp \overline{AB}$이므로 $\overline{AF} \parallel \overline{CK}$입니다. $\triangle CAF$와 $\triangle JAF$는 밑변 $\overline{AF}$가 같고 꼭짓점 $C$, $J$가 $\overline{AF}$와 평행한 직선 $CK$ 위에 있으므로

$$
\triangle CAF = \triangle JAF
$$

**5단계. 삼각형을 직사각형으로**

```figure
caption 5단계: △JAF = ½ □AFKJ
size 280 300
point A 0 0 w
point B 5 0 e
point C 3.2 2.4 n
point D 0.8 5.6 n
point E -2.4 3.2 w
point H 7.4 1.8 e
point I 5.6 4.2 n
point F 0 -5 sw
point G 5 -5 se
point J 3.2 0 nw
point K 3.2 -5 s
fill A-F-K-J 1
seg J-F
poly A-C-D-E C-B-H-I A-F-G-B
seg C-K
right A C B
```

대각선 $\overline{JF}$는 직사각형 $AFKJ$를 이등분하므로 $\square AFKJ = 2\triangle JAF$입니다. 1~5단계를 이으면

$$
\begin{aligned}
\square ACDE &= 2\triangle EAC = 2\triangle EAB \\
&= 2\triangle CAF = 2\triangle JAF \\
&= \square AFKJ
\end{aligned}
$$

**6단계. 오른쪽도 같은 방법으로**

```figure
caption 같은 방법: △HBC = △HBA ≡ △CBG = △JBG
size 280 300
point A 0 0 w
point B 5 0 e
point C 3.2 2.4 n
point D 0.8 5.6 n
point E -2.4 3.2 w
point H 7.4 1.8 e
point I 5.6 4.2 n
point F 0 -5 sw
point G 5 -5 se
point J 3.2 0 nw
point K 3.2 -5 s
fill H-B-A 1
fill C-B-G 2
seg H-A C-G
ticks 1 H-B B-C
ticks 2 B-A B-G
poly A-C-D-E C-B-H-I A-F-G-B
right A C B
```

이번에는 정사각형 $CBHI$에서 출발합니다. 세 점 $I$, $C$, $A$가 한 직선 위에 있고 $\overline{HB} \parallel \overline{IA}$이므로 $\triangle HBC = \triangle HBA$, $\overline{HB} = \overline{CB}$, $\overline{BA} = \overline{BG}$, $\angle HBA = 90^\circ + \angle CBA = \angle CBG$이므로 $\triangle HBA \equiv \triangle CBG$ (SAS 합동), $\overline{BG} \parallel \overline{CK}$이므로 $\triangle CBG = \triangle JBG$입니다. 따라서

$$
\square CBHI = 2\triangle HBC = 2\triangle JBG = \square JKGB
$$

**7단계. 합치기**

```figure
caption □ACDE = □AFKJ, □CBHI = □JKGB
size 280 300
point A 0 0 w
point B 5 0 e
point C 3.2 2.4 n
point D 0.8 5.6 n
point E -2.4 3.2 w
point H 7.4 1.8 e
point I 5.6 4.2 n
point F 0 -5 sw
point G 5 -5 se
point J 3.2 0 nw
point K 3.2 -5 s
fill A-C-D-E 1
fill A-F-K-J 1
fill C-B-H-I 2
fill J-K-G-B 2
poly A-C-D-E C-B-H-I A-F-G-B
seg C-K
right A C B
```

$$
\begin{aligned}
\square AFGB &= \square AFKJ + \square JKGB \\
&= \square ACDE + \square CBHI
\end{aligned}
$$

이므로 $\overline{AB}^2 = \overline{AC}^2 + \overline{BC}^2$입니다.


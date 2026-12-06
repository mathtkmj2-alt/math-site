---
title: 삼각형의 두 변의 중점을 연결한 선분
level: middle
grade: 중2
category: 닮음의 응용
summary: 삼각형의 두 변의 중점을 연결한 선분은 나머지 한 변과 평행하고 길이는 그 변의 절반입니다. 거꾸로 한 변의 중점에서 다른 변에 평행하게 그은 직선은 나머지 변의 중점을 지납니다.
formula: '\begin{aligned}&\overline{AM} = \overline{MB},\ \overline{AN} = \overline{NC} \\ &\Rightarrow \overline{MN} \parallel \overline{BC},\ \overline{MN} = \dfrac{1}{2}\overline{BC}\end{aligned}'
formulas:
  - name: 삼각형의 두 변의 중점을 연결한 선분의 성질
    tex: '\begin{aligned}&\overline{AM} = \overline{MB},\ \overline{AN} = \overline{NC} \\ &\Rightarrow \overline{MN} \parallel \overline{BC},\ \overline{MN} = \dfrac{1}{2}\overline{BC}\end{aligned}'
  - name: 한 변의 중점을 지나 다른 변에 평행한 직선
    tex: '\begin{aligned}&\overline{AM} = \overline{MB},\ \overline{MN} \parallel \overline{BC} \\ &\Rightarrow \overline{AN} = \overline{NC}\end{aligned}'
    note: '이때 $\overline{MN} = \frac{1}{2}\overline{BC}$도 성립'
points:
  - '$\triangle ABC$에서 $M$, $N$은 각각 $\overline{AB}$, $\overline{AC}$ 위의 점'
  - '중점을 연결한 선분 $\overline{MN}$은 $M$, $N$이 **없는** 변 $\overline{BC}$와 평행하고, 그 길이는 $\overline{BC}$의 $\frac{1}{2}$'
  - '거꾸로 $\overline{BC} = 2\overline{MN}$'
  - '근거: $\triangle AMN \backsim \triangle ABC$ (SAS 닮음, 닮음비 $1 : 2$)'
order: 443
figure: |
  point A 3 6 n
  point B 0 0
  point C 10 0
  point M 1.5 3 w
  point N 6.5 3 e
  poly A-B-C
  thick M-N
  ticks 1 A-M M-B
  ticks 2 A-N N-C
  label B-C "a"
  label M-N "a/2" in
  point U 4.5 3 -
  point V 5 0 -
  para U-N B-V
prerequisites: [middle/triangle-similarity, middle/triangle-proportionality]
---

## 개념

1. $\triangle ABC$에서 두 변 $\overline{AB}$, $\overline{AC}$의 중점을 각각 $M$, $N$이라 하면

$$
\overline{MN} \parallel \overline{BC}, \quad \overline{MN} = \frac{1}{2}\overline{BC}
$$

2. 거꾸로, $\overline{AB}$의 중점 $M$을 지나 $\overline{BC}$에 평행한 직선이 $\overline{AC}$와 만나는 점을 $N$이라 하면 $N$은 $\overline{AC}$의 중점입니다. 즉

$$
\overline{AM} = \overline{MB},\ \overline{MN} \parallel \overline{BC} \ \Rightarrow\ \overline{AN} = \overline{NC}
$$

이때 $M$, $N$이 두 변의 중점이 되므로 성질 1에 따라 $\overline{MN} = \dfrac{1}{2}\overline{BC}$도 성립합니다.

## 왜 그럴까? (성질 1)

**1단계. 두 삼각형을 떼어 놓고 봅니다.** 그림에서 색칠한 작은 삼각형 $\triangle AMN$과 큰 삼각형 $\triangle ABC$를 비교합니다.

```figure
caption 작은 △AMN(색칠)과 큰 △ABC
point A 3 6 n
point B 0 0
point C 10 0
point M 1.5 3 w
point N 6.5 3 e
fill A-M-N 1
thick B-C
poly A-B-C
seg M-N
ticks 1 A-M M-B
ticks 2 A-N N-C
angle M A N 1
```

$M$, $N$이 중점이므로

$$
\overline{AM} : \overline{AB} = 1 : 2, \quad \overline{AN} : \overline{AC} = 1 : 2
$$

**2단계. SAS 닮음.** 두 삼각형을 나란히 놓으면, 두 쌍의 대응변의 길이의 비가 $1 : 2$로 같고, 그 끼인각 $\angle A$는 공통입니다.

```figure
size 340 230
caption 끼인각 ∠A가 같고, 두 변의 비가 1 : 2
point A1 1.5 3 n "A"
point M1 0.75 1.5 w "M"
point N1 3.25 1.5 e "N"
point A2 9 6 n "A"
point B2 6 0 sw "B"
point C2 16 0 se "C"
fill A1-M1-N1 1
fill A2-B2-C2 2
poly A1-M1-N1
poly A2-B2-C2
angle M1 A1 N1 1
angle B2 A2 C2 1
label A1-M1 "1"
text 2.75 2.6 "1"
label A2-B2 "2"
label A2-C2 "2"
```

따라서

$$
\begin{aligned}
&\triangle AMN \backsim \triangle ABC \\
&(\text{SAS 닮음, 닮음비 } 1 : 2)
\end{aligned}
$$

**3단계. 길이.** 닮음비가 $1 : 2$이므로 대응변 $\overline{MN}$과 $\overline{BC}$의 길이의 비도 $1 : 2$입니다. 즉 $\overline{MN} = \dfrac{1}{2}\overline{BC}$입니다.

**4단계. 평행.** 닮은 도형의 대응각은 크기가 같으므로 $\angle AMN = \angle ABC$입니다.

```figure
caption ∠AMN = ∠ABC (동위각) → MN ∥ BC
point A 3 6 n
point B 0 0
point C 10 0
point M 1.5 3 w
point N 6.5 3 e
poly A-B-C
thick M-N
thick B-C
angle A M N 1
angle A B C 1
para M-N B-C
```

이 두 각은 두 직선 $MN$, $BC$가 직선 $AB$와 만나서 생기는 **동위각**입니다. 동위각의 크기가 같으면 두 직선은 평행하므로 $\overline{MN} \parallel \overline{BC}$입니다.

## 왜 그럴까? (성질 2)

**1단계.** $\overline{MN} \parallel \overline{BC}$이므로 동위각의 크기가 같습니다. $\angle AMN = \angle ABC$이고 $\angle A$는 공통입니다.

```figure
caption MN ∥ BC 이므로 ∠AMN = ∠ABC
point A 3 6 n
point B 0 0
point C 10 0
point M 1.5 3 w
point N 6.5 3 e
fill A-M-N 1
fill M-B-C-N 2
poly A-B-C
seg M-N
ticks 1 A-M M-B
angle A M N 1
angle A B C 1
angle M A N 2
para M-N B-C
```

따라서 $\triangle AMN \backsim \triangle ABC$ (**AA 닮음**)입니다.

**2단계.** $M$이 중점이므로 닮음비는 $\overline{AM} : \overline{AB} = 1 : 2$입니다. 대응변 $\overline{AN}$과 $\overline{AC}$의 비도 $1 : 2$이므로 $\overline{AN} = \dfrac{1}{2}\overline{AC}$, 즉 $\overline{AN} = \overline{NC}$입니다.

이것은 [삼각형과 평행선](../triangle-proportionality/)의 성질 $\overline{AM} : \overline{MB} = \overline{AN} : \overline{NC}$에 $\overline{AM} : \overline{MB} = 1 : 1$을 넣은 것과 같습니다.

---
title: 평행사변형이 되는 조건
level: middle
grade: 중2
category: 사각형의 성질
summary: 사각형이 두 쌍의 대변이 평행하거나, 두 쌍의 대변의 길이 또는 대각의 크기가 각각 같거나, 두 대각선이 서로를 이등분하거나, 한 쌍의 대변이 평행하고 길이가 같으면 평행사변형입니다. 다섯 조건 중 하나만 보이면 됩니다.
formula: '\begin{aligned}&\overline{AB} \parallel \overline{DC},\ \overline{AD} \parallel \overline{BC} \\ &\overline{AB} = \overline{DC},\ \overline{AD} = \overline{BC} \\ &\angle A = \angle C,\ \angle B = \angle D \\ &\overline{OA} = \overline{OC},\ \overline{OB} = \overline{OD} \\ &\overline{AD} \parallel \overline{BC},\ \overline{AD} = \overline{BC}\end{aligned}'
formulas:
  - name: 조건 ⑴ 두 쌍의 대변이 각각 평행하다 (뜻)
    tex: '\overline{AB} \parallel \overline{DC},\ \overline{AD} \parallel \overline{BC}'
  - name: 조건 ⑵ 두 쌍의 대변의 길이가 각각 같다
    tex: '\overline{AB} = \overline{DC},\ \overline{AD} = \overline{BC}'
  - name: 조건 ⑶ 두 쌍의 대각의 크기가 각각 같다
    tex: '\angle A = \angle C,\ \angle B = \angle D'
  - name: 조건 ⑷ 두 대각선이 서로 다른 것을 이등분한다
    tex: '\overline{OA} = \overline{OC},\ \overline{OB} = \overline{OD}'
    note: '$O$는 두 대각선의 교점'
  - name: 조건 ⑸ 한 쌍의 대변이 평행하고 그 길이가 같다
    tex: '\overline{AD} \parallel \overline{BC},\ \overline{AD} = \overline{BC}'
    note: '평행한 바로 그 두 변의 길이가 같아야 함'
points:
  - '$\square ABCD$가 다섯 조건 중 **어느 하나**만 만족하면 평행사변형'
  - '조건 ⑸에서 $\overline{AD} \parallel \overline{BC}$, $\overline{AB} = \overline{DC}$처럼 **다른** 쌍의 길이가 같으면 평행사변형이 아닐 수 있음 (등변사다리꼴)'
  - '**활용** ($\square ABCD$가 평행사변형일 때 $\square EBFD$도 평행사변형): $\angle B$, $\angle D$의 이등분선 → 두 쌍의 대각이 같음'
  - '대각선 $\overline{AC}$ 위에 $\overline{OE} = \overline{OF}$ (또는 $\overline{AE} = \overline{CF}$) → 두 대각선이 서로를 이등분'
  - '$\overline{AE} = \overline{CF}$ ($E$는 $\overline{AB}$ 위, $F$는 $\overline{CD}$ 위) → $\overline{EB} \parallel \overline{DF}$, $\overline{EB} = \overline{DF}$'
  - '$B$, $D$에서 대각선 $\overline{AC}$에 내린 수선의 발 $E$, $F$ → $\overline{EB} \parallel \overline{DF}$, $\overline{EB} = \overline{DF}$'
order: 427
figure: |
  point A 2 4 nw
  point B 0 0 sw
  point C 7 0 se
  point D 9 4 ne
  point O 4.5 2 s
  poly A-B-C-D
  seg A-C B-D
  para A-D B-C
  para A-B D-C 3
prerequisites: [middle/parallelogram-properties, middle/triangle-congruence, middle/right-triangle-congruence]
---

## 개념

[평행사변형의 성질](../parallelogram-properties/)을 거꾸로 쓴 것입니다. 다섯 조건 중 하나만 성립하면 평행사변형이며, 조건 ⑵~⑸는 모두 "그러면 두 쌍의 대변이 평행하다"(조건 ⑴)로 이어짐을 보이면 됩니다. 이때 **엇각(또는 동위각)의 크기가 같으면 두 직선은 평행하다**는 사실을 씁니다.

## 왜 그럴까? (조건 ⑵ 두 쌍의 대변의 길이)

```figure
caption △ABC ≡ △CDA (SSS 합동)
point A 2 4 nw
point B 0 0 sw
point C 7 0 se
point D 9 4 ne
fill A-B-C 1
fill C-D-A 2
poly A-B-C-D
seg A-C
ticks 1 A-B D-C
ticks 2 A-D B-C
angle C A B 1
angle A C D 1
angle B C A 2
angle D A C 2
```

**1단계.** $\overline{AB} = \overline{CD}$, $\overline{BC} = \overline{DA}$인 $\square ABCD$에 대각선 $\overline{AC}$를 긋습니다.

**2단계.** $\triangle ABC$(파랑)와 $\triangle CDA$(주황)는 세 변이 각각 같으므로(같은 눈금, $\overline{AC}$는 공통) **SSS 합동**입니다.

**3단계.** 대응각이 같으므로 $\angle BAC = \angle DCA$(호 1개)입니다. 이 두 각은 직선 $AB$, $DC$와 $\overline{AC}$가 만드는 엇각이므로 $\overline{AB} \parallel \overline{DC}$입니다.

**4단계.** 같은 방법으로 $\angle BCA = \angle DAC$(호 2개)는 엇각이므로 $\overline{AD} \parallel \overline{BC}$입니다. 두 쌍의 대변이 평행하므로 평행사변형입니다.

## 왜 그럴까? (조건 ⑶ 두 쌍의 대각의 크기)

```figure
caption ∠EAD = ∠B (동위각), ∠EAD = ∠D (엇각)
point A 2 4 w
point B 0 0 sw
point C 7 0 se
point D 9 4 ne
point E 3 6 n
poly A-B-C-D
dash A-E
angle E A D 1
angle C B A 1
angle A D C 1
```

**1단계.** 사각형의 네 내각의 합은 $360^\circ$이고, $\angle A = \angle C$, $\angle B = \angle D$이므로

$$
\begin{aligned}
2\angle A + 2\angle B &= 360^\circ \\
\angle A + \angle B &= 180^\circ
\end{aligned}
$$

**2단계.** $\overline{BA}$의 연장선 위에 점 $E$를 잡으면 $\angle EAD + \angle BAD = 180^\circ$(평각)입니다. 1단계와 비교하면 $\angle EAD = \angle B$입니다.

**3단계.** $\angle EAD$와 $\angle B$는 직선 $AD$, $BC$와 직선 $EB$가 만드는 **동위각**이고 크기가 같으므로 $\overline{AD} \parallel \overline{BC}$입니다.

**4단계.** 또 $\angle EAD = \angle B = \angle D$이고, $\angle EAD$와 $\angle D$는 직선 $EB$, $DC$와 $\overline{AD}$가 만드는 **엇각**이므로 $\overline{AB} \parallel \overline{DC}$입니다. 따라서 평행사변형입니다.

## 왜 그럴까? (조건 ⑷ 대각선이 서로를 이등분)

```figure
caption △AOD ≡ △COB (SAS 합동)
point A 2 4 nw
point B 0 0 sw
point C 7 0 se
point D 9 4 ne
point O 4.5 2 s
fill A-O-D 1
fill C-O-B 2
poly A-B-C-D
seg A-C B-D
ticks 1 O-A O-C
ticks 2 O-B O-D
angle A O D 1
angle C O B 1
```

**1단계.** $\overline{OA} = \overline{OC}$, $\overline{OB} = \overline{OD}$이고, $\angle AOD = \angle COB$(맞꼭지각)이므로 $\triangle AOD \equiv \triangle COB$ (**SAS 합동**)입니다.

**2단계.** 대응각 $\angle OAD = \angle OCB$는 엇각이므로 $\overline{AD} \parallel \overline{BC}$입니다.

**3단계.** 같은 방법으로 $\triangle AOB \equiv \triangle COD$ (**SAS 합동**)에서 $\angle OAB = \angle OCD$(엇각)이므로 $\overline{AB} \parallel \overline{DC}$입니다. 따라서 평행사변형입니다.

## 왜 그럴까? (조건 ⑸ 한 쌍의 대변이 평행하고 길이가 같음)

```figure
caption AD ∥ BC, AD = BC → △ABC ≡ △CDA (SAS 합동)
point A 2 4 nw
point B 0 0 sw
point C 7 0 se
point D 9 4 ne
fill A-B-C 1
fill C-D-A 2
poly A-B-C-D
seg A-C
ticks 2 A-D B-C
para A-D B-C
angle B C A 2
angle D A C 2
```

**1단계.** $\overline{AD} \parallel \overline{BC}$, $\overline{AD} = \overline{BC}$인 $\square ABCD$에 대각선 $\overline{AC}$를 긋습니다.

**2단계.** $\triangle ABC$와 $\triangle CDA$에서 $\overline{BC} = \overline{DA}$, $\overline{AC}$는 공통, $\angle BCA = \angle DAC$($\overline{AD} \parallel \overline{BC}$, 엇각)이므로 **SAS 합동**입니다.

**3단계.** 대응각 $\angle BAC = \angle DCA$는 엇각이므로 $\overline{AB} \parallel \overline{DC}$입니다. 두 쌍의 대변이 평행하므로 평행사변형입니다.

### 조건 ⑸를 잘못 쓰는 경우

```figure
caption AD ∥ BC, AB = DC이지만 평행사변형이 아니다
point A 2 3 nw
point B 0 0 sw
point C 8 0 se
point D 6 3 ne
poly A-B-C-D
ticks 1 A-B D-C
para A-D B-C
```

평행한 변은 $\overline{AD}$, $\overline{BC}$인데 길이가 같은 변이 $\overline{AB}$, $\overline{DC}$이면 위 그림처럼 등변사다리꼴이 될 수 있습니다. 조건 ⑸는 **평행한 그 두 변**의 길이가 같아야 합니다.

## 조건의 활용: 평행사변형 안의 평행사변형

$\square ABCD$가 평행사변형일 때, 다음 네 경우에 만들어지는 $\square EBFD$는 모두 평행사변형입니다. 각각 어떤 조건을 쓰는지가 핵심입니다.

### ⑴ 두 각의 이등분선 → 두 쌍의 대각의 크기가 같다

```figure
caption BE, DF가 ∠B, ∠D의 이등분선
point A 2 3.464 nw
point B 0 0 sw
point C 8 0 se
point D 10 3.464 ne
point E 6 3.464 n
point F 4 0 s
fill E-B-F-D 1
poly A-B-C-D
seg B-E D-F
para A-E F-C
para A-B D-C 3
angle A B E 1
angle E B F 1
angle E D F 1
angle F D C 1
```

$\angle B = \angle D$이므로 그 절반인 $\angle EBF = \angle EDF$입니다. 또 $\angle AEB = \angle EBF$(엇각), $\angle DFC = \angle ADF = \angle EDF$(엇각)이므로

$$
\begin{aligned}
\angle BED &= 180^\circ - \angle AEB \\
&= 180^\circ - \angle DFC = \angle BFD
\end{aligned}
$$

두 쌍의 대각의 크기가 각각 같으므로(조건 ⑶) $\square EBFD$는 평행사변형입니다.

### ⑵ 대각선 위의 두 점 → 두 대각선이 서로를 이등분

```figure
caption E, F는 대각선 AC 위의 점, OE = OF
point A 2 4 nw
point B 0 0 sw
point C 7 0 se
point D 9 4 ne
point O 4.5 2 s
point E 3.25 3 n
point F 5.75 1 s
fill E-B-F-D 1
poly A-B-C-D
seg A-C B-D
poly E-B-F-D
para A-D B-C
para A-B D-C 3
ticks 1 O-E O-F
ticks 2 O-B O-D
```

평행사변형의 대각선은 서로를 이등분하므로 $\overline{OB} = \overline{OD}$입니다. 여기에 $\overline{OE} = \overline{OF}$이면 $\square EBFD$의 두 대각선 $\overline{EF}$, $\overline{BD}$가 서로를 이등분하므로(조건 ⑷) 평행사변형입니다. $\overline{AE} = \overline{CF}$인 경우도 $\overline{OE} = \overline{OA} - \overline{AE} = \overline{OC} - \overline{CF} = \overline{OF}$이므로 같습니다.

### ⑶ 마주 보는 두 변 위의 점 → 한 쌍의 대변이 평행하고 길이가 같다

```figure
caption E는 AB 위, F는 CD 위의 점, AE = CF
point A 2 4 nw
point B 0 0 sw
point C 7 0 se
point D 9 4 ne
point E 1.2 2.4 w
point F 7.8 1.6 e
fill E-B-F-D 1
poly A-B-C-D
poly E-B-F-D
para A-D B-C 3
para B-E D-F
ticks 1 A-E C-F
ticks 2 E-B F-D
```

$\overline{AB} = \overline{CD}$이고 $\overline{AE} = \overline{CF}$이므로 $\overline{EB} = \overline{AB} - \overline{AE} = \overline{CD} - \overline{CF} = \overline{DF}$입니다. 또 $\overline{EB}$와 $\overline{DF}$는 각각 $\overline{AB}$, $\overline{DC}$ 위에 있으므로 $\overline{EB} \parallel \overline{DF}$입니다. 한 쌍의 대변이 평행하고 길이가 같으므로(조건 ⑸) 평행사변형입니다.

### ⑷ 대각선에 내린 수선 → 한 쌍의 대변이 평행하고 길이가 같다

```figure
caption BE ⊥ AC, DF ⊥ AC → △ABE ≡ △CDF (RHA 합동)
point A 0 4 nw
point B 2 0 sw
point C 9 0 se
point D 7 4 ne
point E 3.155 2.598 ne
point F 5.845 1.402 sw
fill A-B-E 1
fill C-D-F 2
poly A-B-C-D
seg A-C B-E D-F
right B E A
right D F C
para A-D B-C
para A-B D-C 3
ticks 1 A-B C-D
angle B A E 1
angle D C F 1
```

점 $B$, $D$에서 대각선 $\overline{AC}$에 내린 수선의 발을 $E$, $F$라고 하면 $\angle AEB = \angle CFD = 90^\circ$입니다.

- $\triangle ABE$와 $\triangle CDF$는 빗변 $\overline{AB} = \overline{CD}$이고 $\angle BAE = \angle DCF$(엇각)이므로 **RHA 합동**입니다. 따라서 $\overline{EB} = \overline{FD}$입니다.
- $\overline{EB}$와 $\overline{DF}$는 모두 $\overline{AC}$에 수직이므로 $\overline{EB} \parallel \overline{DF}$입니다.

한 쌍의 대변이 평행하고 길이가 같으므로(조건 ⑸) $\square EBFD$는 평행사변형입니다.

> 참고: 평행사변형의 대각선이 나누는 삼각형의 넓이, 내부의 한 점과 네 꼭짓점을 이은 삼각형의 넓이 관계는 [평행선과 삼각형의 넓이](../parallel-triangle-area/)에서 다룹니다.

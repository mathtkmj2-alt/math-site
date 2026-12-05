---
title: 직각삼각형의 합동 조건
level: middle
grade: 중2
category: 삼각형의 성질
summary: 두 직각삼각형은 빗변의 길이와 한 예각의 크기가 같거나(RHA), 빗변의 길이와 다른 한 변의 길이가 같으면(RHS) 합동입니다.
formula: '\begin{aligned}&\text{RHA: } \overline{AB} = \overline{DE},\ \angle B = \angle E \\ &\text{RHS: } \overline{AB} = \overline{DE},\ \overline{AC} = \overline{DF}\end{aligned}'
formulas:
  - name: RHA 합동
    tex: '\overline{AB} = \overline{DE},\ \angle B = \angle E'
    note: '빗변의 길이와 한 예각의 크기가 각각 같으면 $\triangle ABC \equiv \triangle DEF$'
  - name: RHS 합동
    tex: '\overline{AB} = \overline{DE},\ \overline{AC} = \overline{DF}'
    note: '빗변의 길이와 다른 한 변의 길이가 각각 같으면 $\triangle ABC \equiv \triangle DEF$'
points:
  - '두 공식 모두 $\angle C = \angle F = 90^\circ$인 두 직각삼각형 $ABC$, $DEF$에서 성립 (빗변은 직각의 대변 $\overline{AB}$, $\overline{DE}$)'
  - '**R**: 직각(Right angle), **H**: 빗변(Hypotenuse), **A**: 각(Angle), **S**: 변(Side)'
  - '직각삼각형에서만 쓰는 조건이며, 반드시 두 **빗변**의 길이가 같아야 함'
  - '직각삼각형은 한 예각이 정해지면 다른 예각도 정해짐 (두 예각의 합 $= 90^\circ$)'
order: 218
figure: |
  caption RHA: 빗변과 한 예각, RHS: 빗변과 다른 한 변
  point B 0 0 sw
  point C 4 0 se
  point A 4 3 ne
  point E 6 0 sw
  point F 10 0 se
  point D 10 3 ne
  poly A-B-C D-E-F
  right A C B
  right D F E
  ticks 1 A-B D-E
  ticks 2 A-C D-F
  angle C B A 1
  angle F E D 1
prerequisites: [middle/triangle-congruence, middle/isosceles-triangle]
---

## 합동 조건

직각삼각형에서 직각의 대변을 **빗변**이라고 합니다. $\angle C = \angle F = 90^\circ$인 두 직각삼각형 $ABC$, $DEF$에서 빗변은 $\overline{AB}$, $\overline{DE}$입니다. 다음 중 하나를 만족하면 두 직각삼각형은 합동입니다.

1. **RHA 합동**: 빗변의 길이와 한 예각의 크기가 각각 같다.

$$
\overline{AB} = \overline{DE}, \quad \angle B = \angle E
$$

```figure
size 300 160
caption RHA: 빗변(1눈금)과 한 예각이 같음
point B 0 0 sw
point C 4 0 se
point A 4 3 ne
point E 6 0 sw
point F 10 0 se
point D 10 3 ne
fill A-B-C 1
fill D-E-F 2
poly A-B-C D-E-F
right A C B
right D F E
ticks 1 A-B D-E
angle C B A 1
angle F E D 1
```

2. **RHS 합동**: 빗변의 길이와 다른 한 변의 길이가 각각 같다.

$$
\overline{AB} = \overline{DE}, \quad \overline{AC} = \overline{DF}
$$

```figure
size 300 160
caption RHS: 빗변(1눈금)과 다른 한 변(2눈금)이 같음
point B 0 0 sw
point C 4 0 se
point A 4 3 ne
point E 6 0 sw
point F 10 0 se
point D 10 3 ne
fill A-B-C 1
fill D-E-F 2
poly A-B-C D-E-F
right A C B
right D F E
ticks 1 A-B D-E
ticks 2 A-C D-F
```

이름의 R은 직각(Right angle), H는 빗변(Hypotenuse), A는 각(Angle), S는 변(Side)을 뜻합니다. 두 조건 모두 **빗변**이 같아야 한다는 점이 핵심입니다.

## 왜 그럴까? (RHA 합동)

**1단계. 나머지 예각도 같음을 보입니다.** 삼각형의 세 내각의 합은 $180^\circ$이고 $\angle C = \angle F = 90^\circ$이므로 두 예각의 합은 $90^\circ$입니다.

$$
\begin{aligned}
\angle A &= 90^\circ - \angle B \\
\angle D &= 90^\circ - \angle E
\end{aligned}
$$

$\angle B = \angle E$이므로 $\angle A = \angle D$입니다.

```figure
size 300 160
caption ∠B = ∠E이면 ∠A = ∠D
point B 0 0 sw
point C 4 0 se
point A 4 3 ne
point E 6 0 sw
point F 10 0 se
point D 10 3 ne
fill A-B-C 1
fill D-E-F 2
poly A-B-C D-E-F
right A C B
right D F E
ticks 1 A-B D-E
angle C B A 1
angle F E D 1
angle B A C 2
angle E D F 2
```

**2단계. ASA 합동** 두 삼각형은 빗변 $\overline{AB} = \overline{DE}$와 그 양 끝 각 $\angle A = \angle D$, $\angle B = \angle E$가 각각 같으므로 **ASA 합동**입니다. $\triangle ABC \equiv \triangle DEF$

## 왜 그럴까? (RHS 합동)

**1단계. 두 삼각형을 붙입니다.** $\triangle DEF$를 옮겨서 $\overline{DF}$를 길이가 같은 $\overline{AC}$에 겹치고(점 $D$는 $A$에, 점 $F$는 $C$에), 점 $E$가 직선 $AC$에 대해 $B$의 반대쪽에 오도록 놓습니다. 옮긴 점 $E$의 자리를 $E'$이라고 합니다.

```figure
caption △ABC(파랑)와 옮긴 △DEF(주황)를 AC에 붙인 모양
point A 0 3 n
point C 0 0 s
point B -4 0 sw
point E' 4 0 se
fill A-B-C 1
fill A-C-E' 2
poly A-B-E'
seg A-C
right A C B
right A C E'
ticks 1 A-B A-E'
ticks 2 A-C
```

**2단계. 세 점이 한 직선 위에 있습니다.** $\angle ACB = 90^\circ$, $\angle ACE' = 90^\circ$이므로

$$
\angle BCE' = 90^\circ + 90^\circ = 180^\circ
$$

즉 세 점 $B$, $C$, $E'$은 한 직선 위에 있고, 큰 삼각형 $\triangle ABE'$이 생깁니다.

**3단계. 이등변삼각형을 이용합니다.** $\overline{AB} = \overline{DE} = \overline{AE'}$이므로 $\triangle ABE'$은 이등변삼각형이고, 두 밑각의 크기가 같습니다.

$$
\angle B = \angle E' = \angle E
$$

**4단계. 합동** 이제 두 직각삼각형은 빗변의 길이와 한 예각의 크기가 같으므로 **RHA 합동**입니다. $\triangle ABC \equiv \triangle DEF$ (또는 $\angle BAC = 90^\circ - \angle B = 90^\circ - \angle E = \angle EDF$이므로 SAS 합동으로 보아도 됩니다.)

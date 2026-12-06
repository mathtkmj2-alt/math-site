---
title: 삼각형의 닮음 조건
level: middle
grade: 중2
category: 도형의 닮음
summary: 두 삼각형은 세 쌍의 변의 길이의 비가 같거나(SSS), 두 쌍의 변의 길이의 비와 그 끼인각이 같거나(SAS), 두 쌍의 각이 같으면(AA) 닮음입니다. 두 삼각형이 겹쳐진 도형에서는 공통인 각을 기준으로 닮은 삼각형을 찾습니다.
formula: '\begin{aligned}&\text{SSS: } a : a'' = b : b'' = c : c'' \\ &\text{SAS: } a : a'' = c : c'',\ \angle B = \angle B'' \\ &\text{AA: } \angle B = \angle B'',\ \angle C = \angle C''\end{aligned}'
formulas:
  - name: SSS 닮음
    tex: '\overline{AB} : \overline{DE} = \overline{BC} : \overline{EF} = \overline{CA} : \overline{FD}'
    note: '세 쌍의 대응하는 변의 길이의 비가 같으면 $\triangle ABC \backsim \triangle DEF$'
  - name: SAS 닮음
    tex: '\overline{AB} : \overline{DE} = \overline{BC} : \overline{EF},\ \angle B = \angle E'
    note: '두 쌍의 대응하는 변의 길이의 비가 같고 그 **끼인각**의 크기가 같으면 $\triangle ABC \backsim \triangle DEF$'
  - name: AA 닮음
    tex: '\angle B = \angle E,\ \angle C = \angle F'
    note: '두 쌍의 대응하는 각의 크기가 각각 같으면 $\triangle ABC \backsim \triangle DEF$'
points:
  - 'S는 변(Side), A는 각(Angle). 합동 조건은 길이가 **같아야** 하고, 닮음 조건은 길이의 **비**가 같으면 됨'
  - 'AA 닮음: 두 각이 같으면 나머지 한 각도 같음 (세 내각의 합 $180^\circ$)'
  - '**겹쳐진 두 삼각형**: 공통인 각을 찾고, 그 각을 낀 두 변의 비가 같으면 SAS 닮음, 다른 한 각이 같으면 AA 닮음'
  - '닮음을 기호로 쓸 때는 같은 각끼리 순서를 맞춤 (공통인 각, 같은 각을 기준으로 대응을 정함)'
  - '한 예각이 같은 두 직각삼각형은 항상 AA 닮음'
order: 436
figure: |
  point A 1.2 2.6 n
  point B 0 0 sw
  point C 4 0 se
  point D 9.3 3.9 n
  point E 7.5 0 sw
  point F 13.5 0 se
  poly A-B-C
  poly D-E-F
  angle C B A 1
  angle F E D 1
  angle A C B 2
  angle D F E 2
prerequisites: [middle/similarity, middle/triangle-congruence]
---

## 닮음 조건

두 삼각형 $\triangle ABC$와 $\triangle DEF$는 다음 중 **어느 하나**를 만족하면 닮음입니다. 아래 그림에서 $a, b, c$는 $\triangle ABC$의 세 변, $a', b', c'$은 $\triangle DEF$의 대응하는 세 변입니다.

**1. SSS 닮음**: 세 쌍의 대응하는 변의 길이의 비가 같다.

```figure
caption SSS 닮음: a : a' = b : b' = c : c'
size 300 150
point A 1.2 2.6 n
point B 0 0 sw
point C 4 0 se
point D 9.3 3.9 n
point E 7.5 0 sw
point F 13.5 0 se
fill A-B-C 1
fill D-E-F 2
poly A-B-C
poly D-E-F
label B-C "a"
label C-A "b"
label A-B "c"
label E-F "a'"
label F-D "b'"
label D-E "c'"
```

$$
a : a' = b : b' = c : c'
$$

**2. SAS 닮음**: 두 쌍의 대응하는 변의 길이의 비가 같고, 그 끼인각의 크기가 같다.

```figure
caption SAS 닮음: a : a' = c : c', ∠B = ∠E
size 300 150
point A 1.2 2.6 n
point B 0 0 sw
point C 4 0 se
point D 9.3 3.9 n
point E 7.5 0 sw
point F 13.5 0 se
fill A-B-C 1
fill D-E-F 2
poly A-B-C
poly D-E-F
label B-C "a"
label A-B "c"
label E-F "a'"
label D-E "c'"
angle C B A 1
angle F E D 1
```

$$
a : a' = c : c', \quad \angle B = \angle E
$$

**3. AA 닮음**: 두 쌍의 대응하는 각의 크기가 각각 같다.

```figure
caption AA 닮음: ∠B = ∠E, ∠C = ∠F
size 300 150
point A 1.2 2.6 n
point B 0 0 sw
point C 4 0 se
point D 9.3 3.9 n
point E 7.5 0 sw
point F 13.5 0 se
fill A-B-C 1
fill D-E-F 2
poly A-B-C
poly D-E-F
angle C B A 1
angle F E D 1
angle A C B 2
angle D F E 2
```

$$
\angle B = \angle E, \quad \angle C = \angle F
$$

- 두 각이 같으면 삼각형의 세 내각의 합이 $180^\circ$이므로 나머지 한 각도 저절로 같습니다. 그래서 AA 닮음은 변의 길이를 몰라도 쓸 수 있는 가장 편한 조건입니다.
- 합동 조건(SSS, SAS, ASA)과 비교하면, 닮음 조건에서는 변의 **길이가 같을** 필요 없이 **길이의 비가 같으면** 됩니다.

## 왜 그럴까?

닮음은 "한 도형을 확대·축소한 것이 다른 도형과 합동"이라는 뜻이므로, $\triangle ABC$를 알맞게 확대·축소한 삼각형이 $\triangle DEF$와 **합동**임을 보이면 됩니다.

**1단계. 확대한 삼각형 만들기**

```figure
caption △ABC를 k배 하여 △A'B'C'을 만든다 (그림은 k = 1.5)
size 280 150
point A 1.2 2.6 n
point B 0 0 sw
point C 4 0 se
point A2 9.3 3.9 n "A'"
point B2 7.5 0 sw "B'"
point C2 13.5 0 se "C'"
fill A-B-C 1
poly A-B-C
polydash A2-B2-C2
label B-C "a"
label B2-C2 "ka"
label A-B "c"
label A2-B2 "kc"
```

비율 $k$를 정하고, $\triangle ABC$를 $k$배 한 삼각형을 $\triangle A'B'C'$이라고 합니다. 그러면 $\triangle A'B'C' \backsim \triangle ABC$이고

$$
\begin{aligned}
\overline{A'B'} &= k\overline{AB}, \quad \overline{B'C'} = k\overline{BC} \\
\overline{C'A'} &= k\overline{CA}
\end{aligned}
$$

이며 $\angle A' = \angle A$, $\angle B' = \angle B$, $\angle C' = \angle C$입니다. 이제 각 조건에서 $\triangle A'B'C' \equiv \triangle DEF$임을 보입니다.

**2단계. SSS 닮음**

```figure
caption △A'B'C' ≡ △DEF (SSS 합동)
size 300 150
point A2 1.8 3.9 n "A'"
point B2 0 0 sw "B'"
point C2 6 0 se "C'"
point D 14.2 3.9 n
point E 16 0 se
point F 10 0 sw
fill A2-B2-C2 1
fill D-E-F 2
poly A2-B2-C2
poly D-E-F
ticks 1 A2-B2 D-E
ticks 2 B2-C2 E-F
ticks 3 C2-A2 F-D
```

세 변의 비가 모두 $1 : k$로 같다고 합시다. 즉 $\overline{DE} = k\overline{AB}$, $\overline{EF} = k\overline{BC}$, $\overline{FD} = k\overline{CA}$입니다. 그러면

$$
\begin{aligned}
&\overline{DE} = \overline{A'B'}, \quad \overline{EF} = \overline{B'C'} \\
&\overline{FD} = \overline{C'A'}
\end{aligned}
$$

이므로 **SSS 합동**에 의해 $\triangle DEF \equiv \triangle A'B'C'$입니다. 따라서 $\triangle ABC \backsim \triangle DEF$입니다.

**3단계. SAS 닮음**

```figure
caption △A'B'C' ≡ △DEF (SAS 합동)
size 300 150
point A2 1.8 3.9 n "A'"
point B2 0 0 sw "B'"
point C2 6 0 se "C'"
point D 14.2 3.9 n
point E 16 0 se
point F 10 0 sw
fill A2-B2-C2 1
fill D-E-F 2
poly A2-B2-C2
poly D-E-F
ticks 1 A2-B2 D-E
ticks 2 B2-C2 E-F
angle C2 B2 A2 1
angle D E F 1
```

$\overline{DE} = k\overline{AB}$, $\overline{EF} = k\overline{BC}$, $\angle E = \angle B$라고 합시다. 그러면 $\overline{DE} = \overline{A'B'}$, $\overline{EF} = \overline{B'C'}$이고 $\angle E = \angle B = \angle B'$이므로 **SAS 합동**에 의해 $\triangle DEF \equiv \triangle A'B'C'$입니다.

**4단계. AA 닮음**

```figure
caption △A'B'C' ≡ △DEF (ASA 합동)
size 300 150
point A2 1.8 3.9 n "A'"
point B2 0 0 sw "B'"
point C2 6 0 se "C'"
point D 14.2 3.9 n
point E 16 0 se
point F 10 0 sw
fill A2-B2-C2 1
fill D-E-F 2
poly A2-B2-C2
poly D-E-F
ticks 2 B2-C2 E-F
angle C2 B2 A2 1
angle D E F 1
angle A2 C2 B2 2
angle D F E 2
```

$\angle B = \angle E$, $\angle C = \angle F$라고 합시다. 이번에는 $k = \dfrac{\overline{EF}}{\overline{BC}}$로 정하면 $\overline{B'C'} = k\overline{BC} = \overline{EF}$입니다. 또

$$
\angle B' = \angle B = \angle E, \quad \angle C' = \angle C = \angle F
$$

이므로 한 변의 길이와 그 양 끝 각의 크기가 같아 **ASA 합동**에 의해 $\triangle DEF \equiv \triangle A'B'C'$입니다.

세 경우 모두 $\triangle DEF$는 $\triangle ABC$를 확대·축소한 것과 합동이므로 $\triangle ABC \backsim \triangle DEF$입니다.

## 두 삼각형이 겹쳐진 도형에서 닮음인 삼각형 찾기

한 삼각형 안에 다른 삼각형이 겹쳐 있으면 **공통인 각**을 먼저 찾고, 두 삼각형을 떼어 같은 방향으로 놓고 비교합니다.

### 공통인 각 + 그 각을 낀 두 변의 비 → SAS 닮음

```figure
caption ∠C 공통, CB : CE = CA : CD = 2 : 1
size 280 170
point A 4.5 6.614 n
point B 0 0 sw
point C 12 0 se
point D 7 0 s
point E 7.5 3.969 ne
fill A-B-C 1
fill D-E-C 2
poly A-B-C
seg D-E
angle A C B 1
text 10.5 2.4 "6"
text 6.6 5.9 "4"
text 9.5 -0.7 "5"
text 3.5 -0.7 "7"
```

```figure
caption 떼어 놓은 모습: △ABC ∽ △DEC (SAS 닮음)
size 300 150
point A 4.5 6.614 n
point B 0 0 sw
point C 12 0 se
point D 17.25 3.307 n
point E 15 0 sw
point C2 21 0 se "C"
fill A-B-C 1
fill D-E-C2 2
poly A-B-C
poly D-E-C2
angle A C B 1
angle D C2 E 1
label B-C "12"
label C-A "10"
label E-C2 "6"
label C2-D "5"
```

$\triangle ABC$와 $\triangle DEC$에서 $\angle C$가 공통이고, 그 각을 낀 변의 비가 $\overline{CB} : \overline{CE} = 12 : 6$, $\overline{CA} : \overline{CD} = 10 : 5$로 모두 $2 : 1$이므로 $\triangle ABC \backsim \triangle DEC$ (SAS 닮음)입니다. 긴 변은 긴 변끼리, 짧은 변은 짧은 변끼리 짝지으므로 대응은 $A \leftrightarrow D$, $B \leftrightarrow E$입니다.

### 공통인 각 + 다른 한 각 → AA 닮음

```figure
caption ∠A 공통, ∠ADE = ∠ACB
size 260 190
point A 6.5 7.599 n
point B 0 0 sw
point C 9 0 se
point D 3.9 4.560 w
point E 8.0625 2.850 e
fill A-B-C 1
fill A-E-D 2
poly A-B-C
seg D-E
angle B A C 2
angle A D E 1
angle A C B 1
```

```figure
caption 떼어 놓은 모습: △ABC ∽ △AED (AA 닮음)
size 300 150
point A 6.5 7.599 n
point B 0 0 sw
point C 9 0 se
point A2 15.25 3.800 n "A"
point E 12 0 sw
point D 16.5 0 se
fill A-B-C 1
fill A2-E-D 2
poly A-B-C
poly A2-E-D
angle B A C 2
angle E A2 D 2
angle A C B 1
angle A2 D E 1
```

$\triangle ABC$와 $\triangle AED$에서 $\angle A$가 공통이고 $\angle ACB = \angle ADE$이므로 $\triangle ABC \backsim \triangle AED$ (AA 닮음)입니다. 같은 각끼리 짝지으면 $C \leftrightarrow D$, $B \leftrightarrow E$이므로, $\overline{AB}$에 대응하는 변은 같은 직선 위의 $\overline{AD}$가 아니라 $\overline{AE}$입니다.

> 참고: $\angle A = 90^\circ$인 직각삼각형에서 빗변에 수선을 그으면 직각과 공통인 각으로 AA 닮음인 삼각형이 세 개 생깁니다. → [직각삼각형의 닮음](../right-triangle-similarity/)

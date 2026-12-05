---
title: 도형의 닮음과 닮음비
level: middle
grade: 중2
category: 도형의 닮음
summary: 한 도형을 일정한 비율로 확대하거나 축소한 도형이 다른 도형과 합동이면 두 도형은 닮음입니다. 닮은 평면도형은 대응변의 길이의 비가 일정하고 대응각의 크기가 같으며, 그 일정한 비가 닮음비입니다.
formula: '\begin{aligned}&\triangle ABC \backsim \triangle DEF \\ &\overline{AB} : \overline{DE} = \overline{BC} : \overline{EF} = \overline{CA} : \overline{FD} \\ &\angle A = \angle D,\ \angle B = \angle E,\ \angle C = \angle F\end{aligned}'
formulas:
  - name: 닮음의 기호
    tex: '\triangle ABC \backsim \triangle DEF'
    note: '대응하는 꼭짓점끼리 같은 순서로 씀'
  - name: 대응변의 길이의 비는 일정 (닮음비)
    tex: '\overline{AB} : \overline{DE} = \overline{BC} : \overline{EF} = \overline{CA} : \overline{FD}'
  - name: 대응각의 크기는 각각 같음
    tex: '\angle A = \angle D,\ \angle B = \angle E,\ \angle C = \angle F'
  - name: 둘레의 길이의 비
    tex: '(\text{둘레의 비}) = (\text{닮음비})'
points:
  - '**닮음**: 한 도형을 일정한 비율로 확대 또는 축소한 도형이 다른 도형과 **합동**이 되는 관계. **닮은 도형**: 서로 닮음인 두 도형'
  - '기호 $\backsim$는 닮음(Similar)의 S를 눕힌 모양. 대응하는 꼭짓점의 순서대로 씀'
  - '**닮음비**: 닮은 두 도형에서 대응하는 변의 길이의 비. 보통 가장 간단한 자연수의 비로 나타냄'
  - '닮음비가 $1 : 1$인 두 도형은 합동'
  - '**항상 닮은 평면도형**: 변의 개수가 같은 두 정다각형, 두 원, 두 직각이등변삼각형, 중심각의 크기가 같은 두 부채꼴'
  - '두 직사각형, 두 마름모, 두 이등변삼각형, 두 사다리꼴은 닮음이 아닐 수도 있음'
order: 234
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
  angle B A C 3
  angle E D F 3
prerequisites: [elementary/congruence-symmetry, elementary/proportion]
---

## 개념

```figure
caption △ABC를 1.5배 확대하면 △DEF와 합동 → △ABC ∽ △DEF
size 300 170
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
angle B A C 3
angle E D F 3
label B-C "4"
label E-F "6"
```

- 한 도형을 일정한 비율로 확대하거나 축소한 것이 다른 도형과 합동일 때, 두 도형은 서로 **닮음**인 관계에 있다고 하고, 닮음인 두 도형을 **닮은 도형**이라고 합니다.
- $\triangle ABC$와 $\triangle DEF$가 닮은 도형이면 기호 $\backsim$를 써서 $\triangle ABC \backsim \triangle DEF$로 나타냅니다.
- 겹쳐지는 점, 변, 각을 각각 **대응점**(대응하는 꼭짓점), **대응변**, **대응각**이라고 합니다. 위 그림에서는

| 대응점 | 대응변 | 대응각 |
|---|---|---|
| $A$와 $D$ | $\overline{AB}$와 $\overline{DE}$ | $\angle A$와 $\angle D$ |
| $B$와 $E$ | $\overline{BC}$와 $\overline{EF}$ | $\angle B$와 $\angle E$ |
| $C$와 $F$ | $\overline{CA}$와 $\overline{FD}$ | $\angle C$와 $\angle F$ |

- 기호로 쓸 때는 **대응하는 꼭짓점의 순서대로** 씁니다. 그래야 $\triangle ABC \backsim \triangle DEF$만 보고도 $A$와 $D$, $B$와 $E$, $C$와 $F$가 짝임을 알 수 있습니다.

> 참고: 합동은 $\equiv$, 넓이가 같은 것은 $=$로 씁니다. $\triangle ABC \equiv \triangle DEF$(합동), $\triangle ABC = \triangle DEF$(넓이가 같음), $\triangle ABC \backsim \triangle DEF$(닮음)은 모두 다른 뜻입니다.

## 평면도형에서 닮음의 성질

닮은 두 평면도형에서

1. 대응하는 변의 길이의 비는 일정합니다.
2. 대응하는 각의 크기는 각각 같습니다.

이 일정한 비를 **닮음비**라고 합니다. 위 그림에서 $\overline{BC} : \overline{EF} = 4 : 6 = 2 : 3$이므로 $\triangle ABC$와 $\triangle DEF$의 닮음비는 $2 : 3$이고, 나머지 대응변의 비도 모두 $2 : 3$입니다.

$$
\overline{AB} : \overline{DE} = \overline{BC} : \overline{EF} = \overline{CA} : \overline{FD} = 2 : 3
$$

- 닮음비는 보통 가장 간단한 자연수의 비로 나타냅니다.
- 닮음비가 $1 : 1$이면 크기까지 같으므로 두 도형은 **합동**입니다. 합동은 닮음의 특별한 경우입니다.
- 삼각형뿐 아니라 사각형, 오각형 등 모든 다각형과 원에서도 같은 성질이 성립합니다.

## 왜 그럴까?

**1단계. 확대·축소하면 길이는 모두 같은 배수가 됩니다.**

$\triangle ABC$를 $k$배 확대(또는 축소)한 도형을 $\triangle A'B'C'$이라고 합니다. 확대·축소는 모든 길이를 똑같이 $k$배 하는 것이므로

$$
\begin{aligned}
\overline{A'B'} &= k\overline{AB} \\
\overline{B'C'} &= k\overline{BC} \\
\overline{C'A'} &= k\overline{CA}
\end{aligned}
$$

이고, 모양은 바뀌지 않으므로 각의 크기는 그대로입니다.

**2단계. 합동인 도형으로 옮겨 갑니다.**

닮음의 뜻에 따라 $\triangle A'B'C' \equiv \triangle DEF$입니다. 합동인 도형은 대응변의 길이와 대응각의 크기가 같으므로 $\overline{DE} = k\overline{AB}$, $\overline{EF} = k\overline{BC}$, $\overline{FD} = k\overline{CA}$이고 대응각도 같습니다.

**3단계. 비가 일정합니다.**

따라서 $\overline{AB} : \overline{DE} = 1 : k$이고 나머지 대응변의 비도 모두 $1 : k$로 같습니다. 이 일정한 비가 닮음비입니다.

**4단계. 둘레의 비.**

세 변이 모두 $k$배가 되므로 둘레도

$$
k\overline{AB} + k\overline{BC} + k\overline{CA} = k(\overline{AB} + \overline{BC} + \overline{CA})
$$

로 $k$배입니다. 즉 닮은 도형의 **둘레의 길이의 비는 닮음비와 같습니다**.

## 항상 닮은 평면도형

크기와 상관없이 언제나 닮음인 평면도형은 다음과 같습니다.

1. **변의 개수가 같은 두 정다각형**: 모든 내각의 크기가 같고, 모든 변의 길이의 비가 일정합니다. (예: 두 정삼각형, 두 정사각형, 두 정오각형)
2. **두 원**: 반지름의 길이의 비만큼 확대·축소하면 겹쳐집니다.
3. **두 직각이등변삼각형**: 세 각이 항상 $90^\circ$, $45^\circ$, $45^\circ$이고, 세 변의 길이의 비도 일정합니다.
4. **중심각의 크기가 같은 두 부채꼴**: 반지름의 길이의 비만큼 확대·축소하면 겹쳐집니다.

```figure
caption 중심각이 같은 두 부채꼴은 항상 닮음, 두 마름모는 닮음이 아닐 수도 있음
size 330 150
point O 0 0 s
point O2 4 0 s "O'"
point a0 2.000 0.000 -
point a1 1.983 0.261 -
point a2 1.932 0.518 -
point a3 1.848 0.765 -
point a4 1.732 1.000 -
point a5 1.587 1.218 -
point a6 1.414 1.414 -
point a7 1.218 1.587 -
point a8 1.000 1.732 -
point b0 7.000 0.000 -
point b1 6.974 0.392 -
point b2 6.898 0.776 -
point b3 6.772 1.148 -
point b4 6.598 1.500 -
point b5 6.380 1.826 -
point b6 6.121 2.121 -
point b7 5.826 2.380 -
point b8 5.500 2.598 -
seg a0-a1 a1-a2 a2-a3 a3-a4 a4-a5 a5-a6 a6-a7 a7-a8
seg b0-b1 b1-b2 b2-b3 b3-b4 b4-b5 b5-b6 b6-b7 b7-b8
seg O-a0 O-a8 O2-b0 O2-b8
angle a0 O a8 1 "60°"
angle b0 O2 b8 1 "60°"
point P 8.6 0 sw
point Q 10.6 0 se
point R 11.6 1.732 ne
point S 9.6 1.732 nw
point K 13.800 0 sw
point L 15.800 0 se
point M 16.318 1.932 ne
point N 14.318 1.932 nw
poly P-Q-R-S
poly K-L-M-N
ticks 1 P-Q Q-R R-S S-P K-L L-M M-N N-K
angle Q P S 1 "60°"
angle L K N 1 "75°"
```

반면 **두 직사각형, 두 마름모, 두 이등변삼각형, 두 사다리꼴** 등은 닮음이 아닐 수도 있습니다. 예를 들어 위 그림의 두 마름모 $PQRS$와 $KLMN$은 네 변의 길이가 모두 같지만 각의 크기가 달라($60^\circ$와 $75^\circ$) 닮음이 아닙니다. 두 직사각형은 각은 모두 $90^\circ$이지만 가로와 세로의 비가 다를 수 있습니다.

입체도형의 닮음은 [입체도형의 닮음](../solid-similarity/)에서 다룹니다.

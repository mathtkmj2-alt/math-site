---
title: 삼각형에서 평행선과 선분의 길이의 비
level: middle
grade: 중2
category: 닮음의 응용
summary: 삼각형의 한 변에 평행한 직선이 나머지 두 변(또는 그 연장선)과 만나면 닮은 삼각형이 생겨 선분의 길이의 비가 같아지고, 거꾸로 비가 같으면 평행합니다.
formula: '\begin{aligned}&\overline{BC} \parallel \overline{DE}\ \Leftrightarrow \\ &\overline{AB} : \overline{AD} = \overline{AC} : \overline{AE} \\ &\overline{AD} : \overline{DB} = \overline{AE} : \overline{EC}\end{aligned}'
formulas:
  - name: 평행선과 선분의 길이의 비 (1)
    tex: '\overline{AB} : \overline{AD} = \overline{AC} : \overline{AE} = \overline{BC} : \overline{DE}'
    note: '$\overline{BC} \parallel \overline{DE}$일 때'
  - name: (1)의 역
    tex: '\overline{AB} : \overline{AD} = \overline{AC} : \overline{AE}\ \Rightarrow\ \overline{BC} \parallel \overline{DE}'
  - name: 평행선과 선분의 길이의 비 (2)
    tex: '\overline{AD} : \overline{DB} = \overline{AE} : \overline{EC}'
    note: '$\overline{BC} \parallel \overline{DE}$일 때'
  - name: (2)의 역
    tex: '\overline{AD} : \overline{DB} = \overline{AE} : \overline{EC}\ \Rightarrow\ \overline{BC} \parallel \overline{DE}'
points:
  - '모든 식은 $\triangle ABC$에서 두 점 $D$, $E$가 각각 $\overline{AB}$, $\overline{AC}$ **또는 그 연장선** 위에 있을 때 성립'
  - '(1)은 $\triangle ABC \backsim \triangle ADE$ (AA 닮음)에서, (1)의 역은 SAS 닮음에서 나옴'
  - '**주의**: $\overline{AD} : \overline{DB} \neq \overline{DE} : \overline{BC}$. $\overline{DE}$와 비교할 때는 조각 $\overline{DB}$가 아니라 전체 $\overline{AB}$를 씀'
  - '외우는 요령: (1)은 "꼭짓점 $A$에서 잰 길이끼리", (2)는 "평행선이 자른 두 조각끼리"'
order: 238
figure: |
  point A 3 5 n
  point B 0 0 sw
  point C 7 0 se
  point D 1.2 2 w
  point E 5.4 2 e
  poly A-B-C
  seg D-E
  para D-E B-C
prerequisites: [middle/triangle-similarity, middle/parallel-lines, middle/parallelogram-properties]
---

## 세 가지 위치

$\triangle ABC$에서 두 점 $D$, $E$가 각각 $\overline{AB}$, $\overline{AC}$ 위에 있거나 그 연장선 위에 있고 $\overline{BC} \parallel \overline{DE}$인 경우는 다음 세 가지입니다. 세 경우 모두 아래 성질이 똑같이 성립합니다.

```figure
caption ① D, E가 두 변 위에 있을 때
size 200 160
point A 3 5 n
point B 0 0 sw
point C 7 0 se
point D 1.2 2 w
point E 5.4 2 e
fill A-D-E 2
poly A-B-C
seg D-E
para D-E B-C
```

```figure
caption ② D, E가 B, C 쪽 연장선 위에 있을 때
size 220 170
point A 3 5 n
point B 0 0 w
point C 7 0 e
point D -1.5 -2.5 sw
point E 9 -2.5 se
fill A-B-C 1
poly A-B-C
seg B-D C-E D-E
para D-E B-C
```

```figure
caption ③ D, E가 A 너머의 연장선 위에 있을 때
size 200 190
point A 3 5 e
point B 0 0 sw
point C 7 0 se
point D 4.5 7.5 ne
point E 1 7.5 nw
fill A-B-C 1
fill A-D-E 2
poly A-B-C
seg A-D A-E D-E
para D-E B-C
```

## 성질 (1): 꼭짓점에서 잰 길이의 비

$\overline{BC} \parallel \overline{DE}$이면

$$
\overline{AB} : \overline{AD} = \overline{AC} : \overline{AE} = \overline{BC} : \overline{DE}
$$

거꾸로 $\overline{AB} : \overline{AD} = \overline{AC} : \overline{AE}$이면 $\overline{BC} \parallel \overline{DE}$입니다.

## 성질 (2): 평행선이 자른 두 조각의 비

$\overline{BC} \parallel \overline{DE}$이면

$$
\overline{AD} : \overline{DB} = \overline{AE} : \overline{EC}
$$

거꾸로 $\overline{AD} : \overline{DB} = \overline{AE} : \overline{EC}$이면 $\overline{BC} \parallel \overline{DE}$입니다.

이때 $\overline{AD} : \overline{DB}$는 $\overline{DE} : \overline{BC}$와 **같지 않습니다**. $\overline{DE}$가 나오는 비례식에는 반드시 성질 (1)을 씁니다.

## 왜 그럴까? (성질 1)

```figure
caption △ABC ∽ △ADE (동위각이 같음)
size 220 170
point A 3 5 n
point B 0 0 sw
point C 7 0 se
point D 1.2 2 w
point E 5.4 2 e
fill A-B-C 1
fill A-D-E 2
poly A-B-C
seg D-E
angle C B A 1
angle E D A 1
angle A C B 2
angle A E D 2
para D-E B-C
```

**1단계. 동위각을 찾습니다.** $\overline{BC} \parallel \overline{DE}$이므로 평행선의 동위각은 같습니다.

$$
\angle ABC = \angle ADE, \quad \angle ACB = \angle AED
$$

**2단계. 닮음을 확인합니다.** 두 쌍의 대응각이 같으므로 $\triangle ABC \backsim \triangle ADE$ (**AA 닮음**)입니다.

**3단계. 대응변의 비를 씁니다.** 닮은 삼각형의 세 쌍의 대응변의 길이의 비는 일정하므로

$$
\overline{AB} : \overline{AD} = \overline{AC} : \overline{AE} = \overline{BC} : \overline{DE}
$$

위치 ③처럼 $D$, $E$가 $A$ 너머에 있을 때는 동위각 대신 **엇각**($\angle ABC = \angle ADE$, $\angle ACB = \angle AED$)이 같아 똑같이 AA 닮음이 됩니다. 이때 $\angle BAC$와 $\angle DAE$는 맞꼭지각입니다.

**역의 이유.** $\overline{AB} : \overline{AD} = \overline{AC} : \overline{AE}$이고 $\angle A$가 공통(위치 ③에서는 맞꼭지각)이므로 $\triangle ABC \backsim \triangle ADE$ (**SAS 닮음**)입니다. 그러면 $\angle ABC = \angle ADE$이고, 이 두 각은 동위각(위치 ③에서는 엇각)이므로 $\overline{BC} \parallel \overline{DE}$입니다.

## 왜 그럴까? (성질 2)

성질 (2)는 $\overline{AD}$와 잘린 나머지 $\overline{DB}$를 비교하므로, 보조선을 그어 다른 닮은 삼각형을 만듭니다.

```figure
caption EF ∥ AB가 되도록 F를 잡으면 △ADE ∽ △EFC
size 220 170
point A 3 5 n
point B 0 0 sw
point C 7 0 se
point D 1.2 2 w
point E 5.4 2 e
point F 4.2 0 s
fill A-D-E 2
fill E-F-C 1
poly A-B-C
seg D-E E-F
angle D A E 1
angle F E C 1
angle A E D 2
angle E C F 2
ticks 1 D-B E-F
point W 4.656 0.76 -
para D-E B-F
para A-D W-F 3
```

**1단계. 보조선을 긋습니다.** 점 $E$를 지나 $\overline{AB}$에 평행한 직선을 긋고, $\overline{BC}$와 만나는 점을 $F$라고 합니다.

**2단계. 평행사변형을 찾습니다.** 사각형 $DBFE$는 $\overline{DB} \parallel \overline{EF}$, $\overline{DE} \parallel \overline{BF}$이므로 평행사변형입니다. 따라서 $\overline{DB} = \overline{EF}$입니다. (그림의 같은 눈금)

**3단계. 닮은 삼각형을 찾습니다.** $\triangle ADE$와 $\triangle EFC$에서

- $\overline{AB} \parallel \overline{EF}$이므로 $\angle DAE = \angle FEC$ (동위각)
- $\overline{DE} \parallel \overline{BC}$이므로 $\angle AED = \angle ECF$ (동위각)

따라서 $\triangle ADE \backsim \triangle EFC$ (**AA 닮음**)입니다.

**4단계. 바꿔 넣습니다.** 대응변의 비에서 $\overline{AD} : \overline{EF} = \overline{AE} : \overline{EC}$이고, 2단계에서 $\overline{EF} = \overline{DB}$이므로

$$
\overline{AD} : \overline{DB} = \overline{AE} : \overline{EC}
$$

**역의 이유.** $\overline{AD} : \overline{DB} = \overline{AE} : \overline{EC} = m : n$이면 $\overline{AB} : \overline{AD} = (m+n) : m = \overline{AC} : \overline{AE}$이므로, 성질 (1)의 역에 의해 $\overline{BC} \parallel \overline{DE}$입니다.

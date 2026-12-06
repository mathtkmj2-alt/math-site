---
title: 마름모
level: middle
grade: 중2
category: 사각형의 성질
summary: 네 변의 길이가 모두 같은 사각형이 마름모입니다. 마름모의 두 대각선은 서로 다른 것을 수직이등분하며, 평행사변형은 이웃한 두 변의 길이가 같거나 두 대각선이 수직이면 마름모가 됩니다.
formula: '\begin{aligned}&\overline{AC} \perp \overline{BD} \\ &\overline{OA} = \overline{OC},\ \overline{OB} = \overline{OD}\end{aligned}'
formulas:
  - name: 마름모의 뜻
    tex: '\overline{AB} = \overline{BC} = \overline{CD} = \overline{DA}'
    note: '네 변의 길이가 모두 같은 사각형'
  - name: 마름모의 성질 (대각선)
    tex: '\begin{aligned}&\overline{AC} \perp \overline{BD} \\ &\overline{OA} = \overline{OC},\ \overline{OB} = \overline{OD}\end{aligned}'
    note: '두 대각선은 서로 다른 것을 수직이등분 ($O$는 두 대각선의 교점)'
  - name: 평행사변형이 마름모가 되는 조건 ①
    tex: '\overline{AB} = \overline{BC}'
    note: '이웃한 두 변의 길이가 같음'
  - name: 평행사변형이 마름모가 되는 조건 ②
    tex: '\overline{AC} \perp \overline{BD}'
    note: '두 대각선이 서로 수직으로 만남'
  - name: 마름모의 넓이
    tex: 'S = \frac{1}{2} \times \overline{AC} \times \overline{BD}'
points:
  - '마름모는 두 쌍의 대변의 길이가 각각 같으므로 **평행사변형**이고, 평행사변형의 성질을 모두 가짐 (대각의 크기가 같음 등)'
  - '두 대각선이 나눈 네 직각삼각형 $\triangle ABO$, $\triangle CBO$, $\triangle CDO$, $\triangle ADO$는 모두 합동'
  - '대각선은 꼭짓점의 각을 이등분: $\angle ABD = \angle CBD$, $\angle BAC = \angle DAC$'
  - '평행사변형에 조건 ①, ② 중 **하나**만 더해지면 마름모'
order: 429
figure: |
  point A 0 3 n
  point B -4 0 w
  point C 0 -3 s
  point D 4 0 e
  point O 0 0 se
  poly A-B-C-D
  seg A-C B-D
  right A O D
  ticks 1 A-B B-C C-D D-A
  ticks 2 O-A O-C
  ticks 3 O-B O-D
  para A-D B-C
  para A-B D-C 3
prerequisites: [middle/parallelogram-properties, middle/parallelogram-conditions, elementary/rhombus-area]
---

## 개념

네 변의 길이가 모두 같은 사각형을 **마름모**라고 합니다. 마름모는 두 쌍의 대변의 길이가 각각 같으므로 [평행사변형](../parallelogram-conditions/)이고, 평행사변형의 성질을 모두 가집니다. 여기에 두 대각선이 수직이라는 성질이 더해집니다.

## 왜 그럴까? (두 대각선이 수직이다)

```figure
caption △ABO ≡ △ADO (SSS 합동)
point A 0 3 n
point B -4 0 w
point C 0 -3 s
point D 4 0 e
point O 0 0 s
fill A-B-O 1
fill A-D-O 2
poly A-B-C-D
seg A-C B-D
ticks 1 A-B A-D
ticks 2 B-O O-D
para A-D B-C
para A-B D-C 3
angle B O A 1
angle A O D 1
```

**1단계.** 마름모는 평행사변형이므로 대각선이 서로를 이등분합니다. 따라서 $\overline{BO} = \overline{DO}$, $\overline{AO} = \overline{CO}$입니다.

**2단계.** $\triangle ABO$(파랑)와 $\triangle ADO$(주황)에서

- $\overline{AB} = \overline{AD}$ (마름모의 변)
- $\overline{BO} = \overline{DO}$ (1단계)
- $\overline{AO}$는 공통

세 변의 길이가 각각 같으므로 **SSS 합동**입니다.

**3단계.** 대응각이므로 $\angle AOB = \angle AOD$입니다. 두 각은 한 직선 $BD$ 위에서 이웃하므로 합이 $180^\circ$이고, 따라서 각각 $90^\circ$입니다. 즉 $\overline{AC} \perp \overline{BD}$입니다.

같은 합동에서 $\angle BAO = \angle DAO$도 나오므로, 마름모의 대각선은 꼭짓점의 각을 이등분합니다.

## 왜 그럴까? (평행사변형이 마름모가 되는 조건)

**조건 ① 이웃한 두 변의 길이가 같은 경우.** 평행사변형은 대변의 길이가 같으므로 $\overline{AB} = \overline{DC}$, $\overline{BC} = \overline{AD}$입니다. 여기에 $\overline{AB} = \overline{BC}$이면

$$
\overline{AB} = \overline{BC} = \overline{CD} = \overline{DA}
$$

이므로 마름모입니다.

**조건 ② 두 대각선이 수직인 경우.**

```figure
caption 평행사변형에서 AC ⊥ BD이면 △AOB ≡ △AOD (SAS 합동)
point A 0 3 n
point B -4 0 w
point C 0 -3 s
point D 4 0 e
point O 0 0 s
fill A-B-O 1
fill A-D-O 2
poly A-B-C-D
seg A-C B-D
ticks 2 B-O O-D
right B O A
right A O D
para A-D B-C
para A-B D-C 3
```

**1단계.** 평행사변형 $ABCD$의 두 대각선의 교점을 $O$라 하면 $\overline{OB} = \overline{OD}$입니다.

**2단계.** $\triangle AOB$와 $\triangle AOD$에서 $\overline{OB} = \overline{OD}$, $\overline{OA}$는 공통, $\angle AOB = \angle AOD = 90^\circ$이므로 **SAS 합동**입니다.

**3단계.** 대응변이므로 $\overline{AB} = \overline{AD}$입니다. 이웃한 두 변의 길이가 같으므로 조건 ①에 의해 마름모입니다.

## 마름모의 넓이

두 대각선이 수직이므로, 마름모는 대각선 $\overline{AC}$를 밑변으로 하는 두 삼각형 $\triangle ABC$, $\triangle ADC$로 나뉘고 각각의 높이는 $\overline{OB}$, $\overline{OD}$입니다.

$$
\begin{aligned}
S &= \tfrac{1}{2}\overline{AC} \cdot \overline{OB} + \tfrac{1}{2}\overline{AC} \cdot \overline{OD} \\
&= \tfrac{1}{2}\overline{AC} \cdot \overline{BD}
\end{aligned}
$$

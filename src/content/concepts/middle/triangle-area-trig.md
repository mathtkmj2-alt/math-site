---
title: 삼각비를 이용한 삼각형의 넓이
level: middle
grade: 중3
category: 삼각비
summary: 두 변의 길이와 그 끼인각의 크기를 알면, 높이를 삼각비로 구하여 삼각형의 넓이를 계산할 수 있습니다.
formula: '\begin{aligned}&S = \frac{1}{2}ab\sin C \quad (0^\circ < C \le 90^\circ) \\ &S = \frac{1}{2}ab\sin(180^\circ - C) \quad (C > 90^\circ) \\ &(\text{평행사변형}) = ab\sin x\end{aligned}'
formulas:
  - name: 삼각형의 넓이
    tex: 'S = \frac{1}{2}ab\sin C'
    note: '$0^\circ < C \le 90^\circ$'
  - name: 삼각형의 넓이 (둔각)
    tex: 'S = \frac{1}{2}ab\sin(180^\circ - C)'
    note: '$C > 90^\circ$'
  - name: 평행사변형의 넓이
    tex: '(\text{평행사변형}) = ab\sin x'
points:
  - '$a$, $b$: 두 변의 길이, $\angle C$: 그 끼인각'
  - '평행사변형은 이웃한 두 변 $a$, $b$와 끼인각 $x$. $x$가 둔각이면 $\sin(180^\circ - x)$'
order: 322
prerequisites: [middle/trig-ratios, middle/special-angle-trig, elementary/triangle-area]
---

## 공식

삼각형 ABC에서 $\overline{\text{BC}} = a$, $\overline{\text{CA}} = b$이고 두 변의 끼인각이 $\angle C$일 때, 넓이 $S$는

- $\angle C$가 예각 또는 직각이면

$$
S = \frac{1}{2}ab\sin C
$$

- $\angle C$가 둔각이면

$$
S = \frac{1}{2}ab\sin(180^\circ - C)
$$

## 유도 과정

핵심은 "넓이 = $\dfrac{1}{2}$ × 밑변 × 높이"에서 **높이를 삼각비로 나타내는 것**입니다. 변 BC를 밑변으로 잡고, 꼭짓점 A에서 직선 BC에 내린 수선의 발을 H라고 합니다. 그러면 높이는 $h = \overline{\text{AH}}$입니다.

**1단계. $\angle C$가 예각인 경우.** 점 H는 점 C에서 B 쪽으로 뻗은 반직선 CB 위에 있습니다(∠B가 둔각이면 H는 B 너머에 있지만 마찬가지입니다). 따라서 직각삼각형 AHC에서 $\angle\text{AHC} = 90^\circ$, $\angle\text{ACH} = \angle C$, 빗변 $\overline{\text{AC}} = b$입니다. 사인의 뜻에서

$$
\sin C = \frac{\overline{\text{AH}}}{\overline{\text{AC}}} = \frac{h}{b}
$$

이므로 $h = b\sin C$입니다.

**2단계. 넓이를 구합니다.**

$$
S = \frac{1}{2} \times a \times h = \frac{1}{2}ab\sin C
$$

**3단계. $\angle C$가 직각인 경우.** H가 C와 겹치고 높이는 $b$ 자체입니다. $\sin 90^\circ = 1$이므로 공식은 $S = \dfrac{1}{2}ab$가 되어 그대로 맞습니다.

**4단계. $\angle C$가 둔각인 경우.** 이때 수선의 발 H는 변 BC를 C 쪽으로 연장한 직선 위, 삼각형 바깥에 있습니다. 점 B, C, H가 이 순서로 한 직선 위에 있으므로

$$
\angle\text{ACH} = 180^\circ - \angle C
$$

이고, 이 각은 예각입니다. 직각삼각형 AHC에서 $h = b\sin(180^\circ - C)$이므로

$$
S = \frac{1}{2}ab\sin(180^\circ - C)
$$

> 중학교에서는 $90^\circ$보다 큰 각의 삼각비를 다루지 않으므로, 둔각일 때는 이렇게 $180^\circ - C$인 예각을 이용합니다.

## 평행사변형의 넓이

이웃한 두 변의 길이가 $a$, $b$이고 끼인각 $x$가 예각인 평행사변형은 대각선으로 합동인 삼각형 2개로 나뉩니다. 각 삼각형의 넓이가 $\dfrac{1}{2}ab\sin x$이므로 평행사변형의 넓이는

$$
S = ab\sin x
$$

입니다. ($x$가 둔각이면 $\sin(180^\circ - x)$를 씁니다.)

## 예시

**예 1.** $\overline{\text{BC}} = 8$, $\overline{\text{CA}} = 5$, $\angle C = 60^\circ$인 삼각형 ABC의 넓이

$$
\begin{aligned}
S &= \frac{1}{2} \times 8 \times 5 \times \sin 60^\circ \\
&= 20 \times \frac{\sqrt{3}}{2} = 10\sqrt{3}
\end{aligned}
$$

**예 2.** $\overline{\text{AB}} = 6$, $\overline{\text{AC}} = 4$, $\angle A = 135^\circ$인 삼각형 ABC의 넓이: 끼인각이 둔각이므로 $180^\circ - 135^\circ = 45^\circ$를 씁니다.

$$
\begin{aligned}
S &= \frac{1}{2} \times 6 \times 4 \times \sin 45^\circ \\
&= 12 \times \frac{\sqrt{2}}{2} = 6\sqrt{2}
\end{aligned}
$$

## 자주 하는 실수

- 끼인각이 아닌 각을 쓰는 실수: 공식의 각은 반드시 **주어진 두 변 사이의 각**이어야 합니다.
- $\dfrac{1}{2}$을 빠뜨리는 실수: 평행사변형은 $ab\sin x$, 삼각형은 그 절반입니다.

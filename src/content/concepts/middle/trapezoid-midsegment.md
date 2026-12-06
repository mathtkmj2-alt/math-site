---
title: 사다리꼴에서 두 변의 중점을 연결한 선분
level: middle
grade: 중2
category: 닮음의 응용
summary: 'AD ∥ BC인 사다리꼴에서 평행하지 않은 두 변의 중점을 이은 선분은 두 밑변과 평행하고, 길이는 두 밑변의 길이의 합의 절반입니다. 두 대각선과 만나는 두 점 사이의 거리는 두 밑변의 차의 절반입니다.'
formula: '\begin{aligned}&\overline{AD} \parallel \overline{MN} \parallel \overline{BC} \\ &\overline{MN} = \tfrac{1}{2}(\overline{AD} + \overline{BC}) \\ &\overline{PQ} = \tfrac{1}{2}(\overline{BC} - \overline{AD})\end{aligned}'
formulas:
  - name: 중점을 연결한 선분은 밑변과 평행
    tex: '\overline{AD} \parallel \overline{MN} \parallel \overline{BC}'
  - name: 중점을 연결한 선분의 길이
    tex: '\overline{MN} = \frac{1}{2}(\overline{AD} + \overline{BC})'
  - name: 대각선과 만나는 두 점 사이의 거리
    tex: '\overline{PQ} = \frac{1}{2}(\overline{BC} - \overline{AD})'
    note: '$\overline{BC} > \overline{AD}$일 때. $P$, $Q$는 $\overline{MN}$이 대각선 $\overline{BD}$, $\overline{AC}$와 만나는 점'
points:
  - '$\overline{AD} \parallel \overline{BC}$인 사다리꼴 $ABCD$에서 $M$, $N$은 평행하지 않은 두 변 $\overline{AB}$, $\overline{DC}$의 중점'
  - '$\overline{AD} = a$, $\overline{BC} = b$이면 $\overline{MN} = \frac{a+b}{2}$ (두 밑변의 평균)'
  - '대각선 하나를 그어 삼각형 두 개로 나누면: $\overline{MN} = \frac{1}{2}a + \frac{1}{2}b$'
  - '$\overline{MP} = \overline{QN} = \frac{1}{2}a$, $\overline{MQ} = \overline{PN} = \frac{1}{2}b$'
order: 445
figure: |
  point A 2 5 nw
  point D 6 5 ne
  point B 0 0 sw
  point C 10 0 se
  point M 1 2.5 w
  point N 8 2.5 e
  poly A-B-C-D
  point P 3 2.5 s
  point Q 6 2.5 s
  dash A-C B-D
  thick M-N
  ticks 1 A-M M-B
  ticks 2 D-N N-C
  label A-D "a"
  label B-C "b"
  point U 4.6 5 -
  point V 6 0 -
  para A-U M-N B-V
prerequisites: [middle/midpoint-theorem, middle/triangle-congruence]
---

## 개념

$\overline{AD} \parallel \overline{BC}$인 사다리꼴 $ABCD$에서 $\overline{AB}$, $\overline{DC}$의 중점을 각각 $M$, $N$이라 하면

$$
\overline{AD} \parallel \overline{MN} \parallel \overline{BC}, \quad \overline{MN} = \frac{1}{2}(\overline{AD} + \overline{BC})
$$

즉 $\overline{MN}$의 길이는 윗변과 아랫변의 길이의 **평균**입니다.

또 $\overline{MN}$이 두 대각선 $\overline{BD}$, $\overline{AC}$와 만나는 점을 각각 $P$, $Q$라 하면 ($\overline{AD} < \overline{BC}$일 때)

$$
\overline{PQ} = \frac{1}{2}(\overline{BC} - \overline{AD})
$$

## 왜 그럴까? (방법 1: 대각선 긋기)

**1단계. 대각선 $\overline{AC}$를 긋고, 그 중점을 $Q$라 합니다.** $\triangle ABC$에서 $M$, $Q$는 두 변 $\overline{AB}$, $\overline{AC}$의 중점입니다.

```figure
caption △ABC에서 MQ ∥ BC, MQ = ½b
point A 2 5 nw
point D 6 5 ne
point B 0 0 sw
point C 10 0 se
point M 1 2.5 w
point N 8 2.5 e
point Q 6 2.5 n
fill A-B-C 1
poly A-B-C-D
seg A-C
thick M-Q
ticks 1 A-M M-B
ticks 3 A-Q Q-C
label B-C "b"
point U 4.6 5 -
point V 6 0 -
para A-D B-V
```

$$
\overline{MQ} \parallel \overline{BC}, \quad \overline{MQ} = \frac{1}{2}\overline{BC}
$$

**2단계. $\triangle CDA$를 봅니다.** $N$, $Q$는 두 변 $\overline{CD}$, $\overline{CA}$의 중점입니다.

```figure
caption △CDA에서 QN ∥ AD, QN = ½a
point A 2 5 nw
point D 6 5 ne
point B 0 0 sw
point C 10 0 se
point M 1 2.5 w
point N 8 2.5 e
point Q 6 2.5 sw
fill A-C-D 2
poly A-B-C-D
seg A-C
thick Q-N
ticks 2 D-N N-C
ticks 3 A-Q Q-C
label A-D "a"
point U 4.6 5 -
para A-U B-C
```

$$
\overline{QN} \parallel \overline{AD}, \quad \overline{QN} = \frac{1}{2}\overline{AD}
$$

**3단계. 한 직선 위에 있음.** $\overline{AD} \parallel \overline{BC}$이므로 $\overline{MQ}$와 $\overline{QN}$은 모두 $\overline{BC}$에 평행하고 점 $Q$를 지납니다. 한 점을 지나 한 직선에 평행한 직선은 하나뿐이므로 $M$, $Q$, $N$은 한 직선 위에 있고 $\overline{MN} \parallel \overline{BC}$입니다. 따라서

$$
\begin{aligned}
\overline{MN} &= \overline{MQ} + \overline{QN} \\
&= \frac{1}{2}\overline{BC} + \frac{1}{2}\overline{AD} \\
&= \frac{1}{2}(\overline{AD} + \overline{BC})
\end{aligned}
$$

## 왜 그럴까? (방법 2: 연장선 긋기)

**1단계.** $\overline{AN}$을 그어 연장하고, $\overline{BC}$의 연장선과 만나는 점을 $E$라 합니다.

```figure
size 360 210
caption △AND(파랑) ≡ △ENC(주황)
point A 2 5 nw
point D 6 5 n
point B 0 0 sw
point C 10 0 s
point M 1 2.5 w
point N 8 2.5 ne
point E 14 0 se
poly A-B-C-D
seg A-E C-E
para A-D B-E
fill A-N-D 1
fill E-N-C 2
ticks 2 D-N N-C
angle A N D 1
angle E N C 1
angle A D N 2
angle E C N 2
```

**2단계. 합동.** $\triangle AND$와 $\triangle ENC$에서

- $\overline{ND} = \overline{NC}$ ($N$은 중점)
- $\angle AND = \angle ENC$ (맞꼭지각)
- $\angle ADN = \angle ECN$ ($\overline{AD} \parallel \overline{BE}$이므로 엇각)

따라서 $\triangle AND \equiv \triangle ENC$ (**ASA 합동**)이고, $\overline{AN} = \overline{EN}$, $\overline{AD} = \overline{EC}$입니다.

**3단계.** 이제 $\triangle ABE$를 봅니다. $M$은 $\overline{AB}$의 중점, $N$은 $\overline{AE}$의 중점입니다.

```figure
size 300 170
caption △ABE에서 MN ∥ BE, MN = ½BE
point A 2 5 nw
point D 6 5 n
point B 0 0 sw
point C 10 0 s
point M 1 2.5 w
point N 8 2.5 ne
point E 14 0 se
fill A-B-E 1
poly A-B-E
seg D-C
thick M-N
ticks 1 A-M M-B
ticks 2 A-N N-E
label B-C "b"
label C-E "a"
```

$$
\begin{aligned}
\overline{MN} &= \frac{1}{2}\overline{BE} = \frac{1}{2}(\overline{BC} + \overline{CE}) \\
&= \frac{1}{2}(\overline{BC} + \overline{AD})
\end{aligned}
$$

그리고 $\overline{MN} \parallel \overline{BE}$, 즉 $\overline{MN} \parallel \overline{BC} \parallel \overline{AD}$입니다.

## 대각선과 만나는 두 점 사이의 거리

$\overline{MN}$이 대각선 $\overline{BD}$, $\overline{AC}$와 만나는 점을 각각 $P$, $Q$라 하고, $\overline{AD} = a$, $\overline{BC} = b$ ($a < b$)라 합니다.

**1단계.** $\triangle ABD$에서 $M$은 $\overline{AB}$의 중점이고 $\overline{MP} \parallel \overline{AD}$이므로, $P$는 $\overline{BD}$의 중점이고 $\overline{MP} = \dfrac{1}{2}a$입니다.

```figure
caption △ABD에서 MP = ½a
point A 2 5 nw
point D 6 5 ne
point B 0 0 sw
point C 10 0 se
point M 1 2.5 w
point N 8 2.5 e
point P 3 2.5 s
fill A-B-D 1
poly A-B-C-D
seg B-D M-N
thick M-P
ticks 1 A-M M-B
ticks 3 B-P P-D
label A-D "a"
point U 4.6 5 -
para A-U M-N B-C
```

**2단계.** $\triangle ABC$에서 $M$은 $\overline{AB}$의 중점이고 $\overline{MQ} \parallel \overline{BC}$이므로, $Q$는 $\overline{AC}$의 중점이고 $\overline{MQ} = \dfrac{1}{2}b$입니다.

```figure
caption △ABC에서 MQ = ½b
point A 2 5 nw
point D 6 5 ne
point B 0 0 sw
point C 10 0 se
point M 1 2.5 w
point N 8 2.5 e
point Q 6 2.5 n
fill A-B-C 2
poly A-B-C-D
seg A-C M-N
thick M-Q
ticks 1 A-M M-B
ticks 3 A-Q Q-C
label B-C "b"
point V 6 0 -
para A-D M-N B-V
```

**3단계.**

$$
\overline{PQ} = \overline{MQ} - \overline{MP} = \frac{1}{2}b - \frac{1}{2}a = \frac{1}{2}(b - a)
$$

같은 방법으로 $\triangle DBC$, $\triangle ACD$를 보면 $\overline{PN} = \dfrac{1}{2}b$, $\overline{QN} = \dfrac{1}{2}a$입니다.

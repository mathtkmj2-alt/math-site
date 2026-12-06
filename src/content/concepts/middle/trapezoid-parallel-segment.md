---
title: 사다리꼴에서 평행선과 선분의 길이의 비
level: middle
grade: 중2
category: 닮음의 응용
summary: 사다리꼴의 두 밑변에 평행한 선분의 길이는 평행선이나 대각선을 보조선으로 그어 두 부분으로 나눈 뒤 삼각형에서의 평행선과 선분의 길이의 비로 구합니다.
formula: '\overline{EF} = \frac{an + bm}{m + n}'
formulas:
  - name: 두 밑변에 평행한 선분의 길이
    tex: '\overline{EF} = \frac{an + bm}{m + n}'
    note: '$\overline{AD} \parallel \overline{EF} \parallel \overline{BC}$, $\overline{AD} = a$, $\overline{BC} = b$, $\overline{AE} = m$, $\overline{EB} = n$'
  - name: 방법 1 (평행선 이용)
    tex: '\overline{EF} = \frac{(b - a)m}{m + n} + a'
    note: '$A$를 지나 $\overline{DC}$에 평행한 직선을 그을 때'
  - name: 방법 2 (대각선 이용)
    tex: '\overline{EF} = \frac{bm}{m + n} + \frac{an}{m + n}'
    note: '대각선 $\overline{AC}$를 그을 때'
  - name: E, F가 두 변의 중점일 때
    tex: '\overline{EF} = \frac{a + b}{2}'
  - name: 두 대각선의 교점 O를 지날 때
    tex: '\overline{EO} = \overline{OF} = \frac{ab}{a + b},\quad \overline{EF} = \frac{2ab}{a + b}'
points:
  - '$E$, $F$는 각각 $\overline{AB}$, $\overline{DC}$ 위의 점이고 $\overline{AE} : \overline{EB} = \overline{DF} : \overline{FC} = m : n$ ([평행선 사이의 선분의 길이의 비](../parallel-lines-ratio/))'
  - '공식을 외우기보다 보조선(평행선 또는 대각선)을 그어 삼각형 두 개 또는 삼각형과 평행사변형으로 나누어 구함'
  - '윗변 $a$에 곱하는 것은 $n$(먼 쪽 조각), 아랫변 $b$에 곱하는 것은 $m$: 가까운 밑변일수록 무게가 커짐'
  - '대각선의 교점을 지날 때는 $\triangle AOD \backsim \triangle COB$에서 $\overline{AO} : \overline{OC} = a : b$, 즉 $m : n = a : b$'
order: 441
figure: |
  point A 2 4.5 nw
  point D 6 4.5 ne
  point B 0 0 sw
  point C 10 0 se
  point E 1.3333 3 w
  point F 7.3333 3 e
  poly A-B-C-D
  seg E-F
  label A-D "a"
  label B-C "b"
  text 1.2 3.9 "m"
  text 0.2 1.6 "n"
  point U 4.6 4.5 -
  point V 6 0 -
  para A-U E-F B-V
prerequisites: [middle/triangle-proportionality, middle/parallel-lines-ratio, middle/parallelogram-properties]
---

## 개념

$\overline{AD} \parallel \overline{BC}$인 사다리꼴 $ABCD$에서 $\overline{EF} \parallel \overline{BC}$이고 $\overline{AD} = a$, $\overline{BC} = b$, $\overline{AE} = m$, $\overline{EB} = n$이면

$$
\overline{EF} = \frac{an + bm}{m + n}
$$

입니다. 보조선을 긋는 방법은 두 가지입니다.

## 유도 과정 (방법 1: 평행선 이용)

```figure
caption A를 지나 DC에 평행한 직선이 EF, BC와 만나는 점 G, H
size 280 170
point A 2 4.5 nw
point D 6 4.5 ne
point B 0 0 sw
point C 10 0 se
point E 1.3333 3 w
point F 7.3333 3 e
point G 3.3333 3 s
point H 6 0 s
fill A-B-H 1
fill G-H-C-F 2
poly A-B-C-D
seg E-F
dash A-H
label A-D "a"
text 5.33 2.6 "a"
text 8 -0.5 "a"
text 3 -0.5 "b − a"
point U 4.6 4.5 -
point V 9 0 -
para A-U E-G B-V
para G-H D-C 3
```

**1단계.** 점 $A$를 지나 $\overline{DC}$에 평행한 직선을 긋고, $\overline{EF}$, $\overline{BC}$와 만나는 점을 각각 $G$, $H$라고 합니다. 사각형 $AHCD$와 $GHCF$는 평행사변형이므로

$$
\overline{GF} = \overline{HC} = \overline{AD} = a, \quad \overline{BH} = b - a
$$

**2단계.** $\triangle ABH$에서 $\overline{EG} \parallel \overline{BH}$이므로 $\overline{EG} : \overline{BH} = \overline{AE} : \overline{AB}$, 즉

$$
\begin{aligned}
&\overline{EG} : (b - a) = m : (m + n) \\
&\overline{EG} = \frac{(b - a)m}{m + n}
\end{aligned}
$$

**3단계.** 두 부분을 더합니다.

$$
\begin{aligned}
\overline{EF} &= \overline{EG} + \overline{GF} = \frac{(b - a)m}{m + n} + a \\
&= \frac{bm - am + am + an}{m + n} = \frac{an + bm}{m + n}
\end{aligned}
$$

## 유도 과정 (방법 2: 대각선 이용)

```figure
caption 대각선 AC가 EF와 만나는 점 G
size 280 170
point A 2 4.5 nw
point D 6 4.5 ne
point B 0 0 sw
point C 10 0 se
point E 1.3333 3 w
point F 7.3333 3 e
point G 4.6667 3 s
fill A-B-C 1
fill A-C-D 2
poly A-B-C-D
seg E-F
dash A-C
label A-D "a"
label B-C "b"
point U 4.6 4.5 -
point V 6 0 -
para A-U E-G B-V
```

**1단계.** 대각선 $\overline{AC}$를 긋고 $\overline{EF}$와 만나는 점을 $G$라고 합니다.

**2단계.** $\triangle ABC$에서 $\overline{EG} \parallel \overline{BC}$이므로 $\overline{EG} : \overline{BC} = \overline{AE} : \overline{AB}$, 즉

$$
\overline{EG} : b = m : (m + n), \quad \overline{EG} = \frac{bm}{m + n}
$$

**3단계.** $\triangle CDA$에서 $\overline{GF} \parallel \overline{AD}$이고 $\overline{CF} : \overline{CD} = \overline{BE} : \overline{BA} = n : (m + n)$이므로

$$
\overline{GF} : a = n : (m + n), \quad \overline{GF} = \frac{an}{m + n}
$$

**4단계.** $\overline{EF} = \overline{EG} + \overline{GF} = \dfrac{bm}{m + n} + \dfrac{an}{m + n} = \dfrac{an + bm}{m + n}$입니다.

## 특별한 경우

**중점일 때.** $E$, $F$가 두 변의 중점이면 $m = n$이므로 $\overline{EF} = \dfrac{an + bn}{2n} = \dfrac{a + b}{2}$입니다.

**두 대각선의 교점 $O$를 지날 때.**

```figure
caption EF가 두 대각선의 교점 O를 지날 때
size 280 170
point A 2 4.5 nw
point D 6 4.5 ne
point B 0 0 sw
point C 10 0 se
point O 4.2857 3.2143 s
point E 1.4286 3.2143 w
point F 7.1429 3.2143 e
fill A-O-D 2
fill B-O-C 1
poly A-B-C-D
seg A-C B-D E-F
label A-D "a"
label B-C "b"
ticks 1 E-O O-F
point U 4.6 4.5 -
point V 6 0 -
point W 2.3714 3.2143 -
para A-U E-W B-V
```

**1단계.** $\overline{AD} \parallel \overline{BC}$이므로 엇각이 같아 $\triangle AOD \backsim \triangle COB$ (AA 닮음)이고, $\overline{AO} : \overline{OC} = \overline{AD} : \overline{CB} = a : b$입니다.

**2단계.** $\triangle ABC$에서 $\overline{EO} \parallel \overline{BC}$이므로 $\overline{EO} : b = \overline{AO} : \overline{AC} = a : (a + b)$, 즉 $\overline{EO} = \dfrac{ab}{a + b}$입니다.

**3단계.** $\triangle ACD$에서 $\overline{OF} \parallel \overline{AD}$이므로 $\overline{OF} : a = \overline{CO} : \overline{CA} = b : (a + b)$, 즉 $\overline{OF} = \dfrac{ab}{a + b}$입니다.

따라서 $\overline{EO} = \overline{OF}$이고 $\overline{EF} = \dfrac{2ab}{a + b}$입니다.

> 참고: $\overline{EF}$가 두 대각선과 만나는 점을 $P$(대각선 $\overline{BD}$ 위), $Q$(대각선 $\overline{AC}$ 위)라 하면, $\triangle ABD$와 $\triangle ABC$에서 $\overline{EP} = \dfrac{an}{m + n}$, $\overline{EQ} = \dfrac{bm}{m + n}$이므로 두 대각선 사이의 부분은 $\overline{PQ} = \left| \dfrac{bm - an}{m + n} \right|$입니다.

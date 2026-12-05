---
title: 평행선 사이의 선분의 길이의 비
level: middle
grade: 중2
category: 닮음의 응용
summary: 평행한 세 직선이 다른 두 직선과 만나서 생기는 선분의 길이의 비는 같습니다. 하지만 비가 같다고 해서 세 직선이 평행한 것은 아닙니다.
formula: '\begin{aligned}&l \parallel m \parallel n\ \Rightarrow \\ &a : b = c : d \ \ (a : c = b : d)\end{aligned}'
formulas:
  - name: 평행선 사이의 선분의 길이의 비
    tex: 'a : b = c : d'
    note: '$l \parallel m \parallel n$이고 $a = \overline{AB}$, $b = \overline{BC}$, $c = \overline{DE}$, $d = \overline{EF}$일 때'
  - name: 같은 식의 다른 꼴
    tex: 'a : c = b : d'
  - name: 전체와 부분의 비
    tex: '\overline{AB} : \overline{AC} = \overline{DE} : \overline{DF}'
points:
  - '세 개 이상의 평행선에서도 같음: 평행선이 두 직선을 자른 조각들의 비는 서로 같음'
  - '두 직선이 서로 평행하지 않아도, 한 점에서 만나도 성립 (평행선만 있으면 됨)'
  - '**역은 항상 성립하지는 않음**: $a : b = c : d$라고 해서 $l \parallel m \parallel n$인 것은 아님'
order: 240
figure: |
  point A 1 5 n
  point B 1.6 3 n
  point C 2.5 0 sw
  point D 5 5 n
  point E 6.4 3 n
  point F 8.5 0 se
  point L1 -0.5 5 -
  point L2 10 5 -
  point M1 -0.5 3 -
  point M2 10 3 -
  point N1 -0.5 0 -
  point N2 10 0 -
  seg L1-L2 M1-M2 N1-N2
  point U1 6.5 5 -
  point U2 7 3 -
  point U3 1 0 -
  para L1-U1 U2-M2 U3-N2
  line A-C 0.15
  line D-F 0.15
  text -1 5 "l"
  text -1 3 "m"
  text -1 0 "n"
  text 0.85 4 "a"
  text 1.6 1.5 "b"
  text 6.2 4.2 "c"
  text 7.9 1.6 "d"
prerequisites: [middle/triangle-proportionality, middle/parallel-lines]
---

## 개념

세 직선 $l$, $m$, $n$이 서로 평행하고, 다른 두 직선이 이 세 직선과 각각 $A$, $B$, $C$와 $D$, $E$, $F$에서 만나면

$$
\overline{AB} : \overline{BC} = \overline{DE} : \overline{EF}
$$

입니다. 비례식의 내항을 바꾸면 $\overline{AB} : \overline{DE} = \overline{BC} : \overline{EF}$로도 쓸 수 있고, 더해서 $\overline{AB} : \overline{AC} = \overline{DE} : \overline{DF}$도 성립합니다.

## 유도 과정

```figure
caption AF를 그어 m과 만나는 점을 G라 한다
size 280 190
point A 1 5 n
point B 1.6 3 n
point C 2.5 0 sw
point D 5 5 n
point E 6.4 3 n
point F 8.5 0 se
point G 4 3 s
point L1 -0.5 5 -
point L2 10 5 -
point M1 -0.5 3 -
point M2 10 3 -
point N1 -0.5 0 -
point N2 10 0 -
fill A-C-F 1
fill F-A-D 2
seg L1-L2 M1-M2 N1-N2
point U1 6.5 5 -
point U2 7 3 -
point U3 1 0 -
para L1-U1 U2-M2 U3-N2
seg A-C D-F
dash A-F
text -1 5 "l"
text -1 3 "m"
text -1 0 "n"
```

**1단계. 보조선을 긋습니다.** 두 점 $A$, $F$를 이은 선분이 직선 $m$과 만나는 점을 $G$라고 합니다.

**2단계. 왼쪽 삼각형 $\triangle ACF$를 봅니다.** $\overline{BG} \parallel \overline{CF}$이므로 [삼각형에서 평행선과 선분의 길이의 비](../triangle-proportionality/)에 의해

$$
\overline{AB} : \overline{BC} = \overline{AG} : \overline{GF}
$$

**3단계. 오른쪽 삼각형 $\triangle FAD$를 봅니다.** $\overline{GE} \parallel \overline{AD}$이므로

$$
\overline{AG} : \overline{GF} = \overline{DE} : \overline{EF}
$$

**4단계.** 2, 3단계의 두 식에서 $\overline{AB} : \overline{BC} = \overline{DE} : \overline{EF}$입니다.

## 역은 성립하지 않을 수 있음

```figure
caption 비는 2 : 3으로 같지만 세 직선은 평행하지 않다
size 260 170
point A 1 5 w
point B 1.6 3 n
point C 2.5 0 sw
point D 6 6 ne
point E 6 4 e
point F 6 1 se
line A-D 0.3
line B-E 0.3
line C-F 0.3
line A-C 0.1
line D-F 0.1
```

$\overline{AB} : \overline{BC} = \overline{DE} : \overline{EF}$라고 해서 세 직선 $AD$, $BE$, $CF$가 평행하다고 할 수는 없습니다. 위 그림에서 두 비는 모두 $2 : 3$이지만 세 직선은 서로 평행하지 않습니다.

> 참고: 삼각형에서는 역이 성립합니다($\overline{AD} : \overline{DB} = \overline{AE} : \overline{EC}$이면 $\overline{BC} \parallel \overline{DE}$). 삼각형은 두 직선이 꼭짓점에서 만나 있어 위치가 하나로 정해지기 때문입니다.

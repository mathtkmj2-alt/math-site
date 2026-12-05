---
title: 삼각형의 변의 길이와 각의 크기
level: middle
grade: 중2
category: 피타고라스 정리
summary: 가장 긴 변의 길이 c의 제곱을 나머지 두 변의 제곱의 합과 비교하면 삼각형이 예각삼각형인지, 직각삼각형인지, 둔각삼각형인지 알 수 있습니다.
formula: 'c^2 < a^2 + b^2 \Leftrightarrow \angle C < 90^\circ'
formulas:
  - name: ∠C가 예각일 때
    tex: '\angle C < 90^\circ \;\Leftrightarrow\; c^2 < a^2 + b^2'
    note: '$\triangle ABC$에서 $\overline{AB} = c$, $\overline{BC} = a$, $\overline{CA} = b$'
  - name: ∠C가 직각일 때 (피타고라스 정리)
    tex: '\angle C = 90^\circ \;\Leftrightarrow\; c^2 = a^2 + b^2'
  - name: ∠C가 둔각일 때
    tex: '\angle C > 90^\circ \;\Leftrightarrow\; c^2 > a^2 + b^2'
  - name: 삼각형이 되는 조건
    tex: 'c < a + b'
    note: '$c$는 가장 긴 변의 길이'
points:
  - '**각의 크기에 대한 변의 길이**: 두 변 $a$, $b$를 그대로 두고 그 끼인각 $\angle C$를 크게 하면 마주 보는 변 $c$도 길어집니다. $\angle C$가 예각·직각·둔각이면 $c^2$은 $a^2 + b^2$보다 작다·같다·크다.'
  - '**변의 길이에 대한 각의 크기** ($c$가 가장 긴 변일 때): $c^2 < a^2 + b^2$이면 **예각삼각형**, $c^2 = a^2 + b^2$이면 **직각삼각형**, $c^2 > a^2 + b^2$이면 **둔각삼각형**'
  - '삼각형의 모양은 **가장 긴 변**의 제곱으로 판단합니다. 가장 긴 변에서 $c^2 < a^2 + b^2$이면 나머지 두 각도 저절로 예각이 되기 때문입니다.'
  - '세 변의 길이로 삼각형이 만들어지려면 (가장 긴 변의 길이) < (나머지 두 변의 길이의 합)이어야 합니다.'
order: 254
figure: |
  point A1 2.5 2.6 n "A"
  point B1 0 0 sw "B"
  point C1 4 0 s "C"
  poly A1-B1-C1
  angle B1 C1 A1 1
  label B1-C1 "a"
  label C1-A1 "b"
  label A1-B1 "c"
  point A2 11 3 n "A"
  point B2 7 0 sw "B"
  point C2 11 0 s "C"
  poly A2-B2-C2
  right B2 C2 A2
  label B2-C2 "a"
  label C2-A2 "b"
  label A2-B2 "c"
  point A3 19.5 2.6 n "A"
  point B3 14 0 sw "B"
  point C3 18 0 s "C"
  poly A3-B3-C3
  angle B3 C3 A3 1
  label B3-C3 "a"
  label C3-A3 "b"
  label A3-B3 "c"
  fill A1-B1-C1 1
  fill A2-B2-C2 3
  fill A3-B3-C3 2
  point Z0 9 -2.3 -
  text 2 -1.7 "c² < a² + b²"
  text 9 -1.7 "c² = a² + b²"
  text 16.5 -1.7 "c² > a² + b²"
  size 360 170
prerequisites: [middle/pythagorean-theorem, middle/right-triangle-condition]
---

## 개념

$\triangle ABC$에서 $\overline{AB} = c$, $\overline{BC} = a$, $\overline{CA} = b$일 때 $\angle C$가 예각·직각·둔각이면 $c^2$은 $a^2 + b^2$보다 작다·같다·크다입니다. 거꾸로 $c$가 가장 긴 변이면 $c^2$과 $a^2 + b^2$의 대소로 삼각형이 예각삼각형·직각삼각형·둔각삼각형인지 정해집니다.

### 삼각형이 되는 조건

```figure
caption c ≥ a + b이면 두 변이 만나지 못함
size 260 140
point B 0 0 w
point C 7 0 e
point P 1.5 2.6 -
point Q 5.5 2.6 -
circle B 3 dash
circle C 3 dash
seg B-C B-P C-Q
label B-C "c"
label B-P "a"
label C-Q "b"
```

세 변의 길이 $a$, $b$, $c$로 삼각형을 만들려면 가장 긴 변이 나머지 두 변의 합보다 짧아야 합니다.

$$
c < a + b \quad (c\text{는 가장 긴 변})
$$

위 그림처럼 $c \ge a + b$이면 $B$에서 길이 $a$, $C$에서 길이 $b$인 두 변을 아무리 돌려도 끝이 만나지 않습니다. 그래서 "$c$가 가장 긴 변인 둔각삼각형" 같은 문제에서는 **삼각형이 되는 조건**과 **둔각 조건**을 함께 따져야 합니다.

## 왜 그럴까?

### 1. 각의 크기에 대한 변의 길이

```figure
caption a, b는 그대로 두고 ∠C만 크게 하면 c가 길어짐
size 280 180
point B 0 0 sw
point C 4 0 s
point A1 2.5 2.6 nw "A₁"
point A2 4 3 n "A₂"
point A3 5.5 2.6 ne "A₃"
seg B-C C-A1 C-A2 C-A3
dash B-A1 B-A2 B-A3
fill B-C-A1 1
```

두 변 $\overline{BC} = a$, $\overline{CA} = b$의 길이는 그대로 두고 꼭짓점 $A$를 $C$를 중심으로 돌리면, $\angle C$가 커질수록 $A$가 $B$에서 멀어져 $c$가 길어집니다. $\angle C = 90^\circ$일 때 $c^2 = a^2 + b^2$이므로, 예각이면 그보다 작고 둔각이면 그보다 큽니다. 꼭짓점 $A$에서 직선 $BC$에 내린 수선의 발을 $H$라 하고 피타고라스 정리로 확인해 봅니다.

**1단계. $\angle C$가 예각일 때**

```figure
caption ∠C가 예각: H는 C가 아닌 쪽에 있음
size 240 170
point A 1.5 3 n
point B 0 0 sw
point C 4 0 se
point H 1.5 0 s
fill A-B-H 1
fill A-H-C 2
poly A-B-C
seg A-H
right A H C
```

두 직각삼각형 $ABH$, $AHC$에서

$$
\begin{aligned}
c^2 &= \overline{AH}^2 + \overline{BH}^2 \\
b^2 &= \overline{AH}^2 + \overline{CH}^2
\end{aligned}
$$

$H$가 $\overline{BC}$ 위에 있으면 $\overline{BH} < a$이고, $\overline{AH}^2 < b^2$입니다. 따라서

$$
c^2 = \overline{AH}^2 + \overline{BH}^2 < b^2 + a^2
$$

($\angle B$가 둔각이어서 $H$가 $B$ 바깥쪽에 생기면 $\overline{BH} < \overline{CH}$이므로 $c^2 < \overline{AH}^2 + \overline{CH}^2 = b^2$이고, 역시 $c^2 < a^2 + b^2$입니다.)

**2단계. $\angle C$가 직각일 때**

피타고라스 정리에 의해 $c^2 = a^2 + b^2$입니다.

**3단계. $\angle C$가 둔각일 때**

```figure
caption ∠C가 둔각: H는 BC의 연장선 위 (C 바깥쪽)
size 280 170
point A 5.5 2.6 n
point B 0 0 sw
point C 4 0 s
point H 5.5 0 se
fill A-B-C 2
fill A-C-H 1
poly A-B-C
seg C-H
dash A-H
right A H C
label B-C "a"
label C-H "x"
```

$\overline{CH} = x$라 하면 $\overline{BH} = a + x$이고

$$
\begin{aligned}
c^2 &= \overline{AH}^2 + (a + x)^2 \\
b^2 &= \overline{AH}^2 + x^2
\end{aligned}
$$

한 변이 $a + x$인 정사각형은 한 변이 $a$인 정사각형, 한 변이 $x$인 정사각형, 그리고 직사각형 2개로 나뉩니다(아래 그림). 그래서 $(a + x)^2 > a^2 + x^2$입니다.

```figure
caption (a + x)² = a² + x² + (직사각형 2개)
size 200 200
point P 0 0 -
point Q 5 0 -
point R 5 5 -
point S 0 5 -
point U 3.5 0 -
point V 5 3.5 -
point W 3.5 5 -
point X 0 3.5 -
point M 3.5 3.5 -
fill P-U-M-X 1
fill M-V-R-W 2
poly P-Q-R-S
seg U-W X-V
label P-U "a"
label U-Q "x"
text 1.75 1.75 "a²"
text 4.25 4.25 "x²"
```

따라서

$$
\begin{aligned}
c^2 &> \overline{AH}^2 + a^2 + x^2 \\
&= a^2 + b^2
\end{aligned}
$$

### 2. 변의 길이에 대한 각의 크기

이번에는 반대로 세 변을 보고 $\angle C$를 알아냅니다. $\angle C$는 예각, 직각, 둔각 중 하나이고, 위 1~3단계에서 각 경우에 $c^2$과 $a^2 + b^2$의 대소가 정해졌습니다. 그러므로

- $c^2 < a^2 + b^2$이면 직각(같음)도 둔각(큼)도 아니므로 $\angle C < 90^\circ$
- $c^2 = a^2 + b^2$이면 $\angle C = 90^\circ$
- $c^2 > a^2 + b^2$이면 $\angle C > 90^\circ$

**왜 가장 긴 변으로 판단할까?** $c$가 가장 긴 변이고 $c^2 < a^2 + b^2$이면, 다른 각도 예각입니다. 예를 들어 $a \le c$이므로 $a^2 \le c^2 < b^2 + c^2$이고, 위 결과에 의해 $a$와 마주 보는 $\angle A$도 예각입니다. $\angle B$도 같습니다. 즉 세 각이 모두 예각이므로 **예각삼각형**입니다. 반면 가장 짧은 변으로 비교하면 그 각이 예각이라는 것만 알 수 있어 삼각형의 종류를 정할 수 없습니다.


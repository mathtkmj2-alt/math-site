---
title: 직각삼각형이 되는 조건
level: middle
grade: 중2
category: 피타고라스 정리
summary: 세 변의 길이가 a, b, c인 삼각형에서 a²+b²=c²이면 이 삼각형은 c를 빗변으로 하는 직각삼각형입니다(피타고라스 정리의 역). 이 식을 만족하는 세 자연수를 피타고라스 수라고 합니다.
formula: 'a^2 + b^2 = c^2 \Rightarrow \angle C = 90^\circ'
formulas:
  - name: 직각삼각형이 되는 조건 (피타고라스 정리의 역)
    tex: 'a^2 + b^2 = c^2 \;\Rightarrow\; \angle C = 90^\circ'
    note: '$\triangle ABC$에서 $\overline{BC} = a$, $\overline{CA} = b$, $\overline{AB} = c$일 때, 빗변은 $c$'
  - name: 직각삼각형이 아닐 조건
    tex: 'c^2 \neq a^2 + b^2 \;\Rightarrow\; \text{직각삼각형이 아님}'
    note: '$c$는 가장 긴 변의 길이'
  - name: 피타고라스 수의 예
    tex: '\begin{aligned}&(3,4,5),\ (5,12,13), \\ &(8,15,17),\ (7,24,25)\end{aligned}'
  - name: 피타고라스 수의 배수
    tex: '(a,b,c) \Rightarrow (ka,\,kb,\,kc)'
    note: '$k$는 자연수'
points:
  - '직각삼각형인지 알아보는 순서: ① 세 변 중 **가장 긴 변** $c$를 찾는다 → ② $c^2$과 $a^2 + b^2$을 비교한다 → 같으면 직각삼각형, 다르면 직각삼각형이 아님'
  - '직각은 가장 긴 변 $c$와 마주 보는 각 $\angle C$입니다.'
  - '**피타고라스 수**: $a^2 + b^2 = c^2$을 만족하는 세 **자연수** $a$, $b$, $c$'
  - '피타고라스 수의 각 수에 같은 자연수를 곱해도 피타고라스 수입니다. 예) $(6,8,10)$, $(15,20,25)$'
order: 253
figure: |
  point A 4 3 n
  point B 0 0 sw
  point C 4 0 se
  poly A-B-C
  right A C B
  label B-C "a"
  label C-A "b"
  label A-B "c"
prerequisites: [middle/pythagorean-theorem, middle/triangle-congruence]
---

## 개념

[피타고라스 정리](../pythagorean-theorem/)의 **역**입니다. 세 변의 길이가 $a$, $b$, $c$인 삼각형에서 $a^2 + b^2 = c^2$이면 $c$를 빗변으로 하는 직각삼각형($\angle C = 90^\circ$)입니다. 가장 긴 변 $c$에 대해 $c^2 \neq a^2 + b^2$이면 직각삼각형이 아닙니다. 직각삼각형이라면 빗변(가장 긴 변)에 대해 피타고라스 정리가 성립해야 하기 때문입니다.

## 왜 그럴까?

**1단계. 비교할 직각삼각형 만들기**

```figure
caption 주어진 △ABC와 새로 만든 직각삼각형 △DEF
size 300 170
point A 3.3 3 n
point B 0 0 sw
point C 3.3 0 se
point D 8.3 3 n
point E 5 0 sw
point F 8.3 0 se
fill A-B-C 1
fill D-E-F 2
poly A-B-C D-E-F
right D F E
label B-C "a"
label C-A "b"
label A-B "c"
label E-F "a"
label F-D "b"
label D-E "x"
ticks 1 B-C E-F
ticks 2 C-A F-D
```

세 변이 $a$, $b$, $c$이고 $a^2 + b^2 = c^2$인 삼각형 $ABC$와 따로, $\angle F = 90^\circ$이고 직각을 낀 두 변이 $\overline{EF} = a$, $\overline{FD} = b$인 직각삼각형 $DEF$를 그리고, 그 빗변의 길이를 $x$라 합니다.

**2단계. 피타고라스 정리로 빗변 비교하기**

$\triangle DEF$는 직각삼각형이므로 피타고라스 정리에 의해 $x^2 = a^2 + b^2$입니다. 그런데 $a^2 + b^2 = c^2$이므로

$$
x^2 = c^2
$$

$x$, $c$는 모두 양수이므로 $x = c$입니다.

**3단계. SSS 합동**

이제 두 삼각형은 $\overline{BC} = \overline{EF} = a$, $\overline{CA} = \overline{FD} = b$, $\overline{AB} = \overline{DE} = c$로 세 변이 각각 같으므로 $\triangle ABC \equiv \triangle DEF$ (**SSS 합동**)입니다. 따라서 대응각도 같아서

$$
\angle C = \angle F = 90^\circ
$$

## 피타고라스 수

$a^2 + b^2 = c^2$을 만족하는 세 자연수 $a$, $b$, $c$를 **피타고라스 수**라고 합니다. 자주 나오는 것은 다음과 같습니다.

| 피타고라스 수 | 확인 |
|---|---|
| $(3, 4, 5)$ | $9 + 16 = 25$ |
| $(5, 12, 13)$ | $25 + 144 = 169$ |
| $(8, 15, 17)$ | $64 + 225 = 289$ |
| $(7, 24, 25)$ | $49 + 576 = 625$ |

$(a, b, c)$가 피타고라스 수이면 자연수 $k$에 대해 $(ka, kb, kc)$도 피타고라스 수입니다. $(ka)^2 + (kb)^2 = k^2(a^2 + b^2) = k^2 c^2 = (kc)^2$이기 때문입니다. 예를 들어 $(3,4,5)$의 2배 $(6, 8, 10)$, 5배 $(15, 20, 25)$, $(8,15,17)$의 3배 $(24, 45, 51)$도 피타고라스 수입니다. 이런 삼각형은 서로 닮음입니다.


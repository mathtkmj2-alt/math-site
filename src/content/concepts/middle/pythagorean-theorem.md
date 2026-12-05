---
title: 피타고라스 정리
level: middle
grade: 중2
category: 피타고라스 정리
summary: 직각삼각형에서 빗변 길이의 제곱은 직각을 낀 두 변 길이의 제곱의 합과 같습니다. 정사각형 안에 합동인 직각삼각형 4개를 놓는 피타고라스의 방법으로 증명합니다.
formula: 'a^2 + b^2 = c^2 \quad (c\text{는 빗변})'
formulas:
  - name: 피타고라스 정리
    tex: 'a^2 + b^2 = c^2'
    note: '$\angle C = 90^\circ$인 직각삼각형 $ABC$에서 $a$, $b$는 직각을 낀 두 변, $c$는 빗변의 길이'
  - name: 빗변의 길이 구하기
    tex: 'c^2 = a^2 + b^2'
  - name: 직각을 낀 변의 길이 구하기
    tex: 'a^2 = c^2 - b^2, \quad b^2 = c^2 - a^2'
points:
  - '피타고라스 정리는 **직각삼각형에서만** 성립합니다.'
  - '**빗변**은 직각과 마주 보는 변이고, 직각삼각형에서 가장 긴 변입니다.'
  - '**피타고라스의 방법**: 한 변이 $a+b$인 정사각형 안에 합동인 직각삼각형 4개를 놓으면 가운데에 한 변이 $c$인 정사각형이 생기고, 넓이를 비교하면 $a^2 + b^2 = c^2$'
  - '직각삼각형의 닮음(빗변에 내린 수선)으로도 증명할 수 있습니다: $a^2 = c \cdot \overline{BD}$, $b^2 = c \cdot \overline{AD}$를 더함'
  - '변의 길이는 양수이므로 $c^2 = 25$이면 $c = 5$처럼 양수인 값만 답으로 합니다.'
order: 251
figure: |
  point A 4 3 n
  point B 0 0 sw
  point C 4 0 se
  poly A-B-C
  right A C B
  label B-C "a"
  label C-A "b"
  label A-B "c"
prerequisites: [elementary/triangle-area, middle/right-triangle-similarity]
---

## 정리의 내용

$\angle C = 90^\circ$인 직각삼각형 $ABC$에서 직각을 낀 두 변의 길이를 $a$, $b$, 빗변(직각과 마주 보는 변)의 길이를 $c$라 하면 $a^2 + b^2 = c^2$입니다. 두 변의 길이를 알면 나머지 한 변의 길이의 제곱을 $c^2 = a^2 + b^2$ 또는 $a^2 = c^2 - b^2$으로 구합니다.

## 왜 그럴까? (피타고라스의 방법)

직각을 낀 두 변이 $a$, $b$이고 빗변이 $c$인 직각삼각형 4개를 한 변이 $a+b$인 정사각형 안에 늘어놓고, 넓이를 비교합니다. 아래 그림은 $a = 3$, $b = 4$, $c = 5$로 그렸습니다.

**1단계. 합동인 직각삼각형 4개 놓기**

```figure
caption 한 변이 a+b인 정사각형 안의 합동인 직각삼각형 4개
size 260 260
point P 0 0 sw
point Q 7 0 se
point R 7 7 ne
point S 0 7 nw
point K1 4 0 s "E"
point K2 7 4 e "F"
point K3 3 7 n "G"
point K4 0 3 w "H"
fill P-K1-K4 3
fill Q-K2-K1 3
fill R-K3-K2 3
fill S-K4-K3 3
fill K1-K2-K3-K4 1
poly P-Q-R-S
poly K1-K2-K3-K4
right K1 P K4
right K2 Q K1
right K3 R K2
right K4 S K3
label P-K1 "b"
label K1-Q "a"
label Q-K2 "b"
label K2-R "a"
label R-K3 "b"
label K3-S "a"
label S-K4 "b"
label K4-P "a"
text 3.5 3.5 "c²"
```

한 변이 $a+b$인 정사각형 $PQRS$의 네 변을 같은 회전 방향으로 $b$, $a$의 길이로 나누는 점 $E$, $F$, $G$, $H$를 잡습니다. 네 모서리에 생기는 직각삼각형(초록)은 모두 직각을 낀 두 변이 $b$, $a$이므로 **SAS 합동**이고, 빗변 $\overline{EF}$, $\overline{FG}$, $\overline{GH}$, $\overline{HE}$의 길이는 모두 $c$입니다.

**2단계. 가운데 사각형은 정사각형**

```figure
caption ● + × = 90°이므로 ∠HEF = 90°
size 290 290
point P 0 0 sw
point Q 7 0 se
point R 7 7 ne
point S 0 7 nw
point K1 4 0 s "E"
point K2 7 4 e "F"
point K3 3 7 n "G"
point K4 0 3 w "H"
fill P-K1-K4 3
fill Q-K2-K1 3
poly P-Q-R-S
poly K1-K2-K3-K4
right K1 P K4
right K2 Q K1
angle K4 K1 P 1 "●"
angle Q K1 K2 2 "×"
right K4 K1 K2
```

직각삼각형에서 두 예각의 합은 $90^\circ$입니다. 점 $E$에서는 왼쪽 삼각형의 한 예각(●), 오른쪽 삼각형의 다른 예각(×), 가운데 사각형의 각이 모여 평각을 이루므로

$$
\begin{aligned}
\angle HEF &= 180^\circ - (\bullet + \times) \\
&= 180^\circ - 90^\circ = 90^\circ
\end{aligned}
$$

나머지 세 꼭짓점도 같습니다. 네 변이 모두 $c$이고 네 각이 모두 $90^\circ$이므로 가운데 사각형 $EFGH$는 **한 변이 $c$인 정사각형**(파랑)입니다.

**3단계. 삼각형을 옮겨 붙이기**

```figure
caption 삼각형 4개를 옮기면 한 변이 a, b인 두 정사각형이 남음
size 260 260
point P 0 0 sw
point Q 7 0 se
point R 7 7 ne
point S 0 7 nw
point U 4 0 -
point V 7 3 -
point W 4 7 -
point X 0 3 -
point M 4 3 - 
fill P-U-M 3
fill P-M-X 3
fill M-V-R 3
fill M-R-W 3
fill X-M-W-S 2
fill U-Q-V-M 1
poly P-Q-R-S
seg X-M M-V U-M M-W P-M M-R
label P-U "b"
label U-Q "a"
label Q-V "a"
label V-R "b"
text 2 5 "b²"
text 5.5 1.5 "a²"
```

같은 정사각형 안에서 직각삼각형 4개를 위 그림처럼 두 개씩 붙여 직사각형 2개로 옮기면, 남는 부분은 한 변이 $b$인 정사각형(주황)과 한 변이 $a$인 정사각형(파랑)입니다. 큰 정사각형의 넓이와 삼각형 4개의 넓이는 그대로이므로, **삼각형을 뺀 나머지 넓이도 같아야** 합니다.

$$
\begin{aligned}
&(\text{1단계의 가운데 정사각형}) \\
&= (\text{3단계의 두 정사각형})
\end{aligned}
$$

따라서 $c^2 = a^2 + b^2$입니다.

**4단계. 식으로 확인하기**

큰 정사각형의 넓이를 두 가지로 쓰면

- 1단계 그림: $4 \times \dfrac{1}{2}ab + c^2 = 2ab + c^2$
- 3단계 그림: $2ab + a^2 + b^2$ (직사각형 2개 + 정사각형 2개)

두 값이 같으므로 $2ab + c^2 = 2ab + a^2 + b^2$이고, 양변에서 $2ab$를 빼면 $a^2 + b^2 = c^2$입니다.

## 다른 증명: 직각삼각형의 닮음

```figure
caption ∠ACB = 90°, CD ⊥ AB
point A 0 0 sw
point B 5 0 se
point C 3.2 2.4 n
point D 3.2 0 s
fill A-D-C 1
fill C-D-B 2
poly A-B-C
seg C-D
right A C B
right C D B
label B-C "a"
label C-A "b"
```

꼭짓점 $C$에서 빗변 $\overline{AB}$에 내린 수선의 발을 $D$라 하면 [직각삼각형의 닮음](../right-triangle-similarity/)에 의해

- $\triangle ABC \backsim \triangle CBD$ (AA 닮음)이므로 $c : a = a : \overline{DB}$, 즉 $a^2 = c \cdot \overline{DB}$
- $\triangle ABC \backsim \triangle ACD$ (AA 닮음)이므로 $c : b = b : \overline{AD}$, 즉 $b^2 = c \cdot \overline{AD}$

두 식을 더하면 $\overline{AD} + \overline{DB} = c$이므로

$$
\begin{aligned}
a^2 + b^2 &= c\,(\overline{DB} + \overline{AD}) \\
&= c^2
\end{aligned}
$$

> 참고: 세 변 위에 정사각형을 그려 넓이를 옮기는 증명은 [피타고라스 정리의 설명 - 유클리드의 방법](../pythagorean-euclid/)에 있습니다.


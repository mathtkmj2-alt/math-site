---
title: 닮은 평면도형의 둘레의 길이의 비와 넓이의 비
level: middle
grade: 중2
category: 닮음의 응용
summary: '닮음비가 m : n인 두 평면도형에서 둘레의 길이의 비는 닮음비와 같은 m : n이고, 넓이의 비는 닮음비의 제곱인 m² : n²입니다.'
formula: '\begin{aligned}&\text{닮음비 } m : n \text{ 이면} \\ &(\text{둘레의 길이의 비}) = m : n \\ &(\text{넓이의 비}) = m^2 : n^2\end{aligned}'
formulas:
  - name: 둘레의 길이의 비
    tex: '(\text{둘레의 길이의 비}) = m : n'
    note: '닮음비가 $m : n$인 닮은 두 평면도형'
  - name: 넓이의 비
    tex: '(\text{넓이의 비}) = m^2 : n^2'
    note: '닮음비가 $m : n$인 닮은 두 평면도형'
points:
  - '둘레의 길이의 비는 **닮음비와 같음**'
  - '넓이의 비는 **닮음비의 제곱**: 길이가 $k$배이면 넓이는 $k^2$배'
  - '거꾸로 넓이의 비가 $m^2 : n^2$이면 닮음비는 $m : n$'
  - '모든 원은 서로 닮은 도형이므로, 반지름의 비가 $m : n$이면 둘레의 비 $m : n$, 넓이의 비 $m^2 : n^2$'
order: 248
figure: |
  size 320 180
  point A 1 3 n
  point B 0 0 sw
  point C 4 0 se
  point D 7.5 4.5 n
  point E 6 0 sw
  point F 12 0 se
  fill A-B-C 1
  fill D-E-F 2
  poly A-B-C
  poly D-E-F
  label B-C "m"
  label E-F "n"
  angle C B A 1
  angle F E D 1
  angle A C B 2
  angle D F E 2
prerequisites: [middle/similarity, middle/triangle-similarity]
---

## 개념

닮은 두 평면도형의 닮음비가 $m : n$이면

1. 둘레의 길이의 비는 $m : n$ (닮음비와 같음)
2. 넓이의 비는 $m^2 : n^2$ (닮음비의 제곱)

## 왜 그럴까?

닮음비를 $1 : k$라 하면, 큰 도형의 모든 길이는 작은 도형의 대응하는 길이의 $k$배입니다. ($m : n$이면 $k = \dfrac{n}{m}$)

**1단계. 둘레.** 작은 삼각형의 세 변을 $a$, $b$, $c$라 하면 큰 삼각형의 세 변은 $ka$, $kb$, $kc$입니다.

```figure
size 320 180
caption 닮음비 1 : k (그림은 k = 1.5)
point A 1 3 n
point B 0 0 sw
point C 4 0 se
point D 7.5 4.5 n
point E 6 0 sw
point F 12 0 se
fill A-B-C 1
fill D-E-F 2
poly A-B-C
poly D-E-F
label B-C "a"
label A-C "b"
label A-B "c"
label E-F "ka"
label D-F "kb"
label D-E "kc"
angle C B A 1
angle F E D 1
angle A C B 2
angle D F E 2
```

$$
\begin{aligned}
(\text{큰 둘레}) &= ka + kb + kc \\
&= k(a + b + c) = k \times (\text{작은 둘레})
\end{aligned}
$$

따라서 둘레의 길이의 비는 $1 : k$, 즉 닮음비와 같습니다. 다각형이면 변이 몇 개든 마찬가지입니다.

**2단계. 삼각형의 넓이.** 밑변이 $k$배가 되고, 높이도 대응하는 길이이므로 $k$배가 됩니다.

```figure
size 320 180
caption 밑변도 k배, 높이도 k배
point A 1 3 n
point B 0 0 sw
point C 4 0 se
point H 1 0 s
point D 7.5 4.5 n
point E 6 0 sw
point F 12 0 se
point K 7.5 0 s "H'"
fill A-B-C 1
fill D-E-F 2
poly A-B-C
poly D-E-F
dash A-H D-K
right A H C
right D K F
label B-C "a"
label E-F "ka"
text 1.45 1.5 "h"
text 8.2 2.25 "kh"
```

$$
\begin{aligned}
(\text{큰 넓이}) &= \frac{1}{2} \times ka \times kh \\
&= k^2 \times \frac{1}{2}ah = k^2 \times (\text{작은 넓이})
\end{aligned}
$$

따라서 넓이의 비는 $1 : k^2$입니다.

**3단계. 다각형.** 닮은 두 다각형은 대응하는 대각선으로 나누면 대응하는 삼각형끼리 닮음비가 $1 : k$로 닮습니다. 삼각형마다 넓이가 $k^2$배이므로 전체 넓이도 $k^2$배입니다.

```figure
size 320 170
caption 대응하는 삼각형끼리 넓이가 k²배
point A 0 0 -
point B 3 0 -
point C 3.6 2 -
point D 0.8 2.8 -
point E 6 0 -
point F 10.5 0 -
point G 11.4 3 -
point H 7.2 4.2 -
fill A-B-C 1
fill A-C-D 3
fill E-F-G 1
fill E-G-H 3
poly A-B-C-D
poly E-F-G-H
seg A-C E-G
```

**4단계. $m : n$으로 바꾸기.** $k = \dfrac{n}{m}$이면 넓이의 비는

$$
1 : \left(\frac{n}{m}\right)^2 = m^2 : n^2
$$

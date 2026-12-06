---
title: 이차방정식의 활용
level: middle
grade: 중3
category: 이차방정식
summary: 이차방정식의 활용 문제는 미지수 정하기, 방정식 세우기, 풀기, 확인하기 순서로 풉니다. 구한 해가 문제의 조건(양수, 자연수 등)에 맞는지 반드시 확인합니다.
formula: '\begin{aligned}&\text{미지수 정하기} \to \text{방정식 세우기} \\ &\to \text{풀기} \to \text{확인하기}\end{aligned}'
formulas:
  - name: 연속하는 두 정수
    tex: 'x - 1,\ x \quad \text{또는} \quad x,\ x + 1'
  - name: 연속하는 세 정수
    tex: 'x - 1,\ x,\ x + 1 \quad \text{또는} \quad x,\ x + 1,\ x + 2'
  - name: 연속하는 두 홀수(짝수)
    tex: 'x,\ x + 2'
  - name: 삼각형의 넓이
    tex: '\frac{1}{2} \times (\text{밑변}) \times (\text{높이})'
  - name: 직사각형의 넓이
    tex: '(\text{가로}) \times (\text{세로})'
  - name: 원의 넓이
    tex: '\pi \times (\text{반지름})^2'
  - name: 사다리꼴의 넓이
    tex: '\begin{aligned}&\frac{1}{2} \times \{(\text{윗변}) + (\text{아랫변})\} \\ &\quad \times (\text{높이})\end{aligned}'
points:
  - '① **미지수 정하기**: 무엇을 $x$로 놓을지 정함'
  - '② **이차방정식 세우기**: 문제의 뜻에 맞게 식을 세움'
  - '③ **이차방정식 풀기**'
  - '④ **확인하기**: 구한 해가 문제의 뜻에 맞는지 확인'
  - '거리·길이·넓이·부피·시간·속력은 **양수**, 사람 수·나이·개수는 **자연수**여야 함 → 맞지 않는 해는 버림'
order: 372
prerequisites: [middle/quadratic-factoring-solution, middle/quadratic-formula]
---

## 개념

활용 문제는 다음 순서로 풉니다.

1. **미지수 정하기**: 구하는 것을 $x$로 놓습니다.
2. **이차방정식 세우기**: 조건을 식으로 나타냅니다.
3. **이차방정식 풀기**: 인수분해나 근의 공식으로 풉니다.
4. **확인하기**: 해가 문제의 조건에 맞는지 봅니다. 이차방정식은 해가 2개 나오는 경우가 많아, 그중 하나를 버려야 할 때가 많습니다.

## 풀이 과정

```figure
size 240 150
point A 0 0 -
point B 8 0 -
point C 8 5 -
point D 0 5 -
fill A-B-C-D 1
poly A-B-C-D
right B A D
right C B A
right D C B
right A D C
label A-B "x+3"
label D-A "x"
text 4 2.5 "넓이 40"
caption 가로가 세로보다 3 m 긴 직사각형
```

넓이가 $40\,\text{m}^2$이고 가로가 세로보다 $3\,\text{m}$ 긴 직사각형의 세로를 구합니다.

**① 미지수.** 세로를 $x\,\text{m}$라 하면 가로는 $(x+3)\,\text{m}$입니다.

**② 방정식.** $x(x + 3) = 40$

**③ 풀기.**

$$
\begin{aligned}
x^2 + 3x - 40 &= 0 \\
(x + 8)(x - 5) &= 0
\end{aligned}
$$

이므로 $x = -8$ 또는 $x = 5$입니다.

**④ 확인.** 길이는 양수이므로 $x = 5$입니다. 세로 $5\,\text{m}$, 가로 $8\,\text{m}$이고 $5 \times 8 = 40$이 맞습니다.

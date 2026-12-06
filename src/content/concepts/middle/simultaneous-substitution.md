---
title: 대입법
level: middle
grade: 중2
category: 연립일차방정식
summary: 대입법은 한 방정식을 한 미지수에 대한 식으로 나타낸 뒤 다른 방정식에 대입하여 한 미지수를 없애고 연립방정식을 푸는 방법입니다.
formula: '\begin{aligned}&y = mx + n \ \text{을} \\ &ax + by = c \ \text{에 대입} \\ &\Rightarrow ax + b(mx + n) = c\end{aligned}'
formulas:
  - name: 대입법
    tex: '\begin{cases} y = mx + n \\ ax + by = c \end{cases} \Rightarrow ax + b(mx + n) = c'
    note: '$y$를 없앤 $x$에 대한 일차방정식이 됨'
points:
  - '**소거**: 미지수가 2개인 연립방정식에서 한 미지수를 없애는 것'
  - '**대입법**: 한 방정식을 한 미지수에 대한 식으로 나타낸 다음, 이를 다른 방정식에 대입하여 한 미지수를 소거한 후 해를 구하는 방법'
  - '① 한 방정식을 $x = (y\text{의 식})$ 또는 $y = (x\text{의 식})$ 꼴로 나타냄'
  - '② ①의 식을 다른 방정식에 대입하여 일차방정식을 풂'
  - '③ ②에서 구한 해를 ①의 식에 대입하여 다른 미지수의 값을 구함'
  - '한 방정식이 이미 $x = (y\text{의 식})$ 또는 $y = (x\text{의 식})$ 꼴이면 대입법이 편리'
  - '대입법과 가감법 중 어느 방법으로 풀어도 해는 같음'
order: 362
prerequisites: [middle/simultaneous-equations, middle/equality-properties]
---

## 개념

연립방정식에서 한 미지수를 없애는 것을 **소거**라고 합니다. 한 방정식을 $y = (x\text{의 식})$ 꼴로 바꾸어 다른 방정식의 $y$ 자리에 넣으면 $y$가 소거되어 $x$에 대한 일차방정식이 됩니다. 이렇게 푸는 방법이 **대입법**입니다.

## 풀이 과정

$$
\begin{cases}
2x + y = 7 & \cdots (1) \\
3x - 2y = 7 & \cdots (2)
\end{cases}
$$

**1단계.** 식 (1)을 $y$에 대하여 풀면 $y = 7 - 2x \ \cdots (3)$

**2단계.** 식 (3)을 식 (2)에 대입합니다.

$$
\begin{aligned}
3x - 2(7 - 2x) &= 7 \\
7x - 14 &= 7 \\
x &= 3
\end{aligned}
$$

**3단계.** $x = 3$을 식 (3)에 대입하면 $y = 7 - 6 = 1$입니다.

## 왜 그럴까?

$(x, y)$가 연립방정식의 해이면 식 (1)이 참이므로 $y$는 $7 - 2x$와 같은 값입니다. 같은 값끼리는 바꾸어 넣어도 식 (2)가 여전히 참이므로, 대입해서 얻은 일차방정식의 해가 곧 연립방정식의 해의 $x$값입니다.

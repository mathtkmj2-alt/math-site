---
title: 역함수
level: high
grade: 공통수학2
category: 함수와 그래프
summary: 함수 f가 일대일대응일 때, Y의 각 원소 y에 f(x) = y인 X의 원소 x를 대응시키는 함수가 역함수 f⁻¹입니다. y = f(x)를 x에 대하여 푼 뒤 x와 y를 바꾸어 구합니다.
formula: '\begin{aligned}&f^{-1} : Y \to X \\ &y = f(x) \iff x = f^{-1}(y)\end{aligned}'
formulas:
  - name: 역함수
    tex: 'f^{-1} : Y \to X,\quad x = f^{-1}(y)'
  - name: 역함수의 정의
    tex: 'y = f(x) \iff x = f^{-1}(y)'
  - name: 역함수가 존재할 조건
    tex: 'f^{-1}\text{이 존재} \iff f\text{가 일대일대응}'
    note: '필요충분조건'
  - name: 역함수 구하기
    tex: '\begin{aligned}&y = f(x) \xrightarrow{x\text{에 대해 풂}} x = f^{-1}(y) \\ &\xrightarrow{x,\ y\text{를 바꿈}} y = f^{-1}(x)\end{aligned}'
figure: |
  size 280 200
  point q1 0.9 0 -
  point q2 0.877 0.378 -
  point q3 0.811 0.738 -
  point q4 0.704 1.06 -
  point q5 0.561 1.329 -
  point q6 0.39 1.532 -
  point q7 0.2 1.657 -
  point q8 0 1.7 -
  point q9 -0.2 1.657 -
  point q10 -0.39 1.532 -
  point q11 -0.561 1.329 -
  point q12 -0.704 1.06 -
  point q13 -0.811 0.738 -
  point q14 -0.877 0.378 -
  point q15 -0.9 0 -
  point q16 -0.877 -0.378 -
  point q17 -0.811 -0.738 -
  point q18 -0.704 -1.06 -
  point q19 -0.561 -1.329 -
  point q20 -0.39 -1.532 -
  point q21 -0.2 -1.657 -
  point q22 0 -1.7 -
  point q23 0.2 -1.657 -
  point q24 0.39 -1.532 -
  point q25 0.561 -1.329 -
  point q26 0.704 -1.06 -
  point q27 0.811 -0.738 -
  point q28 0.877 -0.378 -
  poly q1-q2-q3-q4-q5-q6-q7-q8-q9-q10-q11-q12-q13-q14-q15-q16-q17-q18-q19-q20-q21-q22-q23-q24-q25-q26-q27-q28
  point q29 4.9 0 -
  point q30 4.877 0.378 -
  point q31 4.811 0.738 -
  point q32 4.704 1.06 -
  point q33 4.561 1.329 -
  point q34 4.39 1.532 -
  point q35 4.2 1.657 -
  point q36 4 1.7 -
  point q37 3.8 1.657 -
  point q38 3.61 1.532 -
  point q39 3.439 1.329 -
  point q40 3.296 1.06 -
  point q41 3.189 0.738 -
  point q42 3.123 0.378 -
  point q43 3.1 0 -
  point q44 3.123 -0.378 -
  point q45 3.189 -0.738 -
  point q46 3.296 -1.06 -
  point q47 3.439 -1.329 -
  point q48 3.61 -1.532 -
  point q49 3.8 -1.657 -
  point q50 4 -1.7 -
  point q51 4.2 -1.657 -
  point q52 4.39 -1.532 -
  point q53 4.561 -1.329 -
  point q54 4.704 -1.06 -
  point q55 4.811 -0.738 -
  point q56 4.877 -0.378 -
  poly q29-q30-q31-q32-q33-q34-q35-q36-q37-q38-q39-q40-q41-q42-q43-q44-q45-q46-q47-q48-q49-q50-q51-q52-q53-q54-q55-q56
  point q57 0.1 0 w dot "x"
  point q58 3.9 0 e dot "y"
  point q59 0.15 0.35 -
  point q60 3.85 0.35 -
  seg q59-q60
  point q61 3.69 0.262 -
  point q62 3.69 0.438 -
  seg q61-q60 q62-q60
  point q63 3.85 -0.35 -
  point q64 0.15 -0.35 -
  seg q63-q64
  point q65 0.31 -0.262 -
  point q66 0.31 -0.438 -
  seg q65-q64 q66-q64
  text 2 0.7 "f"
  text 2 -0.7 "f⁻¹"
  text 0 2.05 "X"
  text 4 2.05 "Y"
  caption y = f(x) ⟺ x = f⁻¹(y)
points:
  - '$f : X \to Y$가 일대일대응이면 $Y$의 각 원소 $y$에 대하여 $f(x) = y$인 $X$의 원소 $x$가 오직 하나씩 존재함'
  - '$f(a) = b \iff f^{-1}(b) = a$'
  - '**구하는 순서**: ① 일대일대응인지 확인 ② $y = f(x)$를 $x$에 대하여 풀어 $x = f^{-1}(y)$ 꼴로 ③ $x$와 $y$를 서로 바꾸어 $y = f^{-1}(x)$'
  - '$f$의 치역이 $f^{-1}$의 정의역, $f$의 정의역이 $f^{-1}$의 치역'
order: 2418
prerequisites: [high/one-to-one-functions, high/composite-functions]
---

## 개념

함수 $f : X \to Y$가 **일대일대응**이면 $Y$의 각 원소 $y$에 대하여 $f(x) = y$인 $X$의 원소 $x$가 오직 하나 있습니다. 이때 $y$에 이 $x$를 대응시키면 $Y$를 정의역, $X$를 공역으로 하는 새로운 함수가 되고, 이 함수를 $f$의 **역함수**라 하며 $f^{-1}$로 나타냅니다.

$$
f^{-1} : Y \to X,\quad x = f^{-1}(y)
$$

## 왜 일대일대응이어야 할까?

거꾸로 한 대응이 함수가 되려면 $Y$의 각 원소에 $X$의 원소가 오직 하나씩 대응해야 합니다.

- $f$가 일대일함수가 아니면 $f(x_1) = f(x_2) = y$ ($x_1 \neq x_2$)인 $y$가 있어, 거꾸로 하면 $y$에 두 값이 대응합니다.
- 치역이 공역과 다르면 공역에 치역 밖의 원소 $y$가 있어, 거꾸로 하면 $y$에 대응하는 값이 없습니다.

두 경우를 모두 피하는 것이 일대일대응이므로, 역함수가 존재하기 위한 필요충분조건은 $f$가 일대일대응인 것입니다.

## 역함수 구하기

함수는 보통 정의역의 원소를 $x$, 치역의 원소를 $y$로 쓰므로 $x = f^{-1}(y)$도 $x$와 $y$를 바꾸어 $y = f^{-1}(x)$로 씁니다. 예를 들어 $y = 3x - 6$을 $x$에 대하여 풀면 $x = \dfrac{1}{3}y + 2$이고, $x$와 $y$를 바꾸면

$$
y = \frac{1}{3}x + 2
$$

가 역함수입니다.

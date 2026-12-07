---
title: 일대일함수와 일대일대응
level: high
grade: 공통수학2
category: 함수와 그래프
summary: 정의역의 서로 다른 원소에 서로 다른 함숫값이 대응하는 함수가 일대일함수이고, 일대일함수이면서 치역과 공역이 같은 함수가 일대일대응입니다.
formula: '\begin{aligned}&x_1 \neq x_2 \Rightarrow f(x_1) \neq f(x_2) \\ &\{f(x) \mid x \in X\} = Y\end{aligned}'
formulas:
  - name: 일대일함수
    tex: 'x_1 \neq x_2 \Rightarrow f(x_1) \neq f(x_2)'
    note: '정의역 $X$의 임의의 두 원소 $x_1$, $x_2$에 대하여'
  - name: 일대일함수 (대우)
    tex: 'f(x_1) = f(x_2) \Rightarrow x_1 = x_2'
  - name: 일대일대응
    tex: '\begin{aligned}&\text{일대일함수이고} \\ &\{f(x) \mid x \in X\} = Y\end{aligned}'
    note: '(치역) = (공역)'
figure: |
  size 280 210
  point q1 0.9 0 -
  point q2 0.877 0.445 -
  point q3 0.811 0.868 -
  point q4 0.704 1.247 -
  point q5 0.561 1.564 -
  point q6 0.39 1.802 -
  point q7 0.2 1.95 -
  point q8 0 2 -
  point q9 -0.2 1.95 -
  point q10 -0.39 1.802 -
  point q11 -0.561 1.564 -
  point q12 -0.704 1.247 -
  point q13 -0.811 0.868 -
  point q14 -0.877 0.445 -
  point q15 -0.9 0 -
  point q16 -0.877 -0.445 -
  point q17 -0.811 -0.868 -
  point q18 -0.704 -1.247 -
  point q19 -0.561 -1.564 -
  point q20 -0.39 -1.802 -
  point q21 -0.2 -1.95 -
  point q22 0 -2 -
  point q23 0.2 -1.95 -
  point q24 0.39 -1.802 -
  point q25 0.561 -1.564 -
  point q26 0.704 -1.247 -
  point q27 0.811 -0.868 -
  point q28 0.877 -0.445 -
  poly q1-q2-q3-q4-q5-q6-q7-q8-q9-q10-q11-q12-q13-q14-q15-q16-q17-q18-q19-q20-q21-q22-q23-q24-q25-q26-q27-q28
  point q29 4.9 0 -
  point q30 4.877 0.445 -
  point q31 4.811 0.868 -
  point q32 4.704 1.247 -
  point q33 4.561 1.564 -
  point q34 4.39 1.802 -
  point q35 4.2 1.95 -
  point q36 4 2 -
  point q37 3.8 1.95 -
  point q38 3.61 1.802 -
  point q39 3.439 1.564 -
  point q40 3.296 1.247 -
  point q41 3.189 0.868 -
  point q42 3.123 0.445 -
  point q43 3.1 0 -
  point q44 3.123 -0.445 -
  point q45 3.189 -0.868 -
  point q46 3.296 -1.247 -
  point q47 3.439 -1.564 -
  point q48 3.61 -1.802 -
  point q49 3.8 -1.95 -
  point q50 4 -2 -
  point q51 4.2 -1.95 -
  point q52 4.39 -1.802 -
  point q53 4.561 -1.564 -
  point q54 4.704 -1.247 -
  point q55 4.811 -0.868 -
  point q56 4.877 -0.445 -
  poly q29-q30-q31-q32-q33-q34-q35-q36-q37-q38-q39-q40-q41-q42-q43-q44-q45-q46-q47-q48-q49-q50-q51-q52-q53-q54-q55-q56
  point q57 0.15 1.3 w dot "1"
  point q58 0.15 0 w dot "2"
  point q59 0.15 -1.3 w dot "3"
  point q60 3.85 1.3 e dot "a"
  point q61 3.85 0 e dot "b"
  point q62 3.85 -1.3 e dot "c"
  point q63 0.244 1.267 -
  point q64 3.756 0.033 -
  seg q63-q64
  point q65 3.553 -0.001 -
  point q66 3.619 0.186 -
  seg q65-q64 q66-q64
  point q67 0.244 0.033 -
  point q68 3.756 1.267 -
  seg q67-q68
  point q69 3.619 1.114 -
  point q70 3.553 1.301 -
  seg q69-q68 q70-q68
  point q71 0.25 -1.3 -
  point q72 3.75 -1.3 -
  seg q71-q72
  point q73 3.57 -1.399 -
  point q74 3.57 -1.201 -
  seg q73-q72 q74-q72
  text 0 2.35 "X"
  text 4 2.35 "Y"
  point q75 1.3 2.2 -
  point q76 2.7 2.2 -
  seg q75-q76
  point q77 2.55 2.118 -
  point q78 2.55 2.283 -
  seg q77-q76 q78-q76
  text 2 2.5 "f"
  caption 일대일대응: 서로 다른 원소에 서로 다른 값, 치역 = 공역
points:
  - '**일대일함수**: 정의역의 서로 다른 두 원소에 대한 함숫값이 서로 다른 함수'
  - '**일대일대응**: 일대일함수이면서 치역과 공역이 같은 함수'
  - '일대일대응이면 일대일함수이지만, 일대일함수라고 해서 모두 일대일대응인 것은 아님'
  - '일대일함수의 그래프는 치역의 각 원소 $k$에 대하여 **직선 $y = k$와 오직 한 점**에서 만남 ($x$축에 평행한 직선)'
  - '일대일대응의 그래프는 여기에 더해 치역과 공역이 같음'
order: 2406
prerequisites: [high/functions, high/function-graph]
---

## 개념

함수 $f : X \to Y$에서 정의역 $X$의 임의의 두 원소 $x_1$, $x_2$에 대하여

$$
x_1 \neq x_2 \text{이면 } f(x_1) \neq f(x_2)
$$

가 성립하면 $f$를 **일대일함수**라고 합니다. 이 명제의 대우 '$f(x_1) = f(x_2)$이면 $x_1 = x_2$'가 성립해도 일대일함수입니다.

일대일함수이면서 치역과 공역이 같은 함수, 즉 $\{f(x) \mid x \in X\} = Y$인 함수를 **일대일대응**이라고 합니다. 일대일대응에서는 $Y$의 모든 원소가 $X$의 원소와 하나씩 짝을 이룹니다.

## 그래프로 판별하기

일대일함수는 서로 다른 $x$에 같은 함숫값이 대응하지 않으므로, 치역의 원소 $k$에 대하여 $f(x) = k$인 $x$가 오직 하나입니다. 따라서 그래프와 직선 $y = k$는 오직 한 점에서 만납니다. 두 점 이상에서 만나는 $k$가 있으면 일대일함수가 아닙니다.

정의역과 공역이 실수 전체인 함수는 $x$의 값이 커질 때 $f(x)$의 값이 항상 커지거나 항상 작아지면 일대일함수이고, 여기에 치역이 실수 전체이면 일대일대응입니다.

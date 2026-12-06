---
title: 연립방정식의 활용
level: middle
grade: 중2
category: 연립일차방정식
summary: 구하려는 두 값을 x, y로 놓고 수량 사이의 관계 두 가지로 연립방정식을 세워 풉니다. 자연수, 나이, 가격과 개수, 증가와 감소, 일에 대한 문제의 식 세우는 방법을 정리합니다.
formula: '\begin{aligned}&\text{미지수 정하기} \to \text{연립방정식 세우기} \\ &\to \text{연립방정식 풀기} \to \text{확인하기}\end{aligned}'
formulas:
  - name: 두 자리 자연수
    tex: '10x + y'
    note: '십의 자리의 숫자가 $x$, 일의 자리의 숫자가 $y$'
  - name: '$x$년 전, $x$년 후의 나이'
    tex: '\begin{aligned}&(x\text{년 전}) = (\text{현재}) - x \\ &(x\text{년 후}) = (\text{현재}) + x\end{aligned}'
  - name: 전체 가격
    tex: '(\text{물건의 개수}) \times (\text{한 개의 가격})'
  - name: '$x$가 $a\%$ 증가'
    tex: '\begin{aligned}&\text{증가량}: \frac{a}{100}x \\ &\text{전체 양}: \left(1 + \frac{a}{100}\right)x\end{aligned}'
  - name: '$y$가 $b\%$ 감소'
    tex: '\begin{aligned}&\text{감소량}: \frac{b}{100}y \\ &\text{전체 양}: \left(1 - \frac{b}{100}\right)y\end{aligned}'
  - name: 일에 대한 문제
    tex: '(\text{전체 일의 양}) = 1'
    note: '한 사람이 단위 시간(1분, 1시간, 하루 등)에 하는 일의 양을 $x$, $y$로 놓음'
points:
  - '**① 미지수 정하기**: 구하려고 하는 값을 미지수 $x$, $y$로 놓음'
  - '**② 연립방정식 세우기**: 수량 사이의 관계를 찾아 연립방정식을 세움'
  - '**③ 연립방정식 풀기**: 대입법 또는 가감법으로 해를 구함'
  - '**④ 확인하기**: 구한 해가 문제의 뜻에 맞는지 확인 (나이, 개수, 횟수 등은 자연수)'
  - '전체의 $a\%$는 $\dfrac{a}{100} \times (\text{전체 양})$'
order: 366
prerequisites: [middle/simultaneous-elimination, middle/linear-equation-word-problems]
---

## 개념

모르는 양이 두 개이면 둘 다 미지수로 놓고, 문제에서 서로 다른 관계 두 개를 찾아 식 두 개를 세웁니다. 미지수가 1개인 일차방정식으로 세우는 것보다 식을 세우기가 쉬운 경우가 많습니다.

## 풀이 과정

한 개에 700원인 공책과 500원인 연필을 합하여 10개 사고 6200원을 냈을 때, 공책을 $x$개, 연필을 $y$개라 하면

$$
\begin{cases}
x + y = 10 & (\text{개수}) \\
700x + 500y = 6200 & (\text{가격})
\end{cases}
$$

둘째 식을 $100$으로 나누면 $7x + 5y = 62$이고, 첫째 식×5를 빼면 $2x = 12$이므로 $x = 6$, $y = 4$입니다. 확인하면 $6 + 4 = 10$(개), $4200 + 2000 = 6200$(원)으로 맞습니다.

## 증가·감소 식의 유도

$x$의 $a\%$는 $x \times \dfrac{a}{100}$이므로 $a\%$ 증가한 양은

$$
x + \frac{a}{100}x = \left(1 + \frac{a}{100}\right)x
$$

입니다. 같은 방법으로 $y$가 $b\%$ 감소한 양은 $y - \dfrac{b}{100}y = \left(1 - \dfrac{b}{100}\right)y$입니다. 예를 들어 $20\%$ 증가는 $1.2x$, $10\%$ 감소는 $0.9y$입니다.

거리·속력·시간 문제는 [거리·속력·시간에 대한 연립방정식](../simultaneous-speed-problems/)에서 따로 정리합니다.

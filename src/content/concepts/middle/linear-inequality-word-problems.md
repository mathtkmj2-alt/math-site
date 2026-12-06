---
title: 일차부등식의 활용
level: middle
grade: 중2
category: 일차부등식
summary: 구하려는 값을 x로 놓고 수량 사이의 대소 관계로 일차부등식을 세워 풉니다. 수, 유리한 방법 선택, 단체 입장 할인, 거리·속력·시간에 대한 문제의 식 세우는 방법을 정리합니다.
formula: '\begin{aligned}&\text{미지수 정하기} \to \text{일차부등식 세우기} \\ &\to \text{일차부등식 풀기} \to \text{확인하기}\end{aligned}'
formulas:
  - name: 연속하는 세 정수
    tex: 'x - 1,\ x,\ x + 1 \quad \text{또는} \quad x,\ x + 1,\ x + 2'
  - name: 연속하는 세 홀수(짝수)
    tex: 'x - 2,\ x,\ x + 2'
    note: '$x > 2$'
  - name: 도매점이 유리한 경우
    tex: '\begin{aligned}&(\text{동네 상점의 가격}) \\ &> (\text{도매점의 가격}) + (\text{교통비})\end{aligned}'
  - name: 단체 입장이 유리한 경우
    tex: '(x\text{명의 입장료}) > (a\text{명의 단체 입장료})'
    note: '$x$명이 입장할 때 $a$명의 단체 입장료를 내는 경우, $x < a$'
  - name: 거리, 속력, 시간
    tex: '\begin{aligned}&(\text{거리}) = (\text{속력}) \times (\text{시간}) \\ &(\text{속력}) = \frac{(\text{거리})}{(\text{시간})} \\ &(\text{시간}) = \frac{(\text{거리})}{(\text{속력})}\end{aligned}'
points:
  - '**① 미지수 정하기**: 문제의 뜻을 파악하고 구하려는 것을 미지수 $x$로 놓음'
  - '**② 일차부등식 세우기**: 수량 사이의 대소 관계를 찾아 $x$에 대한 일차부등식을 세움'
  - '**③ 일차부등식 풀기**'
  - '**④ 확인하기**: 구한 해가 문제의 뜻에 맞는지 확인'
  - '크다, 초과: $>$ / 작다, 미만: $<$ / 크거나 같다, 이상, 작지 않다: $\ge$ / 작거나 같다, 이하, 크지 않다: $\le$'
  - '거리, 속력, 시간의 단위가 다르면 먼저 통일 ($1\,\text{km} = 1000\,\text{m}$, $1\text{분} = \dfrac{1}{60}\text{시간}$)'
order: 352
prerequisites: [middle/linear-inequality-complex, middle/linear-equation-word-problems]
---

## 개념

일차방정식의 활용과 순서는 같지만, 등식 대신 **대소 관계**(크다, 작다, 이상, 이하 등)를 찾아 부등식을 세웁니다. 답은 하나의 값이 아니라 **범위**로 나오므로, 문제에서 묻는 것이 "최대 몇 개", "최소 몇 명"처럼 범위 안의 특정한 값인지 확인합니다.

## 식 세우기

**유리한 방법 선택.** 도매점에 가는 쪽이 유리하려면 도매점에서 드는 전체 비용(물건값과 교통비의 합)이 동네 상점에서 드는 비용보다 적어야 합니다.

$$
\begin{aligned}
&(\text{동네 상점의 가격}) \\
&> (\text{도매점의 가격}) + (\text{교통비})
\end{aligned}
$$

**단체 입장 할인.** $a$명 이상이면 단체 입장료가 적용될 때, $a$명보다 적은 $x$명이 입장하면서 $a$명의 단체 입장료를 내는 것이 유리하려면

$$
\begin{aligned}
&(x\text{명의 입장료}) \\
&> (a\text{명의 단체 입장료})
\end{aligned}
$$

(단, $x < a$)

**거리·속력·시간.** 시속 $v\,\text{km}$로 $x\,\text{km}$를 가는 데 걸리는 시간은 $\dfrac{x}{v}$시간입니다. 왕복이나 갈 때와 올 때의 속력이 다른 경우, 각 구간의 시간을 더하여 전체 시간에 대한 부등식을 세웁니다.

$$
\begin{aligned}
&(\text{갈 때 걸린 시간}) + (\text{올 때 걸린 시간}) \\
&\le (\text{전체 시간})
\end{aligned}
$$

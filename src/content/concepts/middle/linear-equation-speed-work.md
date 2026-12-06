---
title: 거리·속력·시간과 일에 대한 활용
level: middle
grade: 중1
category: 문자와 식
summary: 거리·속력·시간 문제는 (거리)=(속력)×(시간)을 이용하고 단위를 통일한 뒤 방정식을 세웁니다. 일에 대한 문제는 전체 일의 양을 1로 놓고 단위 시간 동안 하는 일의 양을 구합니다.
formula: '\begin{aligned}&(\text{거리}) = (\text{속력}) \times (\text{시간}) \\ &a\text{일 걸리는 일: 하루에 } \dfrac{1}{a}\end{aligned}'
formulas:
  - name: 거리
    tex: '(\text{거리}) = (\text{속력}) \times (\text{시간})'
  - name: 속력
    tex: '(\text{속력}) = \dfrac{(\text{거리})}{(\text{시간})}'
  - name: 시간
    tex: '(\text{시간}) = \dfrac{(\text{거리})}{(\text{속력})}'
  - name: 하루(단위 시간) 동안 하는 일의 양
    tex: '\dfrac{1}{a}'
    note: '전체 일의 양을 1로 볼 때, 혼자 완성하는 데 $a$일이 걸리면'
  - name: 단위 바꾸기
    tex: '\begin{aligned}&1\text{ km} = 1000\text{ m},\quad 1\text{ m} = 100\text{ cm} \\ &1\text{시간} = 60\text{분},\quad 1\text{분} = \dfrac{1}{60}\text{시간}\end{aligned}'
points:
  - '**거리·속력·시간**: 세 양의 단위가 다르면 방정식을 세우기 전에 **단위를 통일**'
  - '**일에 대한 문제**: 전체 일의 양을 $1$로 놓고, 단위 시간(1일, 1시간 등) 동안 할 수 있는 일의 양을 구함'
order: 146
prerequisites: [middle/linear-equation-word-problems]
---

## 개념

- **거리·속력·시간**: (거리) = (속력) × (시간)과 이 식을 변형한 두 식으로 방정식을 세웁니다. 단위가 다르면 먼저 통일합니다.
- **일**: 전체 일의 양을 1로 놓고, 단위 시간 동안 할 수 있는 일의 양을 구하여 방정식을 세웁니다.

## 유도 과정

**거리·속력·시간.** (거리) = (속력) × (시간)의 양변을 (시간)으로 나누면 속력, (속력)으로 나누면 시간을 구하는 식이 됩니다. 예를 들어 집에서 공원까지 $x$ km를 시속 4 km로 갔다가 시속 6 km로 돌아와 모두 2시간 30분 걸렸다면, 2시간 30분 $= \dfrac{5}{2}$시간으로 단위를 맞추어

$$
\begin{aligned}
\frac{x}{4} + \frac{x}{6} &= \frac{5}{2} \\
3x + 2x &= 30 \\
x &= 6
\end{aligned}
$$

**일.** 전체 일의 양을 1로 볼 때 혼자 $a$일 걸리면 하루에 전체의 $\dfrac{1}{a}$만큼 합니다. 혼자 하면 6일, 12일 걸리는 두 사람이 함께 하면 하루에 $\dfrac{1}{6} + \dfrac{1}{12} = \dfrac{1}{4}$만큼 하므로, 함께 $x$일 동안 일하여 끝낸다면

$$
\frac{1}{4}x = 1, \quad x = 4
$$

---
title: 문자를 사용한 식
level: middle
grade: 중1
category: 문자와 식
summary: 문자를 사용하면 수량 사이의 관계를 간단한 식으로 나타낼 수 있습니다. 도형의 둘레·넓이, 단위와 백분율, 거리·속력·시간처럼 식을 세울 때 자주 쓰는 공식을 모았습니다.
formula: '\begin{aligned}&(\text{거리}) = (\text{속력}) \times (\text{시간}) \\ &x\,\% = \dfrac{x}{100},\quad a\text{분} = \dfrac{a}{60}\text{시간}\end{aligned}'
formulas:
  - name: 직사각형의 둘레의 길이
    tex: '2(a + b)'
    note: '가로 $a$, 세로 $b$'
  - name: 직사각형의 넓이
    tex: 'ab'
  - name: 삼각형의 넓이
    tex: '\dfrac{1}{2}ah'
    note: '밑변 $a$, 높이 $h$'
  - name: 사다리꼴의 넓이
    tex: '\dfrac{1}{2}(a + b)h'
    note: '윗변 $a$, 아랫변 $b$, 높이 $h$'
  - name: 분을 시간으로
    tex: 'a\text{분} = \dfrac{a}{60}\text{시간}'
  - name: 백분율
    tex: 'x\,\% = \dfrac{x}{100}'
  - name: 센티미터를 미터로
    tex: 'x\text{ cm} = \dfrac{x}{100}\text{ m}'
  - name: 거리·속력·시간
    tex: '\begin{aligned}&(\text{거리}) = (\text{속력}) \times (\text{시간}) \\ &(\text{속력}) = \dfrac{(\text{거리})}{(\text{시간})} \\ &(\text{시간}) = \dfrac{(\text{거리})}{(\text{속력})}\end{aligned}'
points:
  - '**문자의 사용**: 문자를 쓰면 수량 사이의 관계를 식으로 간단히 나타낼 수 있음'
  - '식 세우기: 문제의 뜻에서 규칙 찾기 → 규칙에 맞게 문자로 식 세우기'
  - '식으로 나타낼 때는 **단위**를 함께 씀 (원, km, cm² 등)'
order: 131
figure: |
  size 340 120
  point P1 0 0 -
  point P2 4 0 -
  point P3 4 3 -
  point P4 0 3 -
  poly P1-P2-P3-P4
  text 2 -0.6 "a"
  text -0.5 1.5 "b"
  point T1 5.5 0 -
  point T2 9.5 0 -
  point T3 6.7 3 -
  point T4 6.7 0 -
  poly T1-T2-T3
  dash T3-T4
  right T1 T4 T3
  text 7.5 -0.6 "a"
  text 7.1 1.3 "h"
  point R1 11 0 -
  point R2 16 0 -
  point R3 15 3 -
  point R4 12.2 3 -
  point R5 12.2 0 -
  poly R1-R2-R3-R4
  dash R4-R5
  right R1 R5 R4
  text 13.6 3.6 "a"
  text 13.5 -0.6 "b"
  text 12.6 1.3 "h"
prerequisites: [middle/sign-omission]
---

## 개념

값이 정해지지 않았거나 여러 가지로 바뀌는 수량은 $a$, $x$ 같은 문자로 나타냅니다. 문자를 사용하여 식을 세울 때는

1. 문제의 뜻을 파악하여 수량 사이의 규칙을 찾고,
2. 그 규칙에 맞게 문자를 사용하여 식을 세웁니다. 이때 단위를 함께 씁니다.

예를 들어 한 권에 $a$원인 공책 4권의 값은 $a \times 4 = 4a$(원), 시속 $x$ km로 3시간 동안 간 거리는 $x \times 3 = 3x$(km)입니다.

## 유도 과정

**단위와 백분율.** 1시간은 60분이므로 1분은 $\dfrac{1}{60}$시간이고, $a$분은 $\dfrac{a}{60}$시간입니다. 1 m는 100 cm이므로 $x$ cm는 $\dfrac{x}{100}$ m입니다. $x\,\%$는 전체를 100으로 볼 때 $x$만큼이므로 $\dfrac{x}{100}$입니다.

**거리·속력·시간.** 속력은 단위 시간 동안 가는 거리이므로 (거리) = (속력) × (시간)이고, 이 식의 양변을 (시간) 또는 (속력)으로 나누면 나머지 두 식이 나옵니다.

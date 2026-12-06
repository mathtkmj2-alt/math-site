---
title: 부등식의 성질
level: middle
grade: 중2
category: 일차부등식
summary: 부등식의 양변에 같은 수를 더하거나 빼도, 같은 양수를 곱하거나 나누어도 부등호의 방향은 바뀌지 않습니다. 같은 음수를 곱하거나 나누면 부등호의 방향이 바뀝니다.
formula: '\begin{aligned}&a < b \Rightarrow a + c < b + c,\ a - c < b - c \\ &a < b,\ c > 0 \Rightarrow ac < bc,\ \dfrac{a}{c} < \dfrac{b}{c} \\ &a < b,\ c < 0 \Rightarrow ac > bc,\ \dfrac{a}{c} > \dfrac{b}{c}\end{aligned}'
figure: |
  size 300 90
  point P -6 0 -
  point Q 6 0 -
  seg P-Q
  point O 0 0 s dot "0"
  point A 2 0 s dot "2"
  point B 5 0 s dot "5"
  point A2 -2 0 s dot "−2"
  point B2 -5 0 s dot "−5"
  text 3.5 1 "2 < 5"
  text -3.5 1 "−2 > −5"
formulas:
  - name: 성질 ⑴ 같은 수를 더하거나 빼기
    tex: '\begin{aligned}a < b \Rightarrow\ &a + c < b + c \\ &a - c < b - c\end{aligned}'
    note: '부등호의 방향이 바뀌지 않음'
  - name: 성질 ⑵ 같은 양수를 곱하거나 나누기
    tex: '\begin{aligned}a < b,\ c > 0 \Rightarrow\ &ac < bc \\ &\dfrac{a}{c} < \dfrac{b}{c}\end{aligned}'
    note: '부등호의 방향이 바뀌지 않음'
  - name: 성질 ⑶ 같은 음수를 곱하거나 나누기
    tex: '\begin{aligned}a < b,\ c < 0 \Rightarrow\ &ac > bc \\ &\dfrac{a}{c} > \dfrac{b}{c}\end{aligned}'
    note: '부등호의 방향이 **바뀜**'
points:
  - '부등식의 성질은 부등호가 $>$, $\le$, $\ge$일 때에도 모두 성립'
  - '$0$으로 나누는 것은 생각하지 않음'
order: 341
prerequisites: [middle/inequality-meaning, middle/equality-properties]
---

## 개념

$a < b$일 때

1. 양변에 같은 수를 더하거나 빼도 부등호의 방향은 그대로: $a + c < b + c$, $a - c < b - c$
2. 양변에 같은 **양수**를 곱하거나 나누어도 그대로: $c > 0$이면 $ac < bc$, $\dfrac{a}{c} < \dfrac{b}{c}$
3. 양변에 같은 **음수**를 곱하거나 나누면 방향이 **바뀜**: $c < 0$이면 $ac > bc$, $\dfrac{a}{c} > \dfrac{b}{c}$

부등호가 $>$, $\le$, $\ge$인 부등식에서도 똑같이 성립합니다.

## 유도 과정

**1단계. 대소를 차의 부호로 보기.** $a < b$는 $b - a > 0$과 같은 뜻입니다.

**2단계. 같은 수를 더하거나 빼기.** $(b + c) - (a + c) = b - a > 0$이므로 $a + c < b + c$입니다. 빼기는 $-c$를 더하는 것과 같습니다.

**3단계. 양수를 곱하기.** $bc - ac = (b - a)c$이고, $b - a > 0$, $c > 0$이면 이 값은 양수이므로 $ac < bc$입니다.

**4단계. 음수를 곱하기.** $c < 0$이면 $(b - a)c$는 (양수)×(음수)이므로 음수입니다. 즉 $bc - ac < 0$이고 $ac > bc$가 되어 부등호의 방향이 바뀝니다.

```figure
size 300 90
caption 양변에 −1을 곱하면 0을 중심으로 좌우가 뒤집힌다
point P -6 0 -
point Q 6 0 -
seg P-Q
point O 0 0 s dot "0"
point A 2 0 s dot "2"
point B 5 0 s dot "5"
point A2 -2 0 s dot "−2"
point B2 -5 0 s dot "−5"
text 3.5 1 "2 < 5"
text -3.5 1 "−2 > −5"
```

**5단계. 나누기.** $c$로 나누는 것은 $\dfrac{1}{c}$을 곱하는 것이고 $\dfrac{1}{c}$의 부호는 $c$의 부호와 같으므로, 나눗셈도 곱셈과 같은 규칙을 따릅니다.

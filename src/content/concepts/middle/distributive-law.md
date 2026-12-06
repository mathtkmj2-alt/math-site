---
title: 분배법칙
level: middle
grade: 중1
category: 정수와 유리수
summary: 두 수의 합에 어떤 수를 곱한 것은 두 수 각각에 그 수를 곱하여 더한 것과 같습니다. a×(b+c)=a×b+a×c, (a+b)×c=a×c+b×c입니다.
formula: '\begin{aligned}&a\times(b+c) = a\times b + a\times c \\ &(a+b)\times c = a\times c + b\times c\end{aligned}'
formulas:
  - name: 분배법칙 (앞에서 곱하기)
    tex: 'a\times(b+c) = a\times b + a\times c'
  - name: 분배법칙 (뒤에서 곱하기)
    tex: '(a+b)\times c = a\times c + b\times c'
  - name: 공통인 수로 묶기
    tex: 'a\times b + a\times c = a\times(b+c)'
    note: '분배법칙을 거꾸로 쓴 것'
points:
  - '**분배법칙**: 두 수의 합에 어떤 수를 곱한 것은 두 수 각각에 그 수를 곱하여 더한 것과 같음'
  - '$a$, $b$, $c$는 유리수 (음수에서도 성립)'
  - '활용: $a\times(100+k) = a\times100 + a\times k$처럼 계산하기 쉬운 수로 나누어 곱함'
  - '활용: 곱해지는 수가 같은 두 곱의 합은 공통인 수로 묶어 $a\times(b+c)$로 계산'
order: 127
figure: |
  caption 넓이로 본 a×(b+c) = a×b + a×c
  size 300 170
  point P 0 0 -
  point Q 8 0 -
  point R 8 3 -
  point S 0 3 -
  point U 5 0 -
  point V 5 3 -
  fill P-U-V-S 1
  fill U-Q-R-V 2
  poly P-Q-R-S
  seg U-V
  text 2.5 -0.6 "b"
  text 6.5 -0.6 "c"
  text -0.6 1.5 "a"
  text 2.5 1.5 "a×b"
  text 6.5 1.5 "a×c"
  text 4 3.6 "b+c"
prerequisites: [middle/signed-number-operations]
---

## 개념

$$
\begin{aligned}
(-3)\times(4+5) &= (-3)\times4 + (-3)\times5 \\
&= -12 - 15 = -27
\end{aligned}
$$

수의 계산에서는 다음처럼 씁니다.

$$
\begin{aligned}
17\times103 &= 17\times(100+3) \\
&= 1700 + 51 = 1751
\end{aligned}
$$

$$
\begin{aligned}
2.5\times37 + 2.5\times63 &= 2.5\times(37+63) \\
&= 2.5\times100 = 250
\end{aligned}
$$

## 왜 그럴까?

맨 위 그림처럼 세로가 $a$, 가로가 $b+c$인 직사각형을 생각합니다.

**1단계.** 전체 넓이는 $a\times(b+c)$입니다.

**2단계.** 세로선으로 나누면 넓이가 $a\times b$(파랑)와 $a\times c$(주황)인 두 직사각형이 됩니다.

**3단계.** 두 넓이의 합이 전체 넓이와 같으므로 $a\times(b+c) = a\times b + a\times c$입니다. 곱셈의 교환법칙을 쓰면 $(b+c)\times a = b\times a + c\times a$도 성립합니다.

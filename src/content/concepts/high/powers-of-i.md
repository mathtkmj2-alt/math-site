---
title: i의 거듭제곱
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: i, i², i³, i⁴의 값은 i, −1, −i, 1이고 이 네 값이 차례로 반복됩니다. 그래서 iⁿ의 값은 n을 4로 나눈 나머지로 정해집니다.
formula: '\begin{aligned}&i^{4n+1} = i,\quad i^{4n+2} = -1 \\ &i^{4n+3} = -i,\quad i^{4n+4} = 1\end{aligned}'
formulas:
  - name: i의 거듭제곱
    tex: '\begin{aligned}&i^{4n+1} = i,\ \ i^{4n+2} = -1 \\ &i^{4n+3} = -i,\ \ i^{4n+4} = 1\end{aligned}'
    note: '$n$은 음이 아닌 정수'
  - name: −i의 거듭제곱
    tex: '\begin{aligned}&(-i)^{4n+1} = -i,\ \ (-i)^{4n+2} = -1 \\ &(-i)^{4n+3} = i,\ \ (-i)^{4n+4} = 1\end{aligned}'
    note: '$n$은 음이 아닌 정수'
  - name: 연속한 네 거듭제곱의 합
    tex: 'i + i^2 + i^3 + i^4 = 0'
  - name: 자주 쓰는 값
    tex: '\begin{aligned}&\frac{1}{i} = -i, \\ &(1+i)^2 = 2i, \\ &(1-i)^2 = -2i\end{aligned}'
figure: |
  size 220 220
  point O 0 0 -
  circle O 1.6
  point A 1.6 0 e dot "1"
  point B 0 1.6 n dot "i"
  point C -1.6 0 w dot "−1"
  point D 0 -1.6 s dot "−i"
  text 1.45 1.45 "×i"
  text -1.45 1.45 "×i"
  text -1.45 -1.45 "×i"
  text 1.45 -1.45 "×i"
  caption i를 곱할 때마다 1 → i → −1 → −i → 1로 돌아옴
points:
  - '$i^n$ ($n$은 자연수)의 값은 $n$을 $4$로 나눈 나머지에 따라 정해짐: 나머지가 $1, 2, 3, 0$이면 $i, -1, -i, 1$'
  - '$i^4 = 1$이므로 지수에서 $4$의 배수만큼은 없앨 수 있음'
  - '복소수 $z$의 거듭제곱 $z^n$은 먼저 $z^2$이나 $z^3$을 간단히 한 뒤 $i$의 거듭제곱을 이용'
order: 1108
prerequisites: [high/complex-arithmetic]
---

## 왜 그럴까?

$i^2 = -1$에서 차례로 계산하면

$$
\begin{aligned}
i^3 &= i^2 \times i = -i \\
i^4 &= (i^2)^2 = 1 \\
i^5 &= i^4 \times i = i
\end{aligned}
$$

이므로 $i, -1, -i, 1$이 반복됩니다. $i^{4n} = (i^4)^n = 1$이므로 $i^{4n+k} = i^k$입니다.

$(-i)^{m} = (-1)^m i^m$이므로 $-i$의 거듭제곱은 $i$의 거듭제곱에서 홀수 번째의 부호만 바뀝니다.

$\dfrac{1}{i} = \dfrac{i}{i^2} = -i$이고, $(1 \pm i)^2 = 1 \pm 2i + i^2 = \pm 2i$입니다(복부호 동순).

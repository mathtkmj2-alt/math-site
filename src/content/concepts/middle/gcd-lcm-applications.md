---
title: 최대공약수와 최소공배수의 활용
level: middle
grade: 중1
category: 소인수분해
summary: 여러 양을 똑같이 나누거나 가장 큰 도형으로 채우는 문제는 최대공약수를, 동시에 다시 만나거나 가장 작은 도형을 만드는 문제는 최소공배수를 이용합니다.
formula: '\begin{aligned}&\text{가장 큰, 가능한 한 많은} \Rightarrow \text{최대공약수} \\ &\text{가장 작은, 처음으로 다시} \Rightarrow \text{최소공배수}\end{aligned}'
formulas:
  - name: 똑같이 나누어 주기
    tex: '\begin{aligned}&(\text{가능한 최대 인원}) \\ &= (A,\ B \text{의 최대공약수})\end{aligned}'
    note: '$A$개, $B$개를 남김없이 똑같이 나누어 줄 때'
  - name: 가장 큰 정사각형으로 채우기
    tex: '\begin{aligned}&(\text{정사각형 한 변의 최대 길이}) \\ &= (a,\ b \text{의 최대공약수})\end{aligned}'
    note: '가로 $a$, 세로 $b$인 직사각형을 빈틈없이 채울 때'
  - name: 동시에 다시 출발하기
    tex: '\begin{aligned}&(\text{처음으로 다시 동시에 출발까지}) \\ &= (a,\ b \text{의 최소공배수})\end{aligned}'
    note: '$a$분, $b$분 간격으로 출발할 때'
  - name: 가장 작은 정사각형 만들기
    tex: '\begin{aligned}&(\text{정사각형 한 변의 최소 길이}) \\ &= (a,\ b \text{의 최소공배수})\end{aligned}'
    note: '가로 $a$, 세로 $b$인 직사각형을 빈틈없이 붙일 때'
points:
  - '**최대공약수의 활용** 문제 유형: 똑같이 나누어 주는 문제, 가장 큰 도형 문제, (수)÷(어떤 자연수) 문제'
  - '최대공약수 문장 표현: **가장 큰, 가능한 한 많은, 가능한 한 큰**. 구하는 답이 주어진 수보다 **작아야** 함'
  - '**최소공배수의 활용** 문제 유형: 가장 작은 도형 문제, 동시에 출발하는 문제, (어떤 자연수)÷(수) 문제'
  - '최소공배수 문장 표현: **가장 작은, 동시에, 처음으로 다시, 가능한 한 작게**. 구하는 답이 주어진 수보다 **커야** 함'
order: 107
figure: |
  size 260 170
  point A 0 0 -
  point B 12 0 -
  point C 12 8 -
  point D 0 8 -
  point P 4 0 -
  point Q 4 8 -
  point R 8 0 -
  point S 8 8 -
  point M 0 4 -
  point N 12 4 -
  point E 4 4 -
  fill A-P-E-M 1
  poly A-B-C-D
  seg P-Q R-S M-N
  label A-B "12"
  label D-A "8"
  caption 가로 12, 세로 8 → 한 변이 최대공약수 4인 정사각형 6개
prerequisites: [middle/greatest-common-divisor, middle/least-common-multiple]
---

## 개념

- 여러 수를 모두 **나누어떨어지게 하는** 가장 큰 수를 구할 때는 최대공약수를 씁니다. 답은 주어진 수보다 작거나 같습니다.
- 여러 수로 모두 **나누어떨어지는** 가장 작은 수를 구할 때는 최소공배수를 씁니다. 답은 주어진 수보다 크거나 같습니다.

## 왜 그럴까?

**똑같이 나누어 주기 (최대공약수).** 18개와 24개를 학생들에게 남김없이 똑같이 나누어 주려면 학생 수가 18의 약수이면서 24의 약수, 즉 공약수여야 합니다. 가능한 한 많은 학생에게 주려면 그중 가장 큰 최대공약수 6명이고, 한 학생은 $18 \div 6 = 3$개, $24 \div 6 = 4$개를 받습니다.

**가장 큰 정사각형 (최대공약수).** 가로 12, 세로 8인 직사각형을 같은 정사각형으로 빈틈없이 채우려면 한 변의 길이가 12와 8을 모두 나누어떨어지게 해야 하므로 공약수입니다. 가장 큰 것은 최대공약수 4이고, 정사각형은 $(12 \div 4) \times (8 \div 4) = 6$개입니다(맨 위 그림).

**동시에 다시 출발 (최소공배수).** 4분, 6분 간격으로 출발하는 두 버스가 함께 출발한 뒤 다시 같이 출발하는 때는 4의 배수이면서 6의 배수인 공배수 분 뒤입니다. 처음으로 다시 만나는 것은 최소공배수인 12분 뒤입니다.

**가장 작은 정사각형 (최소공배수).** 가로 6, 세로 4인 직사각형을 같은 방향으로 붙여 정사각형을 만들면 한 변의 길이는 6의 배수이면서 4의 배수입니다. 가장 작은 것은 최소공배수 12이고, 직사각형은 $(12 \div 6) \times (12 \div 4) = 6$장 필요합니다.

```figure
size 220 200
caption 가로 6, 세로 4 → 한 변이 최소공배수 12인 정사각형
point A 0 0 -
point B 12 0 -
point C 12 12 -
point D 0 12 -
point P 6 0 -
point Q 6 12 -
point M 0 4 -
point N 12 4 -
point K 0 8 -
point L 12 8 -
point E 6 4 -
fill A-P-E-M 2
poly A-B-C-D
seg P-Q M-N K-L
label A-P "6"
label M-A "4"
label B-C "12"
```

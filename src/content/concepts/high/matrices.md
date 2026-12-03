---
title: 행렬과 그 연산
level: high
grade: 공통수학1
category: 행렬
summary: 수나 문자를 직사각형 모양으로 배열한 것을 행렬이라 합니다. 같은 꼴의 행렬끼리는 같은 위치의 성분끼리 더하고 빼며, 행렬의 곱은 앞 행렬의 행과 뒤 행렬의 열의 성분을 차례로 곱해 더합니다.
formula: '\begin{aligned}&\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} p & q \\ r & s \end{pmatrix} \\ &= \begin{pmatrix} ap+br & aq+bs \\ cp+dr & cq+ds \end{pmatrix}\end{aligned}'
formulas:
  - name: 행렬의 곱셈
    tex: '\begin{aligned}&\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} p & q \\ r & s \end{pmatrix} \\ &= \begin{pmatrix} ap+br & aq+bs \\ cp+dr & cq+ds \end{pmatrix}\end{aligned}'
points:
  - '**행렬**: 수나 문자를 직사각형 모양으로 배열해 괄호로 묶은 것. 각 수는 **성분**, $(i, j)$ 성분은 $a_{ij}$'
  - '행이 $m$개, 열이 $n$개이면 $m \times n$ 행렬. 꼴과 대응하는 성분이 같으면 $A = B$'
  - '덧셈·뺄셈은 꼴이 같을 때 같은 위치의 성분끼리, $kA$는 모든 성분에 $k$를 곱함'
  - '$AB$는 $A$의 열의 개수 = $B$의 행의 개수일 때만 정의. $(m \times k)(k \times n) \to m \times n$'
  - '$AB$의 $(i, j)$ 성분은 $A$의 제$i$행과 $B$의 제$j$열의 성분을 차례로 곱해 더한 값'
order: 1036
---

## 개념

수나 문자를 직사각형 모양으로 배열하고 괄호로 묶은 것을 **행렬**이라 하고, 배열된 각각의 수나 문자를 행렬의 **성분**이라고 합니다.

- 가로줄을 **행**, 세로줄을 **열**이라고 합니다. 위에서부터 제$1$행, 제$2$행, …, 왼쪽에서부터 제$1$열, 제$2$열, …입니다.
- 행이 $m$개, 열이 $n$개인 행렬을 **$m \times n$ 행렬**이라고 합니다.
- 제$i$행과 제$j$열이 만나는 위치의 성분을 $(i, j)$ 성분이라 하고, 보통 $a_{ij}$로 씁니다.

$$
A = \begin{pmatrix} 1 & 2 & 0 \\ 3 & -1 & 5 \end{pmatrix}
$$

는 $2 \times 3$ 행렬이고, $(2, 1)$ 성분은 $3$, $(1, 3)$ 성분은 $0$입니다.

**서로 같은 행렬**: 두 행렬의 꼴(행과 열의 개수)이 같고 대응하는 성분이 각각 같을 때 $A = B$라고 씁니다.

## 연산

**덧셈과 뺄셈**: 꼴이 **같은** 두 행렬에서 같은 위치의 성분끼리 더하거나 뺍니다.

$$
\begin{pmatrix} a & b \\ c & d \end{pmatrix} + \begin{pmatrix} p & q \\ r & s \end{pmatrix}
= \begin{pmatrix} a+p & b+q \\ c+r & d+s \end{pmatrix}
$$

**실수배**: 실수 $k$에 대하여 $kA$는 $A$의 모든 성분에 $k$를 곱한 행렬입니다.

**곱셈**: $A$의 **열**의 개수와 $B$의 **행**의 개수가 같을 때만 $AB$를 정의합니다. $AB$의 $(i, j)$ 성분은 $A$의 제$i$행과 $B$의 제$j$열의 성분을 차례로 곱해 더한 값입니다. $2 \times 2$ 행렬끼리의 곱은

$$
\begin{aligned}
&\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} p & q \\ r & s \end{pmatrix} \\
&= \begin{pmatrix} ap+br & aq+bs \\ cp+dr & cq+ds \end{pmatrix}
\end{aligned}
$$

$(m \times k \text{ 행렬}) \times (k \times n \text{ 행렬})$의 결과는 $m \times n$ 행렬입니다.

## 왜 곱셈을 이렇게 정할까?

곱셈의 규칙은 실생활에서 "개수 × 가격"을 한꺼번에 계산하는 상황에서 자연스럽게 나옵니다.

**1단계.** 사과가 한 개에 $1000$원, 배가 한 개에 $2000$원입니다. 철수는 사과 $2$개, 배 $1$개를, 영희는 사과 $1$개, 배 $3$개를 삽니다.

**2단계.** 구매 개수를 행렬로, 가격을 열 하나짜리 행렬로 씁니다. 행은 사람, 열은 과일 종류입니다.

$$
\begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}\begin{pmatrix} 1000 \\ 2000 \end{pmatrix}
$$

**3단계.** 철수가 낼 돈은 철수의 행 $(2, 1)$과 가격의 열을 차례로 곱해 더한 $2 \times 1000 + 1 \times 2000 = 4000$원이고, 영희는 $1 \times 1000 + 3 \times 2000 = 7000$원입니다. 이것이 바로 행렬의 곱입니다.

$$
\begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}\begin{pmatrix} 1000 \\ 2000 \end{pmatrix} = \begin{pmatrix} 4000 \\ 7000 \end{pmatrix}
$$

## 예시

$A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$, $B = \begin{pmatrix} 2 & 0 \\ 1 & -1 \end{pmatrix}$일 때

**예 1.** 덧셈과 실수배

$$
A + B = \begin{pmatrix} 3 & 2 \\ 4 & 3 \end{pmatrix}, \quad 2A - B = \begin{pmatrix} 0 & 4 \\ 5 & 9 \end{pmatrix}
$$

$2A - B$의 $(2, 2)$ 성분은 $2 \times 4 - (-1) = 9$입니다.

**예 2.** 곱셈

$$
\begin{aligned}
AB &= \begin{pmatrix} 1 \cdot 2 + 2 \cdot 1 & 1 \cdot 0 + 2 \cdot (-1) \\ 3 \cdot 2 + 4 \cdot 1 & 3 \cdot 0 + 4 \cdot (-1) \end{pmatrix} \\
&= \begin{pmatrix} 4 & -2 \\ 10 & -4 \end{pmatrix}
\end{aligned}
$$

순서를 바꾸어 곱하면

$$
BA = \begin{pmatrix} 2 & 4 \\ -2 & -2 \end{pmatrix}
$$

이므로 이 경우 $AB \neq BA$입니다.

## 자주 하는 실수

- 꼴이 다른 행렬끼리는 더하거나 뺄 수 없습니다.
- 곱셈은 같은 위치의 성분끼리 곱하는 것이 아닙니다. **앞 행렬의 행**과 **뒤 행렬의 열**을 짝지어 곱해 더합니다.
- 행렬의 곱은 순서를 바꾸면 결과가 달라질 수 있습니다. $AB$와 $BA$를 구분합니다.

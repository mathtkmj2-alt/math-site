---
title: 평행선과 삼각형의 넓이
level: middle
grade: 중2
category: 사각형의 성질
summary: 평행한 두 직선 사이에서 밑변이 같은 삼각형은 높이가 같아 넓이가 같고, 높이가 같은 두 삼각형의 넓이의 비는 밑변의 길이의 비와 같습니다. 이를 이용해 사다리꼴과 평행사변형 안의 넓이 관계를 구하고 사각형을 넓이가 같은 삼각형으로 바꿉니다.
formula: '\begin{aligned}&l \parallel m \Rightarrow \triangle ABC = \triangle DBC \\ &\overline{BP} : \overline{PC} = m : n \\ &\Rightarrow \triangle ABP : \triangle APC = m : n\end{aligned}'
formulas:
  - name: 평행선과 삼각형의 넓이
    tex: '\triangle ABC = \triangle DBC = \tfrac{1}{2}ah'
    note: '$l \parallel m$이고 $A$, $D$는 $l$ 위, $B$, $C$는 $m$ 위의 점 ($a = \overline{BC}$, $h$는 두 평행선 사이의 거리)'
  - name: 사다리꼴 안의 넓이
    tex: '\begin{aligned}&\triangle ABC = \triangle DBC,\ \triangle ABD = \triangle ACD \\ &\triangle ABO = \triangle DOC\end{aligned}'
    note: '$\overline{AD} \parallel \overline{BC}$인 사다리꼴, $O$는 두 대각선의 교점'
  - name: 높이가 같은 두 삼각형의 넓이의 비
    tex: '\triangle ABP : \triangle APC = \overline{BP} : \overline{PC}'
    note: '$P$는 $\overline{BC}$ 위의 점. $\overline{BP} : \overline{PC} = m : n$이면 $\triangle ABP = \frac{m}{m+n}\triangle ABC$'
  - name: 평행사변형과 대각선
    tex: '\begin{aligned}&\triangle ABC = \triangle ABD = \tfrac{1}{2}\square ABCD \\ &\triangle OAB = \triangle OBC = \tfrac{1}{4}\square ABCD\end{aligned}'
    note: '대각선 하나는 넓이를 이등분, 두 대각선은 넓이를 사등분 ($\triangle OCD$, $\triangle ODA$도 같음)'
  - name: 평행사변형 내부의 한 점 P
    tex: '\begin{aligned}\triangle PAB + \triangle PCD &= \triangle PDA + \triangle PBC \\ &= \tfrac{1}{2}\square ABCD\end{aligned}'
points:
  - '평행한 두 직선 사이의 거리는 어디서나 일정하므로, 두 직선 사이에 끼인 삼각형의 높이는 모두 같음'
  - '**사각형을 삼각형으로**: $\square ABCD$에서 $\overline{AC} \parallel \overline{DE}$가 되도록 $\overline{BC}$의 연장선 위에 $E$를 잡으면 $\square ABCD = \triangle ABE$'
  - '$\triangle ABC$에서 $\overline{BD} = \overline{CD}$이면 (중선) $\triangle ABD = \triangle ACD$'
  - '평행사변형 $ABCD$의 변 $\overline{AD}$ 위의 어느 점 $E$를 잡아도 $\triangle EBC = \frac{1}{2}\square ABCD$'
order: 233
figure: |
  point L1 -1 4 -
  point L2 8 4 -
  point M1 -1 0 -
  point M2 8 0 -
  point A 1.5 4 n
  point D 5 4 n
  point B 0 0 sw
  point C 6 0 se
  point H 1.5 0 s
  point K 5 0 s
  fill A-B-C 1
  fill D-B-C 2
  seg L1-L2 M1-M2
  poly A-B-C
  poly D-B-C
  dash A-H D-K
  right A H C
  right D K C
  text 8.5 4 "l"
  text 8.5 0 "m"
  para L1-L2 M1-M2
prerequisites: [middle/parallelogram-properties, middle/parallel-lines, elementary/triangle-area]
---

## 평행선과 삼각형의 넓이

두 직선 $l$, $m$이 평행하면 $l$ 위의 어느 점에서 $m$에 수선을 내려도 그 길이가 같습니다. 평행한 두 직선 사이의 거리가 일정하기 때문입니다.

그래서 $l$ 위의 두 점 $A$, $D$와 $m$ 위의 두 점 $B$, $C$로 만든 $\triangle ABC$와 $\triangle DBC$는 **밑변 $\overline{BC}$가 같고 높이 $h$가 같으므로** 넓이가 같습니다. $\overline{BC} = a$라 하면

$$
\triangle ABC = \triangle DBC = \frac{1}{2}ah
$$

점 $A$를 직선 $l$을 따라 어디로 옮겨도 $\triangle ABC$의 넓이는 변하지 않습니다. 모양은 달라져도 넓이는 그대로입니다.

## 사다리꼴 안의 넓이

```figure
caption AD ∥ BC이면 △ABO = △DOC
point A 2 3 nw
point D 5 3 ne
point B 0 0 sw
point C 8 0 se
point O 3.6364 2.1818 s
fill A-B-O 1
fill D-O-C 2
poly A-B-C-D
seg A-C B-D
para A-D B-C
```

$\overline{AD} \parallel \overline{BC}$인 사다리꼴 $ABCD$의 두 대각선의 교점을 $O$라고 합니다.

**1단계.** $\triangle ABC$와 $\triangle DBC$는 밑변 $\overline{BC}$가 공통이고, 꼭짓점 $A$, $D$가 $\overline{BC}$에 평행한 직선 위에 있으므로 넓이가 같습니다. $\triangle ABC = \triangle DBC$ (같은 이유로 밑변 $\overline{AD}$에 대해 $\triangle ABD = \triangle ACD$)

**2단계.** 두 삼각형에서 공통 부분 $\triangle OBC$를 빼면

$$
\begin{aligned}
\triangle ABO &= \triangle ABC - \triangle OBC \\
&= \triangle DBC - \triangle OBC = \triangle DOC
\end{aligned}
$$

즉 파랑과 주황 삼각형은 모양이 달라도 넓이가 같습니다.

## 사각형을 넓이가 같은 삼각형으로 바꾸기

```figure
caption AC ∥ DE이면 △ACD = △ACE
point A 1 4 nw
point B 0 0 sw
point C 6 0 s
point D 5 5 n
point E 11.25 0 se
fill A-C-D 1
fill A-C-E 2
poly A-B-C-D
seg A-C D-E C-E A-E
para A-C D-E
```

**1단계.** $\square ABCD$에서 대각선 $\overline{AC}$를 긋고, 점 $D$를 지나 $\overline{AC}$에 평행한 직선이 $\overline{BC}$의 연장선과 만나는 점을 $E$라고 합니다.

**2단계.** $\triangle ACD$와 $\triangle ACE$는 밑변 $\overline{AC}$가 공통이고, $D$, $E$가 $\overline{AC}$에 평행한 직선 위에 있으므로 넓이가 같습니다.

**3단계.** 따라서

$$
\begin{aligned}
\square ABCD &= \triangle ABC + \triangle ACD \\
&= \triangle ABC + \triangle ACE = \triangle ABE
\end{aligned}
$$

사각형이 넓이가 같은 삼각형으로 바뀌었습니다.

## 높이가 같은 두 삼각형의 넓이의 비

```figure
caption BP : PC = m : n이면 △ABP : △APC = m : n
point A 3 5 n
point B 0 0 sw
point P 6 0 s
point C 10 0 se
point H 3 0 -
fill A-B-P 1
fill A-P-C 2
poly A-B-C
seg A-P
dash A-H
right A H P
text 4.5 -0.7 "m"
text 8 -0.7 "n"
text 3.4 2.3 "h"
```

$\triangle ABC$의 변 $\overline{BC}$ 위의 점 $P$에 대해 $\triangle ABP$와 $\triangle APC$는 꼭짓점 $A$에서 내린 높이 $h$가 같습니다. 따라서

$$
\begin{aligned}
\triangle ABP : \triangle APC &= \tfrac{1}{2}\overline{BP} \cdot h : \tfrac{1}{2}\overline{PC} \cdot h \\
&= \overline{BP} : \overline{PC}
\end{aligned}
$$

즉 **높이가 같은 두 삼각형의 넓이의 비는 밑변의 길이의 비와 같습니다.** $\overline{BP} : \overline{PC} = m : n$이면 전체를 $m + n$으로 나눈 것이므로

$$
\begin{aligned}
\triangle ABP &= \frac{m}{m+n}\triangle ABC \\
\triangle APC &= \frac{n}{m+n}\triangle ABC
\end{aligned}
$$

특히 $P$가 $\overline{BC}$의 중점이면($m = n$) $\overline{AP}$(중선)가 삼각형의 넓이를 이등분합니다.

## 평행사변형 안의 넓이

### 대각선이 나누는 넓이

```figure
caption OA = OC이므로 △OAB = △OBC
point A 2 4 nw
point B 0 0 sw
point C 7 0 se
point D 9 4 ne
point O 4.5 2 n
fill O-A-B 1
fill O-B-C 2
poly A-B-C-D
seg A-C B-D
ticks 1 O-A O-C
para A-D B-C
para A-B D-C 3
```

**1단계.** 대각선 $\overline{AC}$는 평행사변형을 합동인 두 삼각형 $\triangle ABC \equiv \triangle CDA$로 나누므로 각각 $\frac{1}{2}\square ABCD$입니다. 대각선 $\overline{BD}$도 마찬가지입니다.

$$
\begin{aligned}
&\triangle ABC = \triangle BCD = \triangle CDA \\
&= \triangle DAB = \tfrac{1}{2}\square ABCD
\end{aligned}
$$

**2단계.** 두 대각선의 교점을 $O$라 하면 $\overline{OA} = \overline{OC}$입니다. $\triangle OAB$(파랑)와 $\triangle OBC$(주황)는 밑변 $\overline{OA}$, $\overline{OC}$의 길이가 같고 꼭짓점 $B$에서의 높이가 같으므로 넓이가 같습니다. 같은 방법으로 네 삼각형의 넓이가 모두 같으므로

$$
\begin{aligned}
&\triangle OAB = \triangle OBC = \triangle OCD \\
&= \triangle ODA = \tfrac{1}{4}\square ABCD
\end{aligned}
$$

### 내부의 한 점과 네 꼭짓점을 이은 삼각형

```figure
caption h₁ + h₂는 평행사변형의 높이
point A 2 4 nw
point B 0 0 sw
point C 7 0 se
point D 9 4 ne
point P 4.2 1.6 e
point Q 4.2 4 n
point R 4.2 0 s
fill P-A-D 1
fill P-B-C 1
fill P-A-B 2
fill P-C-D 2
poly A-B-C-D
seg P-A P-B P-C P-D
dash Q-R
text 3.8 2.8 "h₁"
text 3.8 0.8 "h₂"
para A-D B-C
para A-B D-C 3
```

평행사변형 $ABCD$의 내부에 한 점 $P$를 잡습니다.

**1단계.** $\triangle PDA$와 $\triangle PBC$(파랑)의 밑변은 $\overline{AD} = \overline{BC}$이고, 높이를 각각 $h_1$, $h_2$라 하면 $h_1 + h_2$는 평행한 두 변 사이의 거리, 즉 평행사변형의 높이 $h$입니다.

**2단계.**

$$
\begin{aligned}
\triangle PDA + \triangle PBC &= \tfrac{1}{2}\overline{AD}\,h_1 + \tfrac{1}{2}\overline{AD}\,h_2 \\
&= \tfrac{1}{2}\overline{AD}\,h = \tfrac{1}{2}\square ABCD
\end{aligned}
$$

**3단계.** 네 삼각형의 넓이의 합은 $\square ABCD$이므로 나머지 두 삼각형(주황)도 $\triangle PAB + \triangle PCD = \frac{1}{2}\square ABCD$입니다.

> 참고: 같은 이유로 점 $E$가 변 $\overline{AD}$ 위에 있을 때 $\triangle EBC$는 밑변 $\overline{BC}$, 높이 $h$이므로 언제나 $\frac{1}{2}\square ABCD$입니다.

---
title: 삼각형의 내심과 각의 크기
level: middle
grade: 중2
category: 삼각형의 성질
summary: 점 I가 삼각형 ABC의 내심일 때 ∠IAB + ∠IBC + ∠ICA = 90°이고, ∠BIC = 90° + ½∠A입니다. 내심이 세 내각을 이등분한다는 것에서 나옵니다.
formula: '\begin{aligned}&\angle x + \angle y + \angle z = 90^\circ \\ &\angle BIC = 90^\circ + \frac{1}{2}\angle A\end{aligned}'
formulas:
  - name: 내심과 세 각의 합
    tex: '\angle x + \angle y + \angle z = 90^\circ'
    note: '$\angle x = \angle IAB = \angle IAC$, $\angle y = \angle IBA = \angle IBC$, $\angle z = \angle ICB = \angle ICA$'
  - name: 내심과 각의 크기
    tex: '\angle BIC = 90^\circ + \frac{1}{2}\angle A'
    note: '같은 방법으로 $\angle AIC = 90^\circ + \frac{1}{2}\angle B$, $\angle AIB = 90^\circ + \frac{1}{2}\angle C$'
points:
  - '두 공식 모두 점 $I$가 $\triangle ABC$의 내심일 때 (내심은 항상 삼각형의 내부)'
  - '$\overline{AI}$, $\overline{BI}$, $\overline{CI}$는 각각 $\angle A$, $\angle B$, $\angle C$의 **이등분선**이므로 $\angle A = 2\angle x$, $\angle B = 2\angle y$, $\angle C = 2\angle z$'
  - '외심의 $\angle BOC = 2\angle A$와 헷갈리지 않기'
order: 423
figure: |
  point A 5 12 n
  point B 0 0 sw
  point C 14 0 se
  point I 6 4 s dot
  poly A-B-C
  seg I-A I-B I-C
  angle B A I 1 "x"
  angle I A C 1 "x"
  angle C B I 2 "y"
  angle I B A 2 "y"
  angle A C I 3 "z"
  angle I C B 3 "z"
prerequisites: [middle/incenter]
---

## 개념

내심 $I$는 세 내각의 이등분선의 교점이므로, 내심과 세 꼭짓점을 이은 선분은 각 내각을 똑같이 둘로 나눕니다. 그래서 맨 위 그림처럼 $\angle A = 2\angle x$, $\angle B = 2\angle y$, $\angle C = 2\angle z$로 놓을 수 있고, 여기서 두 공식이 나옵니다.

## 왜 그럴까? ($\angle x + \angle y + \angle z = 90^\circ$)

삼각형의 세 내각의 합은 $180^\circ$이므로

$$
\begin{aligned}
2\angle x + 2\angle y + 2\angle z &= 180^\circ \\
\angle x + \angle y + \angle z &= 90^\circ
\end{aligned}
$$

## 왜 그럴까? ($\angle BIC = 90^\circ + \frac{1}{2}\angle A$)

**1단계.** 선분 $AI$의 연장선이 $\overline{BC}$와 만나는 점을 $D$라고 합니다.

```figure
caption AI의 연장선과 BC의 교점 D
point A 5 12 n
point B 0 0 sw
point C 14 0 se
point I 6 4 w
point D 6.5 0 s
poly A-B-C
seg A-D I-B I-C
angle B A I 1 "x"
angle I A C 1 "x"
angle I B A 2 "y"
angle C B I 2 "y"
angle A C I 3 "z"
angle I C B 3 "z"
```

**2단계.** 삼각형의 한 외각의 크기는 이웃하지 않는 두 내각의 크기의 합과 같습니다. $\triangle ABI$에서 $\angle BID$는 외각이고, $\triangle ACI$에서 $\angle CID$는 외각이므로

$$
\begin{aligned}
\angle BID &= \angle x + \angle y \\
\angle CID &= \angle x + \angle z
\end{aligned}
$$

**3단계.** 두 식을 더하고 $\angle x + \angle y + \angle z = 90^\circ$, $\angle x = \frac{1}{2}\angle A$를 쓰면

$$
\begin{aligned}
\angle BIC &= (\angle x + \angle y + \angle z) + \angle x \\
&= 90^\circ + \frac{1}{2}\angle A
\end{aligned}
$$

> 참고: $\triangle IBC$의 내각의 합으로도 구할 수 있습니다. $\angle BIC = 180^\circ - (\angle y + \angle z)$이고 $\angle y + \angle z = 90^\circ - \angle x$이므로 같은 결과가 나옵니다.

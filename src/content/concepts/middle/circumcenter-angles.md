---
title: 삼각형의 외심과 각의 크기
level: middle
grade: 중2
category: 삼각형의 성질
summary: 점 O가 삼각형 ABC의 외심일 때 ∠OAB + ∠OBC + ∠OCA = 90°이고, ∠BOC = 2∠A입니다. 외심과 꼭짓점을 이어 생기는 이등변삼각형으로 구합니다.
formula: '\begin{aligned}&\angle x + \angle y + \angle z = 90^\circ \\ &\angle BOC = 2\angle A\end{aligned}'
formulas:
  - name: 외심과 세 각의 합
    tex: '\angle x + \angle y + \angle z = 90^\circ'
    note: '$\angle x = \angle OAB = \angle OBA$, $\angle y = \angle OBC = \angle OCB$, $\angle z = \angle OCA = \angle OAC$'
  - name: 외심과 중심각
    tex: '\angle BOC = 2\angle A'
    note: '같은 방법으로 $\angle AOC = 2\angle B$, $\angle AOB = 2\angle C$'
points:
  - '두 공식 모두 점 $O$가 $\triangle ABC$의 외심이고, 그림처럼 삼각형의 **내부**에 있을 때'
  - '$\overline{OA} = \overline{OB} = \overline{OC}$이므로 $\triangle OAB$, $\triangle OBC$, $\triangle OCA$는 **이등변삼각형** → 밑각끼리 같음'
  - '$\angle A = \angle x + \angle z$, $\angle B = \angle x + \angle y$, $\angle C = \angle y + \angle z$'
order: 221
figure: |
  point A 5 12 n
  point B 0 0 sw
  point C 14 0 se
  point O 7 4.125 s dot
  poly A-B-C
  seg O-A O-B O-C
  ticks 1 O-A O-B O-C
  angle B A O 1 "x"
  angle O B A 1 "x"
  angle C B O 2 "y"
  angle O C B 2 "y"
  angle A C O 3 "z"
  angle O A C 3 "z"
prerequisites: [middle/circumcenter, middle/isosceles-triangle]
---

## 개념

외심 $O$에서 세 꼭짓점까지의 거리가 같으므로($\overline{OA} = \overline{OB} = \overline{OC}$) 외심과 세 꼭짓점을 이으면 이등변삼각형 세 개 $\triangle OAB$, $\triangle OBC$, $\triangle OCA$가 생깁니다. 이 삼각형들의 밑각이 같다는 것에서 두 공식이 나옵니다.

## 왜 그럴까? ($\angle x + \angle y + \angle z = 90^\circ$)

**1단계.** 세 이등변삼각형의 두 밑각은 같으므로 맨 위 그림처럼 $\angle OAB = \angle OBA = \angle x$, $\angle OBC = \angle OCB = \angle y$, $\angle OCA = \angle OAC = \angle z$로 놓을 수 있습니다.

**2단계.** $\triangle ABC$의 세 내각은 이 각들의 합입니다.

$$
\begin{aligned}
&\angle A + \angle B + \angle C \\
&= (\angle x + \angle z) + (\angle x + \angle y) + (\angle y + \angle z) \\
&= 2(\angle x + \angle y + \angle z)
\end{aligned}
$$

**3단계.** 삼각형의 세 내각의 합은 $180^\circ$이므로 $2(\angle x + \angle y + \angle z) = 180^\circ$, 즉 $\angle x + \angle y + \angle z = 90^\circ$입니다.

## 왜 그럴까? ($\angle BOC = 2\angle A$)

**1단계.** 선분 $AO$의 연장선이 $\overline{BC}$와 만나는 점을 $D$라고 합니다. $\triangle OAB$, $\triangle OCA$는 이등변삼각형이므로 $\angle OBA = \angle OAB$, $\angle OCA = \angle OAC$입니다.

```figure
caption AO의 연장선과 BC의 교점 D
point A 5 12 n
point B 0 0 sw
point C 14 0 se
point O 7 4.125 w
point D 8.048 0 s
poly A-B-C
seg A-D O-B O-C
angle B A O 1 "●"
angle O B A 1 "●"
angle O A C 2 "○"
angle A C O 2 "○"
angle B O D 1 "2●"
angle D O C 2 "2○"
```

**2단계.** 삼각형의 한 외각의 크기는 이웃하지 않는 두 내각의 크기의 합과 같습니다. $\triangle OAB$에서 $\angle BOD$는 외각이므로

$$
\angle BOD = \angle OAB + \angle OBA = 2\angle OAB
$$

같은 방법으로 $\triangle OCA$에서 $\angle COD = 2\angle OAC$입니다.

**3단계.** 두 식을 더하면

$$
\begin{aligned}
\angle BOC &= 2(\angle OAB + \angle OAC) \\
&= 2\angle A
\end{aligned}
$$

> 참고: $\angle A$를 구한 뒤 $\triangle OBC$가 이등변삼각형임을 쓰면 $\angle OBC = \angle OCB = 90^\circ - \angle A$입니다.

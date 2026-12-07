---
title: 두 수 또는 두 식의 대소 관계
level: high
grade: 공통수학2
category: 집합과 명제
summary: 두 수 또는 두 식 A, B의 대소는 A−B의 부호, A²−B²의 부호, A/B와 1의 대소 중 하나로 비교합니다. 뒤의 두 방법은 A>0, B>0일 때 씁니다.
formula: '\begin{aligned}&A - B > 0 \iff A > B \\ &A^2 - B^2 > 0 \iff A > B\ (A > 0,\ B > 0) \\ &\frac{A}{B} > 1 \iff A > B\ (A > 0,\ B > 0)\end{aligned}'
formulas:
  - name: 차의 부호로 비교
    tex: '\begin{aligned}&A - B > 0 \iff A > B \\ &A - B = 0 \iff A = B \\ &A - B < 0 \iff A < B\end{aligned}'
  - name: 제곱의 차의 부호로 비교
    tex: '\begin{aligned}&A^2 - B^2 > 0 \iff A > B \\ &A^2 - B^2 = 0 \iff A = B \\ &A^2 - B^2 < 0 \iff A < B\end{aligned}'
    note: '$A > 0$, $B > 0$일 때'
  - name: 비와 1의 대소로 비교
    tex: '\begin{aligned}&\frac{A}{B} > 1 \iff A > B \\ &\frac{A}{B} = 1 \iff A = B \\ &\frac{A}{B} < 1 \iff A < B\end{aligned}'
    note: '$A > 0$, $B > 0$일 때'
points:
  - '보통은 $A - B$의 부호를 조사'
  - '근호나 절댓값 기호가 있는 식은 $A^2 - B^2$의 부호를 조사'
  - '거듭제곱으로 표현되거나 비가 간단히 정리되는 식은 $\dfrac{A}{B}$와 1을 비교'
order: 2234
prerequisites: [high/proof-methods, middle/inequality-properties]
---

## 왜 그럴까?

**제곱의 차.** $A > 0$, $B > 0$일 때

$$
A^2 - B^2 = (A + B)(A - B)
$$

이고 $A + B > 0$이므로 $A^2 - B^2$과 $A - B$의 부호가 같습니다. 따라서 $A^2 - B^2 > 0$이면 $A - B > 0$, 즉 $A > B$입니다. 등호와 반대 부등호도 같은 방법으로 성립합니다.

**비와 1.** $B > 0$이므로 $\dfrac{A}{B} > 1$의 양변에 $B$를 곱해도 부등호 방향이 그대로여서 $A > B$입니다. 나머지 경우도 같습니다.

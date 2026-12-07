---
title: 산술평균과 기하평균의 관계
level: high
grade: 공통수학2
category: 집합과 명제
summary: 두 양수 a, b의 산술평균은 기하평균보다 크거나 같습니다. 등호는 a=b일 때 성립하며, a+b≥2√ab 꼴로 많이 씁니다.
formula: '\frac{a + b}{2} \ge \sqrt{ab}\ \ (a > 0,\ b > 0)'
formulas:
  - name: 산술평균과 기하평균의 관계
    tex: '\frac{a + b}{2} \ge \sqrt{ab}'
    note: '$a > 0$, $b > 0$ (등호는 $a = b$일 때)'
  - name: 합과 곱의 관계
    tex: 'a + b \ge 2\sqrt{ab}'
    note: '$a > 0$, $b > 0$ (등호는 $a = b$일 때)'
points:
  - '$a > 0$, $b > 0$일 때 $\dfrac{a+b}{2}$를 $a$와 $b$의 **산술평균**, $\sqrt{ab}$를 **기하평균**이라고 함'
order: 2238
prerequisites: [high/absolute-inequality, middle/square-roots]
---

## 유도 과정

**1단계. 차를 만듭니다.** $a > 0$, $b > 0$이면 $a = (\sqrt{a})^2$, $b = (\sqrt{b})^2$, $\sqrt{ab} = \sqrt{a}\sqrt{b}$이므로

$$
\begin{aligned}
\frac{a + b}{2} - \sqrt{ab} &= \frac{a + b - 2\sqrt{ab}}{2} \\
&= \frac{(\sqrt{a} - \sqrt{b})^2}{2} \ge 0
\end{aligned}
$$

**2단계. 등호 조건.** 등호는 $\sqrt{a} - \sqrt{b} = 0$, 즉 $a = b$일 때 성립합니다.

따라서 $\dfrac{a + b}{2} \ge \sqrt{ab}$이고, 양변에 2를 곱하면 $a + b \ge 2\sqrt{ab}$입니다.

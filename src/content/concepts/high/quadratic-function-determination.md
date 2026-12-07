---
title: 이차함수의 식 구하기
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 이차함수의 식은 주어진 조건에 따라 꼴을 정해 놓고 구합니다. 꼭짓점이나 축이 주어지면 y=a(x−p)²+q, x축과의 두 교점이 주어지면 y=a(x−α)(x−β), 세 점이 주어지면 y=ax²+bx+c로 놓습니다.
formula: '\begin{aligned}&y = a(x-p)^2 + q \\ &y = a(x-\alpha)(x-\beta) \\ &y = ax^2 + bx + c\end{aligned}'
formulas:
  - name: '꼭짓점 $(p, q)$가 주어질 때'
    tex: 'y = a(x - p)^2 + q'
  - name: '축의 방정식 $x = p$가 주어질 때'
    tex: 'y = a(x - p)^2 + q'
  - name: '$x$축과의 두 교점 $(\alpha, 0)$, $(\beta, 0)$이 주어질 때'
    tex: 'y = a(x - \alpha)(x - \beta)'
  - name: 그래프 위의 세 점이 주어질 때
    tex: 'y = ax^2 + bx + c'
points:
  - '놓은 식에 주어진 점의 좌표를 대입하여 남은 미지수를 구함'
  - '이차함수 $y = ax^2 + bx + c$의 꼭짓점은 $y = a(x - p)^2 + q$ 꼴로 바꾸어 구함'
order: 1134
prerequisites: [high/quadratic-function-graph, high/quadratic-factoring-by-roots]
---

## 왜 그럴까?

**꼭짓점·축.** 꼭짓점이 $(p, q)$인 이차함수는 $y = a(x - p)^2 + q$ 꼴이고, 축이 $x = p$이면 꼭짓점의 $x$좌표가 $p$이므로 같은 꼴입니다. 남은 미지수는 $a$(와 $q$)입니다.

**$x$축과의 교점.** 그래프가 $x$축과 $(\alpha, 0)$, $(\beta, 0)$에서 만나면 $\alpha$, $\beta$는 $ax^2 + bx + c = 0$의 두 근이므로 $ax^2 + bx + c = a(x - \alpha)(x - \beta)$입니다.

**세 점.** 미지수 $a$, $b$, $c$가 셋이므로 세 점의 좌표를 대입한 세 식을 연립하여 구합니다.

---
title: '''모든''이나 ''어떤''을 포함한 명제'
level: high
grade: 공통수학2
category: 집합과 명제
summary: '''모든 x에 대하여 p''는 진리집합이 전체집합일 때 참이고, ''어떤 x에 대하여 p''는 진리집합이 공집합이 아닐 때 참입니다. 부정하면 ''모든''과 ''어떤''이 서로 바뀌고 조건도 부정합니다.'
formula: '\begin{aligned}&\text{모든 } x\text{에 대하여 } p \text{: } P = U\text{이면 참} \\ &\text{어떤 } x\text{에 대하여 } p \text{: } P \neq \varnothing\text{이면 참}\end{aligned}'
formulas:
  - name: '''모든''을 포함한 명제의 참·거짓'
    tex: '\begin{cases} P = U & \text{참} \\ P \neq U & \text{거짓} \end{cases}'
    note: '''모든 $x$에 대하여 $p$이다.'''
  - name: '''어떤''을 포함한 명제의 참·거짓'
    tex: '\begin{cases} P \neq \varnothing & \text{참} \\ P = \varnothing & \text{거짓} \end{cases}'
    note: '''어떤 $x$에 대하여 $p$이다.'''
  - name: '''모든''을 포함한 명제의 부정'
    tex: '\begin{aligned}&\sim(\text{모든 } x\text{에 대하여 } p) \\ &= \text{어떤 } x\text{에 대하여 } \sim p\end{aligned}'
  - name: '''어떤''을 포함한 명제의 부정'
    tex: '\begin{aligned}&\sim(\text{어떤 } x\text{에 대하여 } p) \\ &= \text{모든 } x\text{에 대하여 } \sim p\end{aligned}'
points:
  - '''모든 $x$에 대하여 $p$'': $p$를 만족하지 않는 $x$가 하나라도 있으면 거짓'
  - '''어떤 $x$에 대하여 $p$'': $p$를 만족하는 $x$가 하나라도 있으면 참'
  - '$P$는 전체집합 $U$에서 조건 $p$의 진리집합'
order: 2226
prerequisites: [high/propositions]
---

## 왜 그럴까?

**'모든'.** '모든 $x$에 대하여 $p$이다.'가 참이려면 전체집합의 원소가 하나도 빠짐없이 $p$를 만족해야 하므로 $P = U$이어야 합니다. $p$를 만족하지 않는 원소가 하나라도 있으면($P \neq U$) 거짓입니다.

**'어떤'.** '어떤 $x$에 대하여 $p$이다.'가 참이려면 $p$를 만족하는 원소가 적어도 하나 있으면 되므로 $P \neq \varnothing$이면 참입니다. 그런 원소가 하나도 없으면($P = \varnothing$) 거짓입니다.

**부정.** '모든 $x$가 $p$를 만족한다'가 아니라는 것은 '$p$를 만족하지 않는 $x$가 적어도 하나 있다', 즉 '어떤 $x$에 대하여 $\sim p$'입니다. 마찬가지로 '어떤 $x$가 $p$를 만족한다'가 아니라는 것은 '모든 $x$가 $p$를 만족하지 않는다', 즉 '모든 $x$에 대하여 $\sim p$'입니다.

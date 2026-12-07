---
title: 조건이 있는 조합
level: high
grade: 공통수학1
category: 경우의 수
summary: 특정한 k개를 반드시 포함하여 r개를 뽑는 수는 n−kCr−k, 특정한 k개를 제외하고 r개를 뽑는 수는 n−kCr입니다. '적어도' 조건은 전체에서 여사건을 뺍니다.
formula: '\begin{aligned}&(\text{특정한 } k\text{개 포함}) = {}_{n-k}\mathrm{C}_{r-k} \\ &(\text{특정한 } k\text{개 제외}) = {}_{n-k}\mathrm{C}_r\end{aligned}'
formulas:
  - name: 특정한 것을 반드시 포함하는 조합의 수
    tex: '{}_{n-k}\mathrm{C}_{r-k}'
    note: '서로 다른 $n$개에서 특정한 $k$개를 포함하여 $r$개를 뽑을 때'
  - name: 특정한 것을 제외하는 조합의 수
    tex: '{}_{n-k}\mathrm{C}_r'
    note: '서로 다른 $n$개에서 특정한 $k$개를 제외하고 $r$개를 뽑을 때'
  - name: '''적어도'' 조건이 있는 조합의 수'
    tex: '(\text{전체}) - (\text{모두 조건에 맞지 않는 경우})'
points:
  - '**포함**: 특정한 $k$개를 먼저 뽑아 두고, 나머지 $n - k$개에서 $r - k$개를 뽑음'
  - '**제외**: 특정한 $k$개를 빼 두고, 나머지 $n - k$개에서 $r$개를 뽑음'
  - '**''적어도'' 조건**: $(\text{적어도} \sim\text{인 경우의 수}) = (\text{전체 경우의 수}) - (\text{모두} \sim\text{가 아닌 경우의 수})$'
order: 1314
prerequisites: [high/combinations]
---

## 왜 그럴까?

**포함.** 반드시 들어가야 할 $k$개는 뽑는 방법이 $1$가지로 정해져 있습니다. 남은 $r - k$자리를 나머지 $n - k$개에서 채우면 되므로 ${}_{n-k}\mathrm{C}_{r-k}$입니다.

**제외.** 뽑으면 안 되는 $k$개를 처음부터 빼면 뽑을 수 있는 것은 $n - k$개이므로 ${}_{n-k}\mathrm{C}_r$입니다.

**'적어도' 조건.** '적어도 하나가 ~인 경우'는 '하나도 ~가 아닌 경우'를 뺀 나머지 전부이므로 전체에서 그 수를 뺍니다.

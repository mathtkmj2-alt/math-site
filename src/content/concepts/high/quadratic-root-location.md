---
title: 이차방정식의 실근의 위치
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 이차방정식 ax²+bx+c=0 (a>0)의 두 실근과 수 p의 대소 관계는 f(x)=ax²+bx+c의 그래프에서 판별식의 부호, 경계에서의 함숫값의 부호, 축의 위치를 확인하여 알 수 있습니다.
formula: '\begin{aligned}&\text{두 근이 모두 }p\text{보다 큼} \iff D \ge 0,\ f(p) > 0,\ -\frac{b}{2a} > p \\ &\text{두 근 사이에 }p \iff f(p) < 0\end{aligned}'
formulas:
  - name: 두 근이 모두 $p$보다 클 조건
    tex: 'D \ge 0,\ \ f(p) > 0,\ \ -\frac{b}{2a} > p'
  - name: 두 근이 모두 $p$보다 작을 조건
    tex: 'D \ge 0,\ \ f(p) > 0,\ \ -\frac{b}{2a} < p'
  - name: 두 근 사이에 $p$가 있을 조건
    tex: 'f(p) < 0'
  - name: 두 근이 모두 $p$, $q$ 사이에 있을 조건
    tex: '\begin{aligned}&D \ge 0,\ \ f(p) > 0,\ \ f(q) > 0, \\ &p < -\frac{b}{2a} < q\end{aligned}'
    note: '$p < q$'
figure: |
  size 280 200
  axes -0.6 6 -1.5 2.5
  parabola 0.5 3 -1 0.6 5.4 "y=f(x)"
  point P 1 0 s dot "p"
  point Fp 1 1 -
  dash P-Fp
  point Ra 1.586 0 - dot
  point Rb 4.414 0 - dot
  text 1.95 0.3 "α"
  text 4.05 0.3 "β"
  point T1 3 -1.4 -
  point T2 3 2.1 -
  dash T1-T2
  text 3 2.35 "x = −b/2a"
  caption 두 근이 모두 p보다 클 때 (D ≥ 0, f(p) > 0, −b/2a > p)
points:
  - '$a > 0$, $f(x) = ax^2 + bx + c$, 판별식 $D$, 두 실근 $\alpha$, $\beta$ ($\alpha \le \beta$), 상수 $p$, $q$ ($p < q$)'
  - '이차방정식의 실근은 $y = f(x)$의 그래프와 $x$축의 교점의 $x$좌표'
  - '**확인할 세 가지**: (i) 판별식 $D$의 부호 (ii) 경계에서의 함숫값의 부호 (iii) 축 $x = -\dfrac{b}{2a}$의 위치'
  - '**근의 분리**: 방정식의 실근과 어떤 실수의 대소 관계에 대한 조건을 따지는 것'
  - '두 근 사이에 $p$가 있을 때는 $f(p) < 0$만 확인하면 됨 ($D > 0$은 저절로 성립)'
order: 1234
prerequisites: [high/quadratic-root-signs, high/quadratic-equation-function, high/quadratic-inequality]
---

## 왜 그럴까?

두 근이 모두 $p$보다 크려면 $y = f(x)$의 그래프가 그림처럼 $x = p$의 오른쪽에서 $x$축과 만나야 합니다.

1. **판별식.** 두 실근이 있어야 하므로 그래프가 $x$축과 만나야 합니다. 즉 $D \ge 0$입니다.
2. **경계에서의 함숫값.** $x = p$가 두 근 사이에 있으면 $f(p) < 0$이므로, 두 근이 모두 $p$의 한쪽에 있으려면 $f(p) > 0$입니다.
3. **축의 위치.** (1), (2)만으로는 두 근이 모두 $p$의 왼쪽에 있는 경우도 포함됩니다. 두 근의 가운데인 축 $x = -\dfrac{b}{2a}$가 $p$의 오른쪽에 있어야 하므로 $-\dfrac{b}{2a} > p$입니다.

**두 근 사이에 $p$.** 아래로 볼록한 그래프에서 $f(p) < 0$이면 $x = p$의 왼쪽과 오른쪽에서 각각 그래프가 $x$축과 만나므로, 축의 위치와 관계없이 $f(p) < 0$만 확인하면 됩니다.

**두 근이 모두 $p$, $q$ 사이.** 두 근이 모두 $p$보다 클 조건과 모두 $q$보다 작을 조건을 함께 만족해야 합니다.

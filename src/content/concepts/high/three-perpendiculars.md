---
title: 삼수선 정리
level: high
grade: 기하
category: 공간도형과 공간좌표
summary: 평면 밖의 점에서 평면에 내린 수선과 평면 위 직선에 내린 수선 사이의 관계입니다. 수직 세 개 중 두 개가 성립하면 나머지 하나도 성립합니다.
formula: '\begin{aligned}&\overline{PO} \perp \alpha,\ \overline{OH} \perp l \Rightarrow \overline{PH} \perp l \\ &\overline{PO} \perp \alpha,\ \overline{PH} \perp l \Rightarrow \overline{OH} \perp l \\ &\overline{PH} \perp l,\ \overline{OH} \perp l,\ \overline{PO} \perp \overline{OH} \\ &\Rightarrow \overline{PO} \perp \alpha\end{aligned}'
formulas:
  - name: 삼수선의 정리 1
    tex: '\overline{PO} \perp \alpha,\ \overline{OH} \perp l \Rightarrow \overline{PH} \perp l'
  - name: 삼수선의 정리 2
    tex: '\overline{PO} \perp \alpha,\ \overline{PH} \perp l \Rightarrow \overline{OH} \perp l'
  - name: 삼수선의 정리 3
    tex: '\begin{aligned}&\overline{PH} \perp l,\ \overline{OH} \perp l,\ \overline{PO} \perp \overline{OH} \\ &\Rightarrow \overline{PO} \perp \alpha\end{aligned}'
points:
  - '점 $P$는 평면 $\alpha$ 밖의 점, $O$는 $\alpha$ 위의 점, $l$은 $O$를 지나지 않는 $\alpha$ 위의 직선, $H$는 $l$ 위의 점'
  - '점과 직선 사이의 거리: $\overline{PH}^2 = \overline{PO}^2 + \overline{OH}^2$로 구함'
order: 7010
prerequisites: [high/lines-planes-space, middle/pythagorean-theorem]
---

## 정리의 내용

평면 $\alpha$ 위에 있지 않은 점 $P$, 평면 $\alpha$ 위의 점 $O$, $O$를 지나지 않는 $\alpha$ 위의 직선 $l$, 직선 $l$ 위의 점 $H$에 대하여 다음이 성립합니다.

1. $\overline{PO} \perp \alpha$, $\overline{OH} \perp l$ 이면 $\overline{PH} \perp l$
2. $\overline{PO} \perp \alpha$, $\overline{PH} \perp l$ 이면 $\overline{OH} \perp l$
3. $\overline{PH} \perp l$, $\overline{OH} \perp l$, $\overline{PO} \perp \overline{OH}$ 이면 $\overline{PO} \perp \alpha$

세 수직 관계(수선 $PO$, $OH$, $PH$)가 서로 얽혀 있어 **삼수선 정리**라고 부릅니다.

## 증명

세 증명 모두 "직선이 평면 위의 만나는 두 직선과 수직이면 그 평면과 수직이다"라는 성질과 "평면과 수직인 직선은 그 평면 위의 모든 직선과 수직이다"라는 성질을 이용합니다. $O$가 $l$ 위에 있지 않으므로 세 점 $P$, $O$, $H$는 한 평면 $POH$를 정합니다.

**정리 1의 증명**

**1단계.** $\overline{PO} \perp \alpha$이고 $l$은 $\alpha$ 위의 직선이므로 $\overline{PO} \perp l$입니다.

**2단계.** 가정에서 $\overline{OH} \perp l$입니다. 직선 $l$은 평면 $POH$ 위에서 만나는 두 직선 $PO$, $OH$와 모두 수직이므로 $l \perp$ (평면 $POH$)입니다.

**3단계.** $\overline{PH}$는 평면 $POH$ 위에 있으므로 $\overline{PH} \perp l$입니다.

**정리 2의 증명**

**1단계.** 정리 1과 같이 $\overline{PO} \perp l$입니다.

**2단계.** 가정에서 $\overline{PH} \perp l$이므로 $l$은 만나는 두 직선 $PO$, $PH$와 수직이고, $l \perp$ (평면 $POH$)입니다.

**3단계.** $\overline{OH}$는 평면 $POH$ 위에 있으므로 $\overline{OH} \perp l$입니다.

**정리 3의 증명**

**1단계.** $\overline{PH} \perp l$, $\overline{OH} \perp l$이므로 $l \perp$ (평면 $POH$)이고, 따라서 $\overline{PO} \perp l$입니다.

**2단계.** 이제 $\overline{PO}$는 $\overline{OH}$(가정)와 $l$(1단계)에 모두 수직입니다. $OH$와 $l$은 평면 $\alpha$ 위에서 점 $H$에서 만나는 두 직선이므로 $\overline{PO} \perp \alpha$입니다.

## 왜 쓸모 있을까?

점 $P$에서 평면 위의 직선 $l$까지의 거리 $\overline{PH}$를 구할 때, 공간에서 직접 수선을 긋기는 어렵습니다. 삼수선 정리 1을 쓰면 평면 위에서 $O$에서 $l$에 수선 $OH$를 그은 뒤, 직각삼각형 $POH$ ($\angle POH = 90^\circ$)에서 피타고라스 정리로 $\overline{PH}$를 구할 수 있습니다.

$$
\overline{PH}^2 = \overline{PO}^2 + \overline{OH}^2
$$

## 예시

**예 1.** 평면 $\alpha$ 위에 있지 않은 점 $P$에서 $\alpha$에 내린 수선의 발이 $O$이고 $\overline{PO} = 4$입니다. $\alpha$ 위의 직선 $l$과 점 $O$ 사이의 거리가 $3$일 때, 점 $P$와 직선 $l$ 사이의 거리를 구해 봅시다.

$O$에서 $l$에 내린 수선의 발을 $H$라 하면 $\overline{OH} = 3$이고, 삼수선 정리 1에 의해 $\overline{PH} \perp l$입니다. 따라서 구하는 거리는 $\overline{PH}$이고

$$
\overline{PH} = \sqrt{4^2 + 3^2} = 5
$$

**예 2.** 예 1에서 직선 $l$ 위에 $\overline{AB} = 6$인 두 점 $A$, $B$를 잡으면, 삼각형 $PAB$의 밑변을 $AB$로 볼 때 높이는 $\overline{PH} = 5$이므로 넓이는

$$
\frac{1}{2} \times 6 \times 5 = 15
$$

## 자주 하는 실수

- 정리 3에서 $\overline{PO} \perp \overline{OH}$ 조건을 빠뜨립니다. $\overline{PH} \perp l$, $\overline{OH} \perp l$만으로는 $\overline{PO}$가 $\alpha$에 수직이라는 보장이 없습니다.
- 수선의 발 $H$를 $P$에서 직접 찾으려고 합니다. 평면 위의 점 $O$에서 $l$에 수선을 긋는 것이 핵심입니다.

---
title: 다면체
level: middle
grade: 중1
category: 입체도형의 성질
summary: 다각형인 면으로만 둘러싸인 입체도형을 다면체라고 합니다. 다면체를 둘러싼 다각형이 면, 그 변이 모서리, 그 꼭짓점이 꼭짓점이며, 면의 개수에 따라 사면체, 오면체, 육면체, …라고 부릅니다.
formula: '(\text{면의 개수가 } n\text{인 다면체}) = n\text{면체}'
formulas:
  - name: 다면체의 이름
    tex: '(\text{면의 개수가 } n\text{인 다면체}) = n\text{면체}'
    note: '$n \geq 4$ (사면체, 오면체, 육면체, …)'
points:
  - '**다면체**: 다각형인 면으로만 둘러싸인 입체도형'
  - '**면**: 다면체를 둘러싸고 있는 다각형'
  - '**모서리**: 다면체를 이루는 다각형의 변'
  - '**꼭짓점**: 다면체를 이루는 다각형의 꼭짓점'
  - '다각형은 3개 이상의 선분으로, 다면체는 **4개 이상의 면**으로 둘러싸임'
  - '면의 개수가 가장 적은 다면체는 **사면체** (면 4개가 모두 삼각형, 꼭짓점 4개, 모서리 6개)'
  - '원기둥, 원뿔, 구처럼 **곡면**으로 둘러싸인 부분이 있는 입체도형은 다면체가 아님'
order: 240
figure: |
  size 280 210
  caption 사각뿔: 면 5개(오면체), 모서리 8개, 꼭짓점 5개
  point q1 0 0 - dot
  point q2 4 0 - dot
  point q3 6 1.4 - dot
  point q4 2 1.4 - dot
  point q5 3 4.3 - dot
  seg q1-q2
  dash q1-q4
  seg q1-q5
  seg q2-q3
  seg q2-q5
  dash q3-q4
  seg q3-q5
  dash q4-q5
  fill q1-q2-q5 1
  text 2.3 0.9 "면"
  text 5.35 3.1 "모서리"
  text 3 4.75 "꼭짓점"
prerequisites: [elementary/prisms-pyramids, elementary/cylinder-cone-sphere, elementary/polygons]
---

## 개념

평면도형에서 선분으로만 둘러싸인 도형을 다각형이라고 하듯이, 입체도형에서 **다각형인 면으로만 둘러싸인 도형**을 **다면체**라고 합니다. 다면체의 이름은 면의 개수로 붙입니다. 예를 들어 위 그림의 사각뿔은 면이 5개이므로 오면체이고, 정육면체나 직육면체는 면이 6개이므로 육면체입니다.

입체도형을 둘러싸려면 면이 적어도 4개 있어야 하므로 가장 간단한 다면체는 사면체입니다. 반면 원기둥이나 구처럼 굽은 면(곡면)이 있는 입체도형은 다면체가 아닙니다. 이런 도형은 [회전체](../solids-of-revolution/)에서 다룹니다.

다면체의 종류는 [각기둥, 각뿔, 각뿔대](../pyramid-frustum/), [정다면체](../regular-polyhedra/)에서 이어집니다.

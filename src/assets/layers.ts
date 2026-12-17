// Bounds and paths use the original 1254 × 1254 campaign photograph's coordinates.
// Each small viewport is composited independently, sharing a single image request.
type Layer = { box: [number, number, number, number], path: string }
export const canvas = 1254
export const layers = {
  cleanser: {
    box: [132, 90, 314, 728],
    path: `M139 145 C134 104 302 73 314 112 L340 234 Q340 238 335 240
      L336 246 Q349 248 352 264 L416 594 L365 796 Q257 829 252 790
      L162 283 Q159 267 168 258 L167 253 Q160 254 159 246 Z`,
  },
  cream: {
    box: [733, 540, 462, 387],
    path: `M748 655 C810 582 1096 506 1119 568 L1140 638
      Q1141 645 1136 647 Q1150 652 1153 669 L1189 796
      C1202 850 834 961 797 907 L758 771 Q754 754 761 751 L739 681 Z`,
  },
  serum: {
    box: [324, 50, 487, 1019],
    path: `M673 94 C691 31 782 53 769 116 L738 231
      Q785 247 780 268 L747 377 Q810 412 804 470
      L660 1027 C649 1075 574 1068 480 1044 C374 1018 322 995 330 959
      L468 397 C479 353 518 330 568 334 L594 224 Q599 197 632 201 Z`,
  },
  petal: {
    box: [380, 187, 143, 117],
    path: `M517 287 C486 266 481 198 438 193 Q421 190 415 202
      C392 207 379 236 391 253 C391 274 445 314 480 289 Q498 283 514 292 Z`,
  },
  petalLight: {
    box: [61, 742, 143, 129],
    path: `M67 827 C53 783 134 712 197 771 L199 778
      C153 741 135 889 79 863 Q65 856 67 827`,
  },
  petalFar: {
    box: [888, 456, 163, 94],
    path: 'M894 541 C951 517 993 432 1045 504 L1033 516 Q999 552 943 541 L900 547 Z',
  },
  leaf: {
    box: [828, 240, 129, 219],
    path: 'M835 453 Q837 435 835 422 C829 333 893 297 948 246 Q953 244 949 252 C884 396 833 388 840 452 Z',
  },
  leafSmall: {
    box: [139, 878, 185, 117],
    path: 'M146 883 C187 895 261 975 314 986 Q319 989 314 991 C287 981 152 994 146 883 Z',
  },
  drop: { box: [463, 121, 55, 55], path: 'M466 148a24 24 0 1 0 48 0a24 24 0 1 0 -48 0' },
  dropSmall: { box: [130, 649, 26, 26], path: 'M132 662a10.8 10.8 0 1 0 21.6 0a10.8 10.8 0 1 0 -21.6 0' },
  dropRight: { box: [1068, 419, 48, 48], path: 'M1071 443a21 21 0 1 0 42 0a21 21 0 1 0 -42 0' },
  dropLow: { box: [136, 1048, 50, 50], path: 'M140 1073a21 21 0 1 0 42 0a21 21 0 1 0 -42 0' },
  dropTiny: { box: [735, 932, 24, 24], path: 'M738 944a8.5 8.5 0 1 0 17 0a8.5 8.5 0 1 0 -17 0' },
} satisfies Record<string, Layer>

export type LayerName = keyof typeof layers

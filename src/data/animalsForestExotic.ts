import { AnimalDefinition } from '../types';

export const FOREST_EXOTIC_ANIMALS: AnimalDefinition[] = [
  {
    id: 'monkey',
    name: 'MONKEY',
    pageNumber: 9,
    category: 'Jungle',
    description: 'A playful monkey with big round ears, a curly tail and a tasty yellow banana.',
    funFact: 'Monkeys use their tails for balance and some can even swing by their tails!',
    sound: 'OO-OO AH-AH!',
    svgPaths: [
      // Long Spiral Tail
      { id: 'tail', name: 'Curled Tail', type: 'path', d: 'M 390 470 C 490 470 520 330 460 300 C 430 280 410 320 440 335 C 470 350 450 430 380 435 Z' },
      // Big Ears
      { id: 'ear_l', name: 'Left Ear', type: 'circle', cx: 180, cy: 220, r: 40 },
      { id: 'ear_r', name: 'Right Ear', type: 'circle', cx: 420, cy: 220, r: 40 },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'circle', cx: 180, cy: 220, r: 24 },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'circle', cx: 420, cy: 220, r: 24 },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 440, rx: 105, ry: 105 },
      { id: 'belly', name: 'Tummy Patch', type: 'ellipse', cx: 300, cy: 450, rx: 65, ry: 70 },
      // Feet
      { id: 'foot_l', name: 'Left Foot', type: 'ellipse', cx: 220, cy: 550, rx: 35, ry: 20 },
      { id: 'foot_r', name: 'Right Foot', type: 'ellipse', cx: 380, cy: 550, rx: 35, ry: 20 },
      // Banana in Paw
      { id: 'banana', name: 'Banana', type: 'path', d: 'M 280 380 C 260 410 280 450 330 450 C 310 440 300 410 310 385 Z' },
      { id: 'banana_tip', name: 'Banana Tip', type: 'rect', x: 276, y: 375, width: 8, height: 8, isBlackFill: true },
      // Arms / Paws
      { id: 'arm_l', name: 'Left Arm', type: 'path', d: 'M 205 380 Q 230 430 270 420 Q 260 390 220 360 Z' },
      { id: 'arm_r', name: 'Right Arm', type: 'path', d: 'M 395 380 Q 370 430 330 420 Q 340 390 380 360 Z' },
      // Head
      { id: 'head', name: 'Head Outer', type: 'circle', cx: 300, cy: 220, r: 100 },
      // Heart-shaped Face Mask
      { id: 'face_mask', name: 'Face Mask', type: 'path', d: 'M 300 160 C 260 130 220 160 220 210 C 220 280 300 300 300 300 C 300 300 380 280 380 210 C 380 160 340 130 300 160 Z' },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 260, cy: 205, r: 16, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 255, cy: 200, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 340, cy: 205, r: 16, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 335, cy: 200, r: 5, defaultFill: '#ffffff' },
      // Cheeks
      { id: 'cheek_l', name: 'Left Cheek', type: 'circle', cx: 240, cy: 245, r: 14 },
      { id: 'cheek_r', name: 'Right Cheek', type: 'circle', cx: 360, cy: 245, r: 14 },
      // Snout / Nose & Big Happy Smile
      { id: 'snout', name: 'Muzzle', type: 'ellipse', cx: 300, cy: 250, rx: 35, ry: 25 },
      { id: 'nostril_l', name: 'Nostril Left', type: 'circle', cx: 290, cy: 242, r: 4, isBlackFill: true },
      { id: 'nostril_r', name: 'Nostril Right', type: 'circle', cx: 310, cy: 242, r: 4, isBlackFill: true },
      { id: 'smile', name: 'Wide Smile', type: 'path', d: 'M 275 260 Q 300 285 325 260', isDetailLine: true }
    ]
  },
  {
    id: 'panda',
    name: 'PANDA',
    pageNumber: 12,
    category: 'Forest',
    description: 'A chubby, adorable giant panda munching happily on a bamboo stalk.',
    funFact: 'Pandas can spend up to 12 hours a day eating crunchy bamboo!',
    sound: 'CHOMP CHOMP!',
    svgPaths: [
      // Black Ears
      { id: 'ear_l', name: 'Left Black Ear', type: 'circle', cx: 205, cy: 135, r: 42, isBlackFill: true },
      { id: 'ear_r', name: 'Right Black Ear', type: 'circle', cx: 395, cy: 135, r: 42, isBlackFill: true },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 440, rx: 130, ry: 120 },
      { id: 'belly', name: 'White Tummy', type: 'ellipse', cx: 300, cy: 450, rx: 80, ry: 85 },
      // Black Back Legs
      { id: 'leg_l', name: 'Left Foot', type: 'ellipse', cx: 210, cy: 550, rx: 42, ry: 26, isBlackFill: true },
      { id: 'leg_r', name: 'Right Foot', type: 'ellipse', cx: 390, cy: 550, rx: 42, ry: 26, isBlackFill: true },
      // Bamboo Stalk
      { id: 'bamboo', name: 'Bamboo Stalk', type: 'rect', x: 360, y: 320, width: 16, height: 230, rx: 4 },
      { id: 'bamboo_node1', name: 'Node 1', type: 'path', d: 'M 356 380 L 380 380', isDetailLine: true },
      { id: 'bamboo_node2', name: 'Node 2', type: 'path', d: 'M 356 440 L 380 440', isDetailLine: true },
      { id: 'bamboo_leaf', name: 'Bamboo Leaf', type: 'path', d: 'M 376 340 Q 420 330 430 350 Q 400 360 376 350 Z' },
      // Black Front Paws
      { id: 'arm_l', name: 'Left Black Arm', type: 'ellipse', cx: 200, cy: 400, rx: 35, ry: 48, isBlackFill: true },
      { id: 'arm_r', name: 'Right Black Arm', type: 'ellipse', cx: 365, cy: 400, rx: 35, ry: 48, isBlackFill: true },
      // White Head
      { id: 'head', name: 'Head', type: 'circle', cx: 300, cy: 220, r: 105 },
      // Iconic Black Eye Patches
      { id: 'patch_l', name: 'Left Eye Patch', type: 'ellipse', cx: 245, cy: 205, rx: 28, ry: 24, isBlackFill: true },
      { id: 'patch_r', name: 'Right Eye Patch', type: 'ellipse', cx: 355, cy: 205, rx: 28, ry: 24, isBlackFill: true },
      // White Sparkle in Eyes
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 248, cy: 200, r: 8, defaultFill: '#ffffff' },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 352, cy: 200, r: 8, defaultFill: '#ffffff' },
      // Snout
      { id: 'snout', name: 'Snout', type: 'ellipse', cx: 300, cy: 250, rx: 42, ry: 30 },
      { id: 'nose', name: 'Nose', type: 'ellipse', cx: 300, cy: 236, rx: 18, ry: 13, isBlackFill: true },
      { id: 'mouth', name: 'Smile', type: 'path', d: 'M 300 249 L 300 262 Q 285 274 274 264 M 300 262 Q 315 274 326 264', isDetailLine: true }
    ]
  },
  {
    id: 'fox',
    name: 'FOX',
    pageNumber: 13,
    category: 'Forest',
    description: 'A clever, friendly little fox with perky triangular ears and a giant bushy tail.',
    funFact: 'Foxes use Earth’s magnetic field to help them hunt and navigate in snowy woods!',
    sound: 'YIP YIP!',
    svgPaths: [
      // Giant Bushy Tail with White Tip
      { id: 'tail', name: 'Bushy Tail', type: 'path', d: 'M 360 450 C 480 480 540 380 520 280 C 470 230 420 320 400 400 Z' },
      { id: 'tail_tip', name: 'White Tail Tip', type: 'path', d: 'M 520 280 C 495 255 460 265 445 295 Q 480 320 520 280 Z' },
      // Big Pointed Ears
      { id: 'ear_l', name: 'Left Pointy Ear', type: 'polygon', points: '190,190 220,70 270,150' },
      { id: 'ear_r', name: 'Right Pointy Ear', type: 'polygon', points: '410,190 380,70 330,150' },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'polygon', points: '205,178 225,95 258,150' },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'polygon', points: '395,178 375,95 342,150' },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 430, rx: 105, ry: 110 },
      { id: 'chest_fur', name: 'White Chest Fluff', type: 'path', d: 'M 260 350 Q 230 400 260 440 Q 300 470 340 440 Q 370 400 340 350 Z' },
      // Paws
      { id: 'leg_fl', name: 'Front Left Paw', type: 'path', d: 'M 235 440 L 235 565 Q 260 580 280 565 L 280 440 Z' },
      { id: 'leg_fr', name: 'Front Right Paw', type: 'path', d: 'M 320 440 L 320 565 Q 340 580 365 565 L 365 440 Z' },
      { id: 'sock_l', name: 'Black Sock Left', type: 'rect', x: 235, y: 535, width: 45, height: 35, rx: 4, isBlackFill: true },
      { id: 'sock_r', name: 'Black Sock Right', type: 'rect', x: 320, y: 535, width: 45, height: 35, rx: 4, isBlackFill: true },
      // Head
      { id: 'head', name: 'Head', type: 'circle', cx: 300, cy: 230, r: 95 },
      // White Cheek Fluffs
      { id: 'cheek_fluff_l', name: 'Cheek Fluff Left', type: 'path', d: 'M 205 240 Q 180 270 215 285 Q 260 295 285 265 Z' },
      { id: 'cheek_fluff_r', name: 'Cheek Fluff Right', type: 'path', d: 'M 395 240 Q 420 270 385 285 Q 340 295 315 265 Z' },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 255, cy: 205, r: 16, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 250, cy: 200, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 345, cy: 205, r: 16, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 340, cy: 200, r: 5, defaultFill: '#ffffff' },
      // Nose & Smile
      { id: 'nose', name: 'Nose', type: 'circle', cx: 300, cy: 255, r: 12, isBlackFill: true },
      { id: 'mouth', name: 'Smile', type: 'path', d: 'M 288 270 Q 300 282 312 270', isDetailLine: true }
    ]
  },
  {
    id: 'deer',
    name: 'DEER',
    pageNumber: 21,
    category: 'Forest',
    description: 'A gentle baby deer with sweet antlers, big doe eyes and cute white spots.',
    funFact: 'Baby deer can stand up and take their very first steps within 30 minutes of birth!',
    sound: 'BLEAT!',
    svgPaths: [
      // Antlers
      { id: 'antler_l', name: 'Left Antler', type: 'path', d: 'M 255 130 Q 230 60 210 50 M 238 95 Q 210 100 200 90', isDetailLine: true },
      { id: 'antler_r', name: 'Right Antler', type: 'path', d: 'M 345 130 Q 370 60 390 50 M 362 95 Q 390 100 400 90', isDetailLine: true },
      // Big Soft Ears
      { id: 'ear_l', name: 'Left Ear', type: 'ellipse', cx: 220, cy: 155, rx: 42, ry: 24 },
      { id: 'ear_r', name: 'Right Ear', type: 'ellipse', cx: 380, cy: 155, rx: 42, ry: 24 },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'ellipse', cx: 220, cy: 155, rx: 26, ry: 14 },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'ellipse', cx: 380, cy: 155, rx: 26, ry: 14 },
      // Little Tail
      { id: 'tail', name: 'Little Tail', type: 'path', d: 'M 390 440 Q 430 420 425 400 Q 395 420 385 440 Z' },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 440, rx: 110, ry: 95 },
      { id: 'belly', name: 'Chest/Tummy', type: 'ellipse', cx: 300, cy: 450, rx: 65, ry: 65 },
      // Spots on back
      { id: 'spot_1', name: 'Spot 1', type: 'circle', cx: 250, cy: 410, r: 8 },
      { id: 'spot_2', name: 'Spot 2', type: 'circle', cx: 270, cy: 435, r: 10 },
      { id: 'spot_3', name: 'Spot 3', type: 'circle', cx: 330, cy: 435, r: 10 },
      { id: 'spot_4', name: 'Spot 4', type: 'circle', cx: 350, cy: 410, r: 8 },
      // Slender Legs
      { id: 'leg_fl', name: 'Front Left Leg', type: 'rect', x: 250, y: 460, width: 20, height: 110, rx: 5 },
      { id: 'leg_fr', name: 'Front Right Leg', type: 'rect', x: 330, y: 460, width: 20, height: 110, rx: 5 },
      { id: 'hoof_l', name: 'Left Hoof', type: 'rect', x: 250, y: 545, width: 20, height: 25, rx: 3, isBlackFill: true },
      { id: 'hoof_r', name: 'Right Hoof', type: 'rect', x: 330, y: 545, width: 20, height: 25, rx: 3, isBlackFill: true },
      // Head
      { id: 'head', name: 'Head', type: 'ellipse', cx: 300, cy: 220, rx: 75, ry: 80 },
      // Doe Eyes (Extra Big & Sweet)
      { id: 'eye_l', name: 'Left Doe Eye', type: 'circle', cx: 260, cy: 195, r: 18, isBlackFill: true },
      { id: 'eye_l_sp1', name: 'Left Sparkle Big', type: 'circle', cx: 255, cy: 190, r: 6, defaultFill: '#ffffff' },
      { id: 'eye_l_sp2', name: 'Left Sparkle Small', type: 'circle', cx: 265, cy: 204, r: 3, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Doe Eye', type: 'circle', cx: 340, cy: 195, r: 18, isBlackFill: true },
      { id: 'eye_r_sp1', name: 'Right Sparkle Big', type: 'circle', cx: 335, cy: 190, r: 6, defaultFill: '#ffffff' },
      { id: 'eye_r_sp2', name: 'Right Sparkle Small', type: 'circle', cx: 345, cy: 204, r: 3, defaultFill: '#ffffff' },
      // Snout
      { id: 'snout', name: 'Muzzle', type: 'ellipse', cx: 300, cy: 255, rx: 38, ry: 26 },
      { id: 'nose', name: 'Nose', type: 'circle', cx: 300, cy: 245, r: 8, isBlackFill: true },
      { id: 'smile', name: 'Smile', type: 'path', d: 'M 290 264 Q 300 274 310 264', isDetailLine: true }
    ]
  },
  {
    id: 'squirrel',
    name: 'SQUIRREL',
    pageNumber: 29,
    category: 'Forest',
    description: 'A bushy-tailed woodland squirrel holding a yummy acorn nut in its paws.',
    funFact: 'Squirrels plant thousands of new trees each year by forgetting where they buried acorns!',
    sound: 'CHIRP!',
    svgPaths: [
      // Giant Curled Fluffy Tail
      { id: 'tail', name: 'Giant Spiral Tail', type: 'path', d: 'M 370 470 C 510 470 540 280 470 180 C 410 90 310 140 350 210 C 370 245 420 220 440 250 C 470 290 450 420 380 420 Z' },
      // Ears with tufts
      { id: 'ear_l', name: 'Left Ear', type: 'path', d: 'M 220 180 C 195 100 235 120 250 160 Z' },
      { id: 'ear_r', name: 'Right Ear', type: 'path', d: 'M 340 180 C 365 100 325 120 310 160 Z' },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'path', d: 'M 225 170 C 205 115 230 130 242 158 Z' },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'path', d: 'M 335 170 C 355 115 330 130 318 158 Z' },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 285, cy: 430, rx: 95, ry: 110 },
      { id: 'belly', name: 'Tummy', type: 'ellipse', cx: 275, cy: 440, rx: 55, ry: 70 },
      // Big Feet
      { id: 'foot_l', name: 'Left Foot', type: 'ellipse', cx: 215, cy: 550, rx: 38, ry: 22 },
      { id: 'foot_r', name: 'Right Foot', type: 'ellipse', cx: 345, cy: 550, rx: 38, ry: 22 },
      // Acorn in Paws
      { id: 'acorn_cap', name: 'Acorn Cap', type: 'path', d: 'M 270 395 Q 295 380 320 395 Z' },
      { id: 'acorn_nut', name: 'Acorn Nut', type: 'path', d: 'M 272 395 Q 295 445 318 395 Z' },
      { id: 'paw_l', name: 'Left Paw', type: 'circle', cx: 260, cy: 405, r: 16 },
      { id: 'paw_r', name: 'Right Paw', type: 'circle', cx: 330, cy: 405, r: 16 },
      // Head
      { id: 'head', name: 'Head', type: 'circle', cx: 285, cy: 230, r: 85 },
      // Cheeks (Chubby acorn cheeks)
      { id: 'cheek_l', name: 'Left Cheek', type: 'circle', cx: 230, cy: 255, r: 16 },
      { id: 'cheek_r', name: 'Right Cheek', type: 'circle', cx: 340, cy: 255, r: 16 },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 250, cy: 205, r: 16, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 245, cy: 200, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 320, cy: 205, r: 16, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 315, cy: 200, r: 5, defaultFill: '#ffffff' },
      // Nose & Buck Teeth
      { id: 'snout', name: 'Muzzle', type: 'ellipse', cx: 285, cy: 250, rx: 30, ry: 20 },
      { id: 'nose', name: 'Nose', type: 'circle', cx: 285, cy: 240, r: 7, isBlackFill: true },
      { id: 'teeth', name: 'Teeth', type: 'rect', x: 280, y: 255, width: 10, height: 10, rx: 2 },
      { id: 'whiskers_l', name: 'Whiskers Left', type: 'path', d: 'M 250 250 L 195 245 M 250 258 L 195 265', isDetailLine: true },
      { id: 'whiskers_r', name: 'Whiskers Right', type: 'path', d: 'M 320 250 L 375 245 M 320 258 L 375 265', isDetailLine: true }
    ]
  },
  {
    id: 'hedgehog',
    name: 'HEDGEHOG',
    pageNumber: 30,
    category: 'Forest',
    description: 'A little round hedgehog with soft rounded prickles, a button nose and tiny paws.',
    funFact: 'A hedgehog can have up to 7,000 spiky quills that protect it when it rolls into a ball!',
    sound: 'SNUFFLE!',
    svgPaths: [
      // Spiky Prickle Shell Body (Rounded safe kid spines)
      { id: 'spines', name: 'Round Spines Back', type: 'path', d: 'M 190 280 C 130 180 230 110 300 110 C 370 110 470 180 410 280 C 470 330 480 440 430 500 C 380 560 220 560 170 500 C 120 440 130 330 190 280 Z' },
      // Spine detail arcs
      { id: 'spine_arc1', name: 'Spine Arc 1', type: 'path', d: 'M 220 180 Q 250 140 280 180', isDetailLine: true },
      { id: 'spine_arc2', name: 'Spine Arc 2', type: 'path', d: 'M 320 180 Q 350 140 380 180', isDetailLine: true },
      { id: 'spine_arc3', name: 'Spine Arc 3', type: 'path', d: 'M 170 360 Q 200 320 230 360', isDetailLine: true },
      { id: 'spine_arc4', name: 'Spine Arc 4', type: 'path', d: 'M 370 360 Q 400 320 430 360', isDetailLine: true },
      // Cute Round Face & Tummy
      { id: 'body_tummy', name: 'Tummy & Face', type: 'ellipse', cx: 300, cy: 370, rx: 110, ry: 130 },
      // Ears
      { id: 'ear_l', name: 'Left Round Ear', type: 'circle', cx: 215, cy: 260, r: 24 },
      { id: 'ear_r', name: 'Right Round Ear', type: 'circle', cx: 385, cy: 260, r: 24 },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'circle', cx: 215, cy: 260, r: 14 },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'circle', cx: 385, cy: 260, r: 14 },
      // Tiny Paws
      { id: 'paw_fl', name: 'Front Left Paw', type: 'ellipse', cx: 240, cy: 420, rx: 18, ry: 14 },
      { id: 'paw_fr', name: 'Front Right Paw', type: 'ellipse', cx: 360, cy: 420, rx: 18, ry: 14 },
      { id: 'foot_l', name: 'Back Left Foot', type: 'ellipse', cx: 220, cy: 520, rx: 25, ry: 16 },
      { id: 'foot_r', name: 'Back Right Foot', type: 'ellipse', cx: 380, cy: 520, rx: 25, ry: 16 },
      // Cheeks
      { id: 'cheek_l', name: 'Left Cheek', type: 'circle', cx: 240, cy: 330, r: 14 },
      { id: 'cheek_r', name: 'Right Cheek', type: 'circle', cx: 360, cy: 330, r: 14 },
      // Big Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 255, cy: 290, r: 15, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 251, cy: 286, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 345, cy: 290, r: 15, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 341, cy: 286, r: 5, defaultFill: '#ffffff' },
      // Pointed Snout & Button Nose
      { id: 'snout', name: 'Snout', type: 'ellipse', cx: 300, cy: 330, rx: 34, ry: 24 },
      { id: 'nose', name: 'Button Nose', type: 'circle', cx: 300, cy: 318, r: 9, isBlackFill: true },
      { id: 'smile', name: 'Smile', type: 'path', d: 'M 288 340 Q 300 350 312 340', isDetailLine: true }
    ]
  }
];

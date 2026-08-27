import { AnimalDefinition } from '../types';

export const WILD_ANIMALS: AnimalDefinition[] = [
  {
    id: 'lion',
    name: 'LION',
    pageNumber: 4,
    category: 'Safari',
    description: 'The King of the Jungle with a fluffy mane and a big warm smile.',
    funFact: 'A lion’s roar can be heard from 8 kilometres (5 miles) away!',
    sound: 'ROAR!',
    svgPaths: [
      // Tail
      { id: 'tail', name: 'Tail', type: 'path', d: 'M 440 460 Q 520 440 510 370 Q 500 350 490 355' },
      { id: 'tail_tip', name: 'Tail Fluff', type: 'path', d: 'M 490 355 C 520 340 540 370 510 395 C 490 400 480 370 490 355' },
      // Back legs
      { id: 'leg_bl', name: 'Back Left Leg', type: 'path', d: 'M 190 480 Q 170 540 180 570 Q 210 580 230 570 Q 240 530 230 480 Z' },
      { id: 'leg_br', name: 'Back Right Leg', type: 'path', d: 'M 370 480 Q 360 530 370 570 Q 390 580 420 570 Q 430 540 410 480 Z' },
      // Body
      { id: 'body', name: 'Body', type: 'path', d: 'M 210 360 Q 200 480 230 540 Q 300 560 370 540 Q 400 480 390 360 Z' },
      { id: 'belly', name: 'Tummy', type: 'path', d: 'M 250 400 Q 240 510 300 525 Q 360 510 350 400 Z' },
      // Front legs
      { id: 'leg_fl', name: 'Front Left Leg', type: 'path', d: 'M 230 430 L 230 565 Q 255 580 275 565 L 275 430 Z' },
      { id: 'leg_fr', name: 'Front Right Leg', type: 'path', d: 'M 325 430 L 325 565 Q 345 580 370 565 L 370 430 Z' },
      // Paws details
      { id: 'paw_fl_c1', name: 'Left Paw Toe 1', type: 'path', d: 'M 245 550 L 245 565', isDetailLine: true },
      { id: 'paw_fl_c2', name: 'Left Paw Toe 2', type: 'path', d: 'M 260 550 L 260 565', isDetailLine: true },
      { id: 'paw_fr_c1', name: 'Right Paw Toe 1', type: 'path', d: 'M 340 550 L 340 565', isDetailLine: true },
      { id: 'paw_fr_c2', name: 'Right Paw Toe 2', type: 'path', d: 'M 355 550 L 355 565', isDetailLine: true },
      // Mane (Big Fluffy Lion Mane)
      { id: 'mane', name: 'Lion Mane', type: 'path', d: 'M 300 70 C 350 70 380 90 410 110 C 445 130 475 165 480 210 C 485 255 470 295 450 330 C 430 365 395 390 355 405 C 320 415 280 415 245 405 C 205 390 170 365 150 330 C 130 295 115 255 120 210 C 125 165 155 130 190 110 C 220 90 250 70 300 70 Z' },
      // Ears
      { id: 'ear_l', name: 'Left Ear', type: 'path', d: 'M 195 145 C 165 140 160 190 190 200 Z' },
      { id: 'ear_r', name: 'Right Ear', type: 'path', d: 'M 405 145 C 435 140 440 190 410 200 Z' },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'path', d: 'M 190 155 C 175 155 175 185 192 190 Z' },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'path', d: 'M 410 155 C 425 155 425 185 408 190 Z' },
      // Head
      { id: 'head', name: 'Face', type: 'circle', cx: 300, cy: 250, r: 110 },
      // Cheeks
      { id: 'cheek_l', name: 'Left Cheek', type: 'circle', cx: 245, cy: 285, r: 16 },
      { id: 'cheek_r', name: 'Right Cheek', type: 'circle', cx: 355, cy: 285, r: 16 },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 255, cy: 225, r: 18, isBlackFill: true },
      { id: 'eye_l_sparkle', name: 'Sparkle Left', type: 'circle', cx: 250, cy: 220, r: 6, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 345, cy: 225, r: 18, isBlackFill: true },
      { id: 'eye_r_sparkle', name: 'Sparkle Right', type: 'circle', cx: 340, cy: 220, r: 6, defaultFill: '#ffffff' },
      // Snout & Nose
      { id: 'snout', name: 'Muzzle', type: 'ellipse', cx: 300, cy: 280, rx: 42, ry: 30 },
      { id: 'nose', name: 'Nose', type: 'path', d: 'M 285 265 Q 300 258 315 265 Q 300 285 285 265 Z', isBlackFill: true },
      { id: 'mouth', name: 'Smile', type: 'path', d: 'M 300 278 L 300 290 Q 285 302 275 292 M 300 290 Q 315 302 325 292', isDetailLine: true },
      // Whiskers
      { id: 'whiskers_l1', name: 'Left Whisker 1', type: 'path', d: 'M 260 278 L 220 272', isDetailLine: true },
      { id: 'whiskers_l2', name: 'Left Whisker 2', type: 'path', d: 'M 260 288 L 215 292', isDetailLine: true },
      { id: 'whiskers_r1', name: 'Right Whisker 1', type: 'path', d: 'M 340 278 L 380 272', isDetailLine: true },
      { id: 'whiskers_r2', name: 'Right Whisker 2', type: 'path', d: 'M 340 288 L 385 292', isDetailLine: true }
    ]
  },
  {
    id: 'elephant',
    name: 'ELEPHANT',
    pageNumber: 5,
    category: 'Safari',
    description: 'A gentle giant with big floppy ears and a happy curly trunk.',
    funFact: 'Elephants can recognize themselves in a mirror, just like humans!',
    sound: 'PAWOO!',
    svgPaths: [
      // Tail
      { id: 'tail', name: 'Tail', type: 'path', d: 'M 440 440 Q 480 470 470 510' },
      { id: 'tail_tip', name: 'Tail Hair', type: 'path', d: 'M 470 510 Q 465 530 475 535 Q 480 520 470 510' },
      // Big Ears Behind Head
      { id: 'ear_l', name: 'Left Ear', type: 'path', d: 'M 220 180 C 110 160 80 280 130 360 C 160 410 210 390 225 350 Z' },
      { id: 'ear_r', name: 'Right Ear', type: 'path', d: 'M 380 180 C 490 160 520 280 470 360 C 440 410 390 390 375 350 Z' },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'path', d: 'M 205 205 C 135 190 115 280 150 340 C 170 375 200 360 210 330 Z' },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'path', d: 'M 395 205 C 465 190 485 280 450 340 C 430 375 400 360 390 330 Z' },
      // Body
      { id: 'body', name: 'Body', type: 'path', d: 'M 200 320 C 170 420 180 520 220 550 L 380 550 C 420 520 430 420 400 320 Z' },
      { id: 'belly', name: 'Tummy', type: 'path', d: 'M 240 370 Q 230 510 300 520 Q 370 510 360 370 Z' },
      // Chunky Legs
      { id: 'leg_fl', name: 'Front Left Leg', type: 'path', d: 'M 210 440 L 210 565 Q 240 580 265 565 L 265 440 Z' },
      { id: 'leg_fr', name: 'Front Right Leg', type: 'path', d: 'M 335 440 L 335 565 Q 360 580 390 565 L 390 440 Z' },
      // Toenails
      { id: 'toes_l1', name: 'Toe L1', type: 'path', d: 'M 218 565 Q 225 550 232 565', isDetailLine: true },
      { id: 'toes_l2', name: 'Toe L2', type: 'path', d: 'M 242 565 Q 250 550 258 565', isDetailLine: true },
      { id: 'toes_r1', name: 'Toe R1', type: 'path', d: 'M 342 565 Q 350 550 358 565', isDetailLine: true },
      { id: 'toes_r2', name: 'Toe R2', type: 'path', d: 'M 368 565 Q 375 550 382 565', isDetailLine: true },
      // Head
      { id: 'head', name: 'Head', type: 'ellipse', cx: 300, cy: 230, rx: 105, ry: 95 },
      // Tusks
      { id: 'tusk_l', name: 'Left Tusk', type: 'path', d: 'M 245 285 Q 220 310 225 335 Q 240 330 255 295 Z' },
      { id: 'tusk_r', name: 'Right Tusk', type: 'path', d: 'M 355 285 Q 380 310 375 335 Q 360 330 345 295 Z' },
      // Trunk (Curling upward happily!)
      { id: 'trunk', name: 'Trunk', type: 'path', d: 'M 275 270 Q 270 370 310 390 Q 350 400 365 370 Q 375 340 350 330 Q 330 330 330 355 Q 340 370 325 370 Q 295 360 295 270 Z' },
      // Trunk rings
      { id: 'trunk_r1', name: 'Trunk Ring 1', type: 'path', d: 'M 278 300 Q 288 305 298 300', isDetailLine: true },
      { id: 'trunk_r2', name: 'Trunk Ring 2', type: 'path', d: 'M 280 330 Q 295 335 305 330', isDetailLine: true },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 250, cy: 210, r: 16, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 246, cy: 206, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 350, cy: 210, r: 16, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 346, cy: 206, r: 5, defaultFill: '#ffffff' },
      // Cheeks
      { id: 'cheek_l', name: 'Left Cheek', type: 'circle', cx: 235, cy: 245, r: 14 },
      { id: 'cheek_r', name: 'Right Cheek', type: 'circle', cx: 365, cy: 245, r: 14 }
    ]
  },
  {
    id: 'tiger',
    name: 'TIGER',
    pageNumber: 6,
    category: 'Safari',
    description: 'A playful tiger cub with bold stripes and cheerful round ears.',
    funFact: 'No two tigers ever have the exact same stripe pattern!',
    sound: 'GRRR!',
    svgPaths: [
      // Tail with stripes
      { id: 'tail', name: 'Tail', type: 'path', d: 'M 430 450 Q 530 410 500 330 Q 480 300 460 310 Q 480 340 440 380 Q 410 400 410 430 Z' },
      { id: 'tail_s1', name: 'Tail Stripe 1', type: 'path', d: 'M 470 330 L 490 340', isDetailLine: true },
      { id: 'tail_s2', name: 'Tail Stripe 2', type: 'path', d: 'M 445 375 L 465 385', isDetailLine: true },
      // Body
      { id: 'body', name: 'Body', type: 'path', d: 'M 210 350 Q 190 480 230 545 Q 300 565 370 545 Q 410 480 390 350 Z' },
      { id: 'belly', name: 'Tummy', type: 'path', d: 'M 250 390 Q 240 500 300 520 Q 360 500 350 390 Z' },
      // Body stripes
      { id: 'body_s1', name: 'Body Stripe L1', type: 'path', d: 'M 200 420 L 235 435', isDetailLine: true },
      { id: 'body_s2', name: 'Body Stripe L2', type: 'path', d: 'M 205 470 L 235 480', isDetailLine: true },
      { id: 'body_s3', name: 'Body Stripe R1', type: 'path', d: 'M 400 420 L 365 435', isDetailLine: true },
      { id: 'body_s4', name: 'Body Stripe R2', type: 'path', d: 'M 395 470 L 365 480', isDetailLine: true },
      // Legs
      { id: 'leg_fl', name: 'Front Left Leg', type: 'path', d: 'M 230 430 L 230 565 Q 255 580 275 565 L 275 430 Z' },
      { id: 'leg_fr', name: 'Front Right Leg', type: 'path', d: 'M 325 430 L 325 565 Q 345 580 370 565 L 370 430 Z' },
      // Ears
      { id: 'ear_l', name: 'Left Ear', type: 'circle', cx: 215, cy: 155, r: 40 },
      { id: 'ear_r', name: 'Right Ear', type: 'circle', cx: 385, cy: 155, r: 40 },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'circle', cx: 215, cy: 155, r: 24 },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'circle', cx: 385, cy: 155, r: 24 },
      // Head
      { id: 'head', name: 'Head', type: 'ellipse', cx: 300, cy: 240, rx: 115, ry: 95 },
      // Forehead & Cheek stripes
      { id: 'head_s1', name: 'Head Stripe Center', type: 'path', d: 'M 300 150 L 300 185', isDetailLine: true },
      { id: 'head_s2', name: 'Head Stripe Left', type: 'path', d: 'M 275 160 L 285 180', isDetailLine: true },
      { id: 'head_s3', name: 'Head Stripe Right', type: 'path', d: 'M 325 160 L 315 180', isDetailLine: true },
      { id: 'cheek_s1', name: 'Cheek Stripe L1', type: 'path', d: 'M 195 235 L 230 240', isDetailLine: true },
      { id: 'cheek_s2', name: 'Cheek Stripe L2', type: 'path', d: 'M 200 260 L 235 260', isDetailLine: true },
      { id: 'cheek_s3', name: 'Cheek Stripe R1', type: 'path', d: 'M 405 235 L 370 240', isDetailLine: true },
      { id: 'cheek_s4', name: 'Cheek Stripe R2', type: 'path', d: 'M 400 260 L 365 260', isDetailLine: true },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 255, cy: 220, r: 17, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 250, cy: 215, r: 6, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 345, cy: 220, r: 17, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 340, cy: 215, r: 6, defaultFill: '#ffffff' },
      // Snout
      { id: 'snout', name: 'Snout', type: 'ellipse', cx: 300, cy: 275, rx: 42, ry: 28 },
      { id: 'nose', name: 'Nose', type: 'path', d: 'M 285 260 Q 300 252 315 260 Q 300 280 285 260 Z', isBlackFill: true },
      { id: 'mouth', name: 'Mouth', type: 'path', d: 'M 300 274 L 300 286 Q 285 298 275 288 M 300 286 Q 315 298 325 288', isDetailLine: true }
    ]
  },
  {
    id: 'bear',
    name: 'BEAR',
    pageNumber: 7,
    category: 'Forest',
    description: 'A cozy, cuddly brown bear with round ears and a big huggable tummy.',
    funFact: 'Bears have an incredible sense of smell, 7 times better than a bloodhound!',
    sound: 'GROWL!',
    svgPaths: [
      // Ears
      { id: 'ear_l', name: 'Left Ear', type: 'circle', cx: 210, cy: 140, r: 42 },
      { id: 'ear_r', name: 'Right Ear', type: 'circle', cx: 390, cy: 140, r: 42 },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'circle', cx: 210, cy: 140, r: 24 },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'circle', cx: 390, cy: 140, r: 24 },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 430, rx: 125, ry: 135 },
      { id: 'belly', name: 'Tummy Patch', type: 'ellipse', cx: 300, cy: 435, rx: 78, ry: 90 },
      // Legs
      { id: 'leg_l', name: 'Left Foot', type: 'ellipse', cx: 220, cy: 550, rx: 45, ry: 30 },
      { id: 'leg_r', name: 'Right Foot', type: 'ellipse', cx: 380, cy: 550, rx: 45, ry: 30 },
      { id: 'paw_pad_l', name: 'Left Paw Pad', type: 'circle', cx: 220, cy: 550, r: 18 },
      { id: 'paw_pad_r', name: 'Right Paw Pad', type: 'circle', cx: 380, cy: 550, r: 18 },
      // Paws / Arms
      { id: 'arm_l', name: 'Left Arm', type: 'path', d: 'M 190 350 Q 150 410 180 450 Q 210 460 220 420 Z' },
      { id: 'arm_r', name: 'Right Arm', type: 'path', d: 'M 410 350 Q 450 410 420 450 Q 390 460 380 420 Z' },
      // Head
      { id: 'head', name: 'Head', type: 'circle', cx: 300, cy: 230, r: 105 },
      // Cheeks
      { id: 'cheek_l', name: 'Left Cheek', type: 'circle', cx: 240, cy: 260, r: 15 },
      { id: 'cheek_r', name: 'Right Cheek', type: 'circle', cx: 360, cy: 260, r: 15 },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 255, cy: 205, r: 16, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 250, cy: 200, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 345, cy: 205, r: 16, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 340, cy: 200, r: 5, defaultFill: '#ffffff' },
      // Snout
      { id: 'snout', name: 'Muzzle', type: 'ellipse', cx: 300, cy: 260, rx: 46, ry: 34 },
      { id: 'nose', name: 'Nose', type: 'ellipse', cx: 300, cy: 245, rx: 18, ry: 13, isBlackFill: true },
      { id: 'mouth', name: 'Smile', type: 'path', d: 'M 300 258 L 300 272 Q 285 285 272 274 M 300 272 Q 315 285 328 274', isDetailLine: true }
    ]
  },
  {
    id: 'giraffe',
    name: 'GIRAFFE',
    pageNumber: 10,
    category: 'Safari',
    description: 'A tall, friendly giraffe with cute little horns and gentle spots.',
    funFact: 'Giraffes only need between 10 to 30 minutes of sleep each day!',
    sound: 'HUMMM!',
    svgPaths: [
      // Horns (Ossicones)
      { id: 'horn_l_stick', name: 'Left Horn Stem', type: 'rect', x: 262, y: 70, width: 12, height: 35 },
      { id: 'horn_l_top', name: 'Left Horn Ball', type: 'circle', cx: 268, cy: 68, r: 12 },
      { id: 'horn_r_stick', name: 'Right Horn Stem', type: 'rect', x: 326, y: 70, width: 12, height: 35 },
      { id: 'horn_r_top', name: 'Right Horn Ball', type: 'circle', cx: 332, cy: 68, r: 12 },
      // Ears
      { id: 'ear_l', name: 'Left Ear', type: 'path', d: 'M 250 115 C 200 90 190 145 240 145 Z' },
      { id: 'ear_r', name: 'Right Ear', type: 'path', d: 'M 350 115 C 400 90 410 145 360 145 Z' },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'path', d: 'M 240 120 C 208 105 205 138 235 138 Z' },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'path', d: 'M 360 120 C 392 105 395 138 365 138 Z' },
      // Tail
      { id: 'tail', name: 'Tail', type: 'path', d: 'M 380 470 Q 420 500 410 540' },
      { id: 'tail_tip', name: 'Tail Tassel', type: 'path', d: 'M 410 540 Q 405 565 420 565 Q 425 545 410 540' },
      // Tall Neck
      { id: 'neck', name: 'Tall Neck', type: 'path', d: 'M 270 190 L 255 420 L 345 420 L 330 190 Z' },
      // Mane on neck
      { id: 'mane', name: 'Mane', type: 'path', d: 'M 330 190 Q 355 230 336 260 Q 360 290 340 330 Q 360 370 345 420', isDetailLine: true },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 460, rx: 95, ry: 75 },
      // Spots on neck and body
      { id: 'spot_1', name: 'Neck Spot 1', type: 'circle', cx: 290, cy: 230, r: 14 },
      { id: 'spot_2', name: 'Neck Spot 2', type: 'circle', cx: 315, cy: 280, r: 16 },
      { id: 'spot_3', name: 'Neck Spot 3', type: 'circle', cx: 285, cy: 340, r: 15 },
      { id: 'spot_4', name: 'Body Spot 1', type: 'circle', cx: 260, cy: 450, r: 18 },
      { id: 'spot_5', name: 'Body Spot 2', type: 'circle', cx: 335, cy: 460, r: 20 },
      // Legs
      { id: 'leg_fl', name: 'Front Left Leg', type: 'rect', x: 260, y: 490, width: 22, height: 85, rx: 6 },
      { id: 'leg_fr', name: 'Front Right Leg', type: 'rect', x: 318, y: 490, width: 22, height: 85, rx: 6 },
      { id: 'hoof_l', name: 'Left Hoof', type: 'rect', x: 260, y: 555, width: 22, height: 20, rx: 3, isBlackFill: true },
      { id: 'hoof_r', name: 'Right Hoof', type: 'rect', x: 318, y: 555, width: 22, height: 20, rx: 3, isBlackFill: true },
      // Head
      { id: 'head', name: 'Head', type: 'ellipse', cx: 300, cy: 145, rx: 55, ry: 50 },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 275, cy: 130, r: 14, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 271, cy: 126, r: 4, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 325, cy: 130, r: 14, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 321, cy: 126, r: 4, defaultFill: '#ffffff' },
      // Muzzle
      { id: 'snout', name: 'Muzzle', type: 'ellipse', cx: 300, cy: 165, rx: 36, ry: 24 },
      { id: 'nostril_l', name: 'Nostril Left', type: 'circle', cx: 290, cy: 160, r: 4, isBlackFill: true },
      { id: 'nostril_r', name: 'Nostril Right', type: 'circle', cx: 310, cy: 160, r: 4, isBlackFill: true },
      { id: 'smile', name: 'Smile', type: 'path', d: 'M 288 175 Q 300 185 312 175', isDetailLine: true }
    ]
  },
  {
    id: 'zebra',
    name: 'ZEBRA',
    pageNumber: 11,
    category: 'Safari',
    description: 'A cheerful zebra with bold black-and-white stripes and a playful mane.',
    funFact: 'Zebras can run up to 65 km/h (40 mph) to escape predators!',
    sound: 'NEIGH!',
    svgPaths: [
      // Mane on top
      { id: 'mane_top', name: 'Top Mane Tuft', type: 'path', d: 'M 280 100 Q 300 65 320 100 Z' },
      // Ears
      { id: 'ear_l', name: 'Left Ear', type: 'path', d: 'M 245 130 C 210 90 230 160 260 160 Z' },
      { id: 'ear_r', name: 'Right Ear', type: 'path', d: 'M 355 130 C 390 90 370 160 340 160 Z' },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'path', d: 'M 248 135 C 228 110 240 152 258 152 Z' },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'path', d: 'M 352 135 C 372 110 360 152 342 152 Z' },
      // Tail
      { id: 'tail', name: 'Tail', type: 'path', d: 'M 400 450 Q 450 480 440 530' },
      { id: 'tail_tip', name: 'Tail Brush', type: 'path', d: 'M 440 530 Q 430 560 450 560 Q 455 540 440 530', isBlackFill: true },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 440, rx: 115, ry: 100 },
      // Zebra Body Stripes
      { id: 'body_stripe_1', name: 'Body Stripe 1', type: 'path', d: 'M 230 380 Q 255 420 235 460', isDetailLine: true },
      { id: 'body_stripe_2', name: 'Body Stripe 2', type: 'path', d: 'M 270 360 Q 285 415 270 470', isDetailLine: true },
      { id: 'body_stripe_3', name: 'Body Stripe 3', type: 'path', d: 'M 330 360 Q 315 415 330 470', isDetailLine: true },
      { id: 'body_stripe_4', name: 'Body Stripe 4', type: 'path', d: 'M 370 380 Q 345 420 365 460', isDetailLine: true },
      // Legs
      { id: 'leg_fl', name: 'Front Left Leg', type: 'rect', x: 245, y: 460, width: 26, height: 110, rx: 6 },
      { id: 'leg_fr', name: 'Front Right Leg', type: 'rect', x: 329, y: 460, width: 26, height: 110, rx: 6 },
      { id: 'hoof_l', name: 'Left Hoof', type: 'rect', x: 245, y: 545, width: 26, height: 25, rx: 4, isBlackFill: true },
      { id: 'hoof_r', name: 'Right Hoof', type: 'rect', x: 329, y: 545, width: 26, height: 25, rx: 4, isBlackFill: true },
      // Neck
      { id: 'neck', name: 'Neck', type: 'path', d: 'M 260 250 L 250 370 L 350 370 L 340 250 Z' },
      { id: 'neck_stripe_1', name: 'Neck Stripe 1', type: 'path', d: 'M 255 285 L 295 295', isDetailLine: true },
      { id: 'neck_stripe_2', name: 'Neck Stripe 2', type: 'path', d: 'M 345 285 L 305 295', isDetailLine: true },
      { id: 'neck_stripe_3', name: 'Neck Stripe 3', type: 'path', d: 'M 252 330 L 295 340', isDetailLine: true },
      { id: 'neck_stripe_4', name: 'Neck Stripe 4', type: 'path', d: 'M 348 330 L 305 340', isDetailLine: true },
      // Head
      { id: 'head', name: 'Head', type: 'ellipse', cx: 300, cy: 200, rx: 80, ry: 70 },
      // Head stripes
      { id: 'head_stripe_1', name: 'Head Stripe Center', type: 'path', d: 'M 300 135 L 300 170', isDetailLine: true },
      { id: 'head_stripe_2', name: 'Head Stripe Left', type: 'path', d: 'M 255 175 L 280 185', isDetailLine: true },
      { id: 'head_stripe_3', name: 'Head Stripe Right', type: 'path', d: 'M 345 175 L 320 185', isDetailLine: true },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 260, cy: 190, r: 15, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 256, cy: 186, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 340, cy: 190, r: 15, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 336, cy: 186, r: 5, defaultFill: '#ffffff' },
      // Muzzle / Snout
      { id: 'snout', name: 'Muzzle', type: 'ellipse', cx: 300, cy: 235, rx: 42, ry: 26 },
      { id: 'snout_patch', name: 'Dark Muzzle Tip', type: 'ellipse', cx: 300, cy: 242, rx: 32, ry: 18, isBlackFill: true },
      { id: 'nostril_l', name: 'Nostril Left', type: 'circle', cx: 290, cy: 238, r: 3, defaultFill: '#ffffff' },
      { id: 'nostril_r', name: 'Nostril Right', type: 'circle', cx: 310, cy: 238, r: 3, defaultFill: '#ffffff' },
      { id: 'smile', name: 'Smile', type: 'path', d: 'M 292 250 Q 300 256 308 250', isDetailLine: true }
    ]
  },
  {
    id: 'hippopotamus',
    name: 'HIPPOPOTAMUS',
    pageNumber: 26,
    category: 'Safari',
    description: 'A cute, chubby hippo with tiny round ears and a wide happy snout.',
    funFact: 'Hippos can hold their breath underwater for up to 5 minutes!',
    sound: 'HONK!',
    svgPaths: [
      // Ears
      { id: 'ear_l', name: 'Left Ear', type: 'circle', cx: 220, cy: 145, r: 28 },
      { id: 'ear_r', name: 'Right Ear', type: 'circle', cx: 380, cy: 145, r: 28 },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'circle', cx: 220, cy: 145, r: 16 },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'circle', cx: 380, cy: 145, r: 16 },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 440, rx: 140, ry: 125 },
      { id: 'belly', name: 'Tummy', type: 'ellipse', cx: 300, cy: 460, rx: 90, ry: 85 },
      // Stubby Legs
      { id: 'leg_l', name: 'Left Leg', type: 'path', d: 'M 200 480 L 200 565 Q 230 580 255 565 L 255 480 Z' },
      { id: 'leg_r', name: 'Right Leg', type: 'path', d: 'M 345 480 L 345 565 Q 370 580 400 565 L 400 480 Z' },
      // Toenails
      { id: 'toe_l1', name: 'Toe L1', type: 'circle', cx: 215, cy: 562, r: 7 },
      { id: 'toe_l2', name: 'Toe L2', type: 'circle', cx: 240, cy: 562, r: 7 },
      { id: 'toe_r1', name: 'Toe R1', type: 'circle', cx: 360, cy: 562, r: 7 },
      { id: 'toe_r2', name: 'Toe R2', type: 'circle', cx: 385, cy: 562, r: 7 },
      // Head
      { id: 'head', name: 'Head', type: 'ellipse', cx: 300, cy: 220, rx: 110, ry: 85 },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 250, cy: 190, r: 17, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 245, cy: 185, r: 6, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 350, cy: 190, r: 17, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 345, cy: 185, r: 6, defaultFill: '#ffffff' },
      // Giant Friendly Snout
      { id: 'snout', name: 'Giant Snout', type: 'path', d: 'M 185 260 C 185 230 415 230 415 260 C 425 320 375 350 300 350 C 225 350 175 320 185 260 Z' },
      // Big Nostrils
      { id: 'nostril_l', name: 'Nostril Left', type: 'ellipse', cx: 260, cy: 275, rx: 16, ry: 20, isBlackFill: true },
      { id: 'nostril_r', name: 'Nostril Right', type: 'ellipse', cx: 340, cy: 275, rx: 16, ry: 20, isBlackFill: true },
      // Big Smile & Cute Teeth
      { id: 'smile', name: 'Big Smile', type: 'path', d: 'M 240 315 Q 300 340 360 315', isDetailLine: true },
      { id: 'tooth_l', name: 'Little Tooth Left', type: 'rect', x: 265, y: 310, width: 14, height: 14, rx: 3 },
      { id: 'tooth_r', name: 'Little Tooth Right', type: 'rect', x: 321, y: 310, width: 14, height: 14, rx: 3 }
    ]
  },
  {
    id: 'rhinoceros',
    name: 'RHINOCEROS',
    pageNumber: 27,
    category: 'Safari',
    description: 'A strong and friendly rhino with cute horns and sturdy legs.',
    funFact: 'A rhino’s horn is made of keratin, the same material as our hair and fingernails!',
    sound: 'SNORT!',
    svgPaths: [
      // Ears
      { id: 'ear_l', name: 'Left Ear', type: 'path', d: 'M 220 140 C 190 100 205 170 235 170 Z' },
      { id: 'ear_r', name: 'Right Ear', type: 'path', d: 'M 380 140 C 410 100 395 170 365 170 Z' },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'path', d: 'M 222 145 C 205 118 215 162 232 162 Z' },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'path', d: 'M 378 145 C 395 118 385 162 368 162 Z' },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 440, rx: 135, ry: 120 },
      { id: 'belly', name: 'Tummy', type: 'ellipse', cx: 300, cy: 450, rx: 85, ry: 80 },
      // Armor fold lines
      { id: 'fold_1', name: 'Shoulder Fold', type: 'path', d: 'M 200 400 Q 230 460 205 520', isDetailLine: true },
      { id: 'fold_2', name: 'Hip Fold', type: 'path', d: 'M 400 400 Q 370 460 395 520', isDetailLine: true },
      // Legs
      { id: 'leg_l', name: 'Left Leg', type: 'path', d: 'M 210 470 L 210 565 Q 240 580 265 565 L 265 470 Z' },
      { id: 'leg_r', name: 'Right Leg', type: 'path', d: 'M 335 470 L 335 565 Q 360 580 390 565 L 390 470 Z' },
      // Toenails
      { id: 'toe_l1', name: 'Toe L1', type: 'circle', cx: 225, cy: 562, r: 7 },
      { id: 'toe_l2', name: 'Toe L2', type: 'circle', cx: 250, cy: 562, r: 7 },
      { id: 'toe_r1', name: 'Toe R1', type: 'circle', cx: 350, cy: 562, r: 7 },
      { id: 'toe_r2', name: 'Toe R2', type: 'circle', cx: 375, cy: 562, r: 7 },
      // Head
      { id: 'head', name: 'Head', type: 'circle', cx: 300, cy: 230, r: 100 },
      // Snout
      { id: 'snout', name: 'Snout', type: 'ellipse', cx: 300, cy: 280, rx: 65, ry: 45 },
      // Horns
      { id: 'horn_front', name: 'Front Main Horn', type: 'path', d: 'M 285 270 Q 300 170 315 270 Z' },
      { id: 'horn_back', name: 'Back Small Horn', type: 'path', d: 'M 290 220 Q 300 175 310 220 Z' },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 240, cy: 220, r: 15, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 236, cy: 216, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 360, cy: 220, r: 15, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 356, cy: 216, r: 5, defaultFill: '#ffffff' },
      // Nostrils & Smile
      { id: 'nostril_l', name: 'Left Nostril', type: 'circle', cx: 270, cy: 295, r: 5, isBlackFill: true },
      { id: 'nostril_r', name: 'Right Nostril', type: 'circle', cx: 330, cy: 295, r: 5, isBlackFill: true },
      { id: 'smile', name: 'Smile', type: 'path', d: 'M 280 310 Q 300 322 320 310', isDetailLine: true }
    ]
  }
];

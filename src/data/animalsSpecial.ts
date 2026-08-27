import { AnimalDefinition } from '../types';

export const SPECIAL_ANIMALS: AnimalDefinition[] = [
  {
    id: 'turtle',
    name: 'TURTLE',
    pageNumber: 22,
    category: 'Wild',
    description: 'A happy, slow-and-steady sea turtle with a beautiful patterned shell.',
    funFact: 'Turtles have been living on planet Earth for over 200 million years!',
    sound: 'SPLASH!',
    svgPaths: [
      // Tail
      { id: 'tail', name: 'Little Tail', type: 'polygon', points: '290,520 310,520 300,555' },
      // Flippers / Legs
      { id: 'flipper_fl', name: 'Front Left Flipper', type: 'path', d: 'M 200 300 C 110 320 120 400 180 390 C 205 385 220 350 215 320 Z' },
      { id: 'flipper_fr', name: 'Front Right Flipper', type: 'path', d: 'M 400 300 C 490 320 480 400 420 390 C 395 385 380 350 385 320 Z' },
      { id: 'flipper_bl', name: 'Back Left Flipper', type: 'path', d: 'M 210 470 C 140 490 160 550 210 535 C 230 530 235 495 225 470 Z' },
      { id: 'flipper_br', name: 'Back Right Flipper', type: 'path', d: 'M 390 470 C 460 490 440 550 390 535 C 370 530 365 495 375 470 Z' },
      // Shell Rim
      { id: 'shell_rim', name: 'Shell Rim', type: 'ellipse', cx: 300, cy: 395, rx: 135, ry: 130 },
      // Shell Dome
      { id: 'shell_dome', name: 'Shell Dome', type: 'ellipse', cx: 300, cy: 395, rx: 115, ry: 110 },
      // Shell Hexagon Segments
      { id: 'hex_center', name: 'Center Shell Plate', type: 'polygon', points: '300,340 335,365 335,415 300,440 265,415 265,365' },
      { id: 'shell_line_top', name: 'Top Plate Line', type: 'path', d: 'M 300 340 L 300 290', isDetailLine: true },
      { id: 'shell_line_bot', name: 'Bottom Plate Line', type: 'path', d: 'M 300 440 L 300 500', isDetailLine: true },
      { id: 'shell_line_tl', name: 'Top Left Line', type: 'path', d: 'M 265 365 L 195 340', isDetailLine: true },
      { id: 'shell_line_tr', name: 'Top Right Line', type: 'path', d: 'M 335 365 L 405 340', isDetailLine: true },
      { id: 'shell_line_bl', name: 'Bottom Left Line', type: 'path', d: 'M 265 415 L 195 445', isDetailLine: true },
      { id: 'shell_line_br', name: 'Bottom Right Line', type: 'path', d: 'M 335 415 L 405 445', isDetailLine: true },
      // Head
      { id: 'head', name: 'Head', type: 'ellipse', cx: 300, cy: 200, rx: 65, ry: 75 },
      // Cheeks
      { id: 'cheek_l', name: 'Left Cheek', type: 'circle', cx: 250, cy: 220, r: 12 },
      { id: 'cheek_r', name: 'Right Cheek', type: 'circle', cx: 350, cy: 220, r: 12 },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 265, cy: 185, r: 14, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 261, cy: 181, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 335, cy: 185, r: 14, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 331, cy: 181, r: 5, defaultFill: '#ffffff' },
      // Smile
      { id: 'smile', name: 'Happy Smile', type: 'path', d: 'M 280 230 Q 300 248 320 230', isDetailLine: true }
    ]
  },
  {
    id: 'crocodile',
    name: 'CROCODILE',
    pageNumber: 23,
    category: 'Wild',
    description: 'A cheerful, smiling croc with scaly ridges along its back and a friendly wave.',
    funFact: 'Crocodiles can replace each of their 80 teeth up to 50 times in their lifetime!',
    sound: 'SNAP!',
    svgPaths: [
      // Scaly Ridges along the back
      { id: 'spikes', name: 'Back Scales', type: 'path', d: 'M 190 350 L 160 370 L 190 390 L 160 410 L 190 430 L 160 450 L 190 470' },
      // Long Tail
      { id: 'tail', name: 'Tail', type: 'path', d: 'M 200 480 C 130 520 180 570 250 560 C 270 540 270 500 240 480 Z' },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 440, rx: 110, ry: 110 },
      { id: 'belly', name: 'Tummy Strips', type: 'ellipse', cx: 300, cy: 450, rx: 65, ry: 70 },
      { id: 'belly_strip_1', name: 'Stripe 1', type: 'path', d: 'M 245 420 L 355 420', isDetailLine: true },
      { id: 'belly_strip_2', name: 'Stripe 2', type: 'path', d: 'M 240 455 L 360 455', isDetailLine: true },
      { id: 'belly_strip_3', name: 'Stripe 3', type: 'path', d: 'M 245 490 L 355 490', isDetailLine: true },
      // Feet
      { id: 'foot_l', name: 'Left Webbed Foot', type: 'path', d: 'M 230 530 L 210 565 Q 240 575 260 560 L 255 530 Z' },
      { id: 'foot_r', name: 'Right Webbed Foot', type: 'path', d: 'M 345 530 L 340 560 Q 360 575 390 565 L 370 530 Z' },
      // Front Claws
      { id: 'arm_l', name: 'Left Arm', type: 'path', d: 'M 200 410 Q 150 430 180 460 Q 210 460 215 425 Z' },
      { id: 'arm_r', name: 'Right Waving Arm', type: 'path', d: 'M 390 410 Q 450 370 440 330 Q 405 340 395 390 Z' },
      // Head
      { id: 'head', name: 'Head', type: 'ellipse', cx: 300, cy: 220, rx: 90, ry: 75 },
      // Raised Eye Bumps
      { id: 'eye_bump_l', name: 'Eye Bump L', type: 'circle', cx: 250, cy: 160, r: 30 },
      { id: 'eye_bump_r', name: 'Eye Bump R', type: 'circle', cx: 350, cy: 160, r: 30 },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 250, cy: 160, r: 16, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 245, cy: 155, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 350, cy: 160, r: 16, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 345, cy: 155, r: 5, defaultFill: '#ffffff' },
      // Long Friendly Snout
      { id: 'snout', name: 'Croc Snout', type: 'path', d: 'M 220 220 C 220 180 380 180 380 220 C 390 280 350 300 300 300 C 250 300 210 280 220 220 Z' },
      { id: 'nostril_l', name: 'Left Nostril', type: 'circle', cx: 275, cy: 225, r: 5, isBlackFill: true },
      { id: 'nostril_r', name: 'Right Nostril', type: 'circle', cx: 325, cy: 225, r: 5, isBlackFill: true },
      // Zigzag Grin Teeth
      { id: 'smile_line', name: 'Smile', type: 'path', d: 'M 235 255 Q 300 290 365 255', isDetailLine: true },
      { id: 'tooth_1', name: 'Tooth 1', type: 'polygon', points: '260,260 270,275 280,260' },
      { id: 'tooth_2', name: 'Tooth 2', type: 'polygon', points: '320,260 330,275 340,260' }
    ]
  },
  {
    id: 'frog',
    name: 'FROG',
    pageNumber: 24,
    category: 'Wild',
    description: 'A cute little green tree frog with giant round eyes and webbed jumping feet.',
    funFact: 'Frogs absorb drinking water directly through their permeable skin!',
    sound: 'RIBBIT!',
    svgPaths: [
      // Big Webbed Jumping Legs (Back)
      { id: 'leg_back_l', name: 'Back Left Jumping Leg', type: 'ellipse', cx: 160, cy: 450, rx: 55, ry: 65 },
      { id: 'leg_back_r', name: 'Back Right Jumping Leg', type: 'ellipse', cx: 440, cy: 450, rx: 55, ry: 65 },
      { id: 'foot_back_l', name: 'Back Left Webbed Foot', type: 'ellipse', cx: 150, cy: 535, rx: 45, ry: 20 },
      { id: 'foot_back_r', name: 'Back Right Webbed Foot', type: 'ellipse', cx: 450, cy: 535, rx: 45, ry: 20 },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 430, rx: 110, ry: 100 },
      { id: 'belly', name: 'Light Tummy', type: 'ellipse', cx: 300, cy: 440, rx: 70, ry: 65 },
      // Front Arms
      { id: 'arm_l', name: 'Front Left Arm', type: 'path', d: 'M 235 440 L 235 550 Q 255 565 270 550 L 270 440 Z' },
      { id: 'arm_r', name: 'Front Right Arm', type: 'path', d: 'M 330 440 L 330 550 Q 345 565 365 550 L 365 440 Z' },
      // Big Head
      { id: 'head', name: 'Head', type: 'ellipse', cx: 300, cy: 270, rx: 115, ry: 85 },
      // Giant Frog Eye Domes on top
      { id: 'eye_dome_l', name: 'Eye Dome Left', type: 'circle', cx: 225, cy: 180, r: 48 },
      { id: 'eye_dome_r', name: 'Eye Dome Right', type: 'circle', cx: 375, cy: 180, r: 48 },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 225, cy: 180, r: 24, isBlackFill: true },
      { id: 'eye_l_sp1', name: 'Left Sparkle Big', type: 'circle', cx: 218, cy: 172, r: 8, defaultFill: '#ffffff' },
      { id: 'eye_l_sp2', name: 'Left Sparkle Small', type: 'circle', cx: 232, cy: 190, r: 4, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 375, cy: 180, r: 24, isBlackFill: true },
      { id: 'eye_r_sp1', name: 'Right Sparkle Big', type: 'circle', cx: 368, cy: 172, r: 8, defaultFill: '#ffffff' },
      { id: 'eye_r_sp2', name: 'Right Sparkle Small', type: 'circle', cx: 382, cy: 190, r: 4, defaultFill: '#ffffff' },
      // Cheeks
      { id: 'cheek_l', name: 'Left Rosy Cheek', type: 'circle', cx: 225, cy: 285, r: 16 },
      { id: 'cheek_r', name: 'Right Rosy Cheek', type: 'circle', cx: 375, cy: 285, r: 16 },
      // Nostrils
      { id: 'nostril_l', name: 'Left Nostril', type: 'circle', cx: 288, cy: 250, r: 4, isBlackFill: true },
      { id: 'nostril_r', name: 'Right Nostril', type: 'circle', cx: 312, cy: 250, r: 4, isBlackFill: true },
      // Huge Grinning Mouth
      { id: 'smile', name: 'Wide Happy Grin', type: 'path', d: 'M 215 285 Q 300 340 385 285', isDetailLine: true }
    ]
  },
  {
    id: 'kangaroo',
    name: 'KANGAROO',
    pageNumber: 25,
    category: 'Australian',
    description: 'A bouncy mother kangaroo with tall ears, a strong tail and a cute joey in her pouch.',
    funFact: 'Kangaroos can leap more than 8 metres (25 feet) in one single giant bounce!',
    sound: 'BOING!',
    svgPaths: [
      // Big Strong Tail
      { id: 'tail', name: 'Strong Tail', type: 'path', d: 'M 380 470 C 510 470 540 550 490 560 C 440 560 410 520 370 490 Z' },
      // Big Long Back Feet
      { id: 'foot_bl', name: 'Back Left Long Foot', type: 'ellipse', cx: 200, cy: 555, rx: 55, ry: 20 },
      { id: 'foot_br', name: 'Back Right Long Foot', type: 'ellipse', cx: 370, cy: 555, rx: 55, ry: 20 },
      // Tall Ears
      { id: 'ear_l', name: 'Left Tall Ear', type: 'ellipse', cx: 230, cy: 110, rx: 25, ry: 75 },
      { id: 'ear_r', name: 'Right Tall Ear', type: 'ellipse', cx: 350, cy: 110, rx: 25, ry: 75 },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'ellipse', cx: 230, cy: 110, rx: 14, ry: 50 },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'ellipse', cx: 350, cy: 110, rx: 14, ry: 50 },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 290, cy: 430, rx: 105, ry: 110 },
      // Kangaroo Pouch
      { id: 'pouch', name: 'Pouch Pocket', type: 'path', d: 'M 230 430 C 230 510 350 510 350 430 Z' },
      // Baby Joey in Pouch!
      { id: 'joey_head', name: 'Joey Head', type: 'circle', cx: 290, cy: 405, r: 30 },
      { id: 'joey_ear_l', name: 'Joey Ear L', type: 'ellipse', cx: 275, cy: 370, rx: 8, ry: 18 },
      { id: 'joey_ear_r', name: 'Joey Ear R', type: 'ellipse', cx: 305, cy: 370, rx: 8, ry: 18 },
      { id: 'joey_eye_l', name: 'Joey Eye L', type: 'circle', cx: 282, cy: 400, r: 4, isBlackFill: true },
      { id: 'joey_eye_r', name: 'Joey Eye R', type: 'circle', cx: 298, cy: 400, r: 4, isBlackFill: true },
      { id: 'joey_nose', name: 'Joey Nose', type: 'circle', cx: 290, cy: 412, r: 3, isBlackFill: true },
      // Little Front Paws
      { id: 'arm_l', name: 'Front Left Paw', type: 'path', d: 'M 215 360 Q 250 380 260 365 Q 240 340 220 340 Z' },
      { id: 'arm_r', name: 'Front Right Paw', type: 'path', d: 'M 365 360 Q 330 380 320 365 Q 340 340 360 340 Z' },
      // Head
      { id: 'head', name: 'Head', type: 'ellipse', cx: 290, cy: 220, rx: 75, ry: 80 },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 255, cy: 195, r: 15, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 251, cy: 191, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 325, cy: 195, r: 15, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 321, cy: 191, r: 5, defaultFill: '#ffffff' },
      // Snout
      { id: 'snout', name: 'Snout', type: 'ellipse', cx: 290, cy: 245, rx: 42, ry: 28 },
      { id: 'nose', name: 'Nose', type: 'path', d: 'M 278 235 Q 290 228 302 235 Q 290 248 278 235 Z', isBlackFill: true },
      { id: 'smile', name: 'Smile', type: 'path', d: 'M 280 255 Q 290 265 300 255', isDetailLine: true }
    ]
  },
  {
    id: 'camel',
    name: 'CAMEL',
    pageNumber: 28,
    category: 'Safari',
    description: 'A cheerful desert camel with two cozy humps and a friendly smiling face.',
    funFact: 'Camels store energy-rich fat in their humps, allowing them to travel for weeks without eating!',
    sound: 'GRUNT!',
    svgPaths: [
      // Tail
      { id: 'tail', name: 'Tail', type: 'path', d: 'M 410 440 Q 460 470 450 510' },
      { id: 'tail_tip', name: 'Tail Tuft', type: 'circle', cx: 450, cy: 515, r: 10, isBlackFill: true },
      // Two Cozy Humps
      { id: 'hump_1', name: 'Front Hump', type: 'path', d: 'M 220 370 Q 250 280 290 370 Z' },
      { id: 'hump_2', name: 'Back Hump', type: 'path', d: 'M 290 370 Q 330 280 370 370 Z' },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 440, rx: 115, ry: 95 },
      // Long Legs & Flat Padded Feet
      { id: 'leg_fl', name: 'Front Left Leg', type: 'rect', x: 245, y: 460, width: 24, height: 110, rx: 6 },
      { id: 'leg_fr', name: 'Front Right Leg', type: 'rect', x: 331, y: 460, width: 24, height: 110, rx: 6 },
      { id: 'foot_l', name: 'Left Padded Foot', type: 'ellipse', cx: 257, cy: 565, rx: 22, ry: 12 },
      { id: 'foot_r', name: 'Right Padded Foot', type: 'ellipse', cx: 343, cy: 565, rx: 22, ry: 12 },
      // Long Curving Neck
      { id: 'neck', name: 'Curved Neck', type: 'path', d: 'M 265 210 L 250 370 L 350 370 L 335 210 Z' },
      // Ears
      { id: 'ear_l', name: 'Left Small Ear', type: 'ellipse', cx: 240, cy: 135, rx: 18, ry: 12 },
      { id: 'ear_r', name: 'Right Small Ear', type: 'ellipse', cx: 360, cy: 135, rx: 18, ry: 12 },
      // Head Tuft Hair
      { id: 'head_tuft', name: 'Head Fur Tuft', type: 'path', d: 'M 275 125 Q 300 85 325 125 Z' },
      // Head
      { id: 'head', name: 'Head', type: 'ellipse', cx: 300, cy: 175, rx: 65, ry: 60 },
      // Big Eyes with Long Lashes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 270, cy: 160, r: 14, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 266, cy: 156, r: 4, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 330, cy: 160, r: 14, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 326, cy: 156, r: 4, defaultFill: '#ffffff' },
      // Snout
      { id: 'snout', name: 'Muzzle', type: 'ellipse', cx: 300, cy: 205, rx: 42, ry: 26 },
      { id: 'nostril_l', name: 'Left Nostril Slit', type: 'ellipse', cx: 288, cy: 200, rx: 4, ry: 8, isBlackFill: true },
      { id: 'nostril_r', name: 'Right Nostril Slit', type: 'ellipse', cx: 312, cy: 200, rx: 4, ry: 8, isBlackFill: true },
      { id: 'smile', name: 'Happy Smile', type: 'path', d: 'M 285 218 Q 300 228 315 218', isDetailLine: true }
    ]
  },
  {
    id: 'llama',
    name: 'LLAMA',
    pageNumber: 31,
    category: 'Farm',
    description: 'A fluffy Andean llama with long perky banana ears and a decorative saddle blanket.',
    funFact: 'Llamas communicate by humming gently to one another!',
    sound: 'HUMMM!',
    svgPaths: [
      // Long Perky Banana Ears
      { id: 'ear_l', name: 'Left Banana Ear', type: 'path', d: 'M 255 120 C 220 40 260 40 275 110 Z' },
      { id: 'ear_r', name: 'Right Banana Ear', type: 'path', d: 'M 345 120 C 380 40 340 40 325 110 Z' },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'path', d: 'M 258 115 C 235 55 260 55 270 108 Z' },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'path', d: 'M 342 115 C 365 55 340 55 330 108 Z' },
      // Fluffy Woolly Hair Tuft
      { id: 'hair_tuft', name: 'Head Wool Tuft', type: 'path', d: 'M 270 120 C 260 85 340 85 330 120 Z' },
      // Tail
      { id: 'tail', name: 'Fluffy Tail', type: 'circle', cx: 410, cy: 430, r: 24 },
      // Fluffy Neck
      { id: 'neck_wool', name: 'Woolly Neck', type: 'path', d: 'M 260 190 C 230 250 230 350 250 390 L 350 390 C 370 350 370 250 340 190 Z' },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 440, rx: 110, ry: 95 },
      // Decorative Blanket Saddle with fringe
      { id: 'blanket', name: 'Saddle Blanket', type: 'rect', x: 260, y: 400, width: 80, height: 50, rx: 6 },
      { id: 'fringe_1', name: 'Fringe 1', type: 'path', d: 'M 270 450 L 270 465 M 285 450 L 285 465 M 300 450 L 300 465 M 315 450 L 315 465 M 330 450 L 330 465', isDetailLine: true },
      // Slender Legs
      { id: 'leg_fl', name: 'Front Left Leg', type: 'rect', x: 245, y: 460, width: 22, height: 110, rx: 5 },
      { id: 'leg_fr', name: 'Front Right Leg', type: 'rect', x: 333, y: 460, width: 22, height: 110, rx: 5 },
      { id: 'hoof_l', name: 'Left Hoof', type: 'rect', x: 245, y: 545, width: 22, height: 25, rx: 4, isBlackFill: true },
      { id: 'hoof_r', name: 'Right Hoof', type: 'rect', x: 333, y: 545, width: 22, height: 25, rx: 4, isBlackFill: true },
      // Head
      { id: 'head', name: 'Head', type: 'circle', cx: 300, cy: 165, r: 60 },
      // Cheeks
      { id: 'cheek_l', name: 'Left Cheek', type: 'circle', cx: 255, cy: 185, r: 12 },
      { id: 'cheek_r', name: 'Right Cheek', type: 'circle', cx: 345, cy: 185, r: 12 },
      // Big Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 268, cy: 155, r: 14, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 264, cy: 151, r: 4, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 332, cy: 155, r: 14, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 328, cy: 151, r: 4, defaultFill: '#ffffff' },
      // Muzzle
      { id: 'snout', name: 'Muzzle', type: 'ellipse', cx: 300, cy: 195, rx: 34, ry: 24 },
      { id: 'nose', name: 'Y-Nose', type: 'path', d: 'M 292 190 Q 300 185 308 190 Q 300 198 292 190 Z', isBlackFill: true },
      { id: 'smile', name: 'Smile', type: 'path', d: 'M 292 205 Q 300 215 308 205', isDetailLine: true }
    ]
  },
  {
    id: 'sloth',
    name: 'SLOTH',
    pageNumber: 32,
    category: 'Jungle',
    description: 'A cozy three-toed sloth hanging happily upside-down from a sturdy tree branch.',
    funFact: 'Sloths move so slowly that tiny green algae actually grows on their fur!',
    sound: 'YAWN~',
    svgPaths: [
      // Tree Branch to Hang from
      { id: 'branch', name: 'Tree Branch', type: 'rect', x: 80, y: 150, width: 440, height: 40, rx: 12 },
      { id: 'branch_lines', name: 'Wood Bark Ring', type: 'path', d: 'M 160 155 Q 165 170 160 185 M 400 155 Q 405 170 400 185', isDetailLine: true },
      // Hanging Arms with Curved Claws
      { id: 'arm_l', name: 'Left Hanging Arm', type: 'path', d: 'M 210 270 Q 180 170 220 150 Q 240 150 240 270 Z' },
      { id: 'claws_fl', name: 'Front Left Claws', type: 'path', d: 'M 205 145 Q 215 125 225 145 M 225 145 Q 235 125 245 145', isDetailLine: true },
      { id: 'arm_r', name: 'Right Hanging Arm', type: 'path', d: 'M 390 270 Q 420 170 380 150 Q 360 150 360 270 Z' },
      { id: 'claws_fr', name: 'Front Right Claws', type: 'path', d: 'M 355 145 Q 365 125 375 145 M 375 145 Q 385 125 395 145', isDetailLine: true },
      // Body Hanging
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 370, rx: 120, ry: 130 },
      { id: 'belly', name: 'Tummy', type: 'ellipse', cx: 300, cy: 390, rx: 75, ry: 80 },
      // Hanging Back Legs
      { id: 'leg_l', name: 'Back Left Leg', type: 'path', d: 'M 220 440 Q 190 220 230 190 Q 250 190 250 440 Z' },
      { id: 'leg_r', name: 'Back Right Leg', type: 'path', d: 'M 380 440 Q 410 220 370 190 Q 350 190 350 440 Z' },
      // Head
      { id: 'head', name: 'Head', type: 'circle', cx: 300, cy: 280, r: 85 },
      // Eye Mask Patches (Classic Sloth Eye Stripes)
      { id: 'mask_l', name: 'Left Eye Stripe', type: 'ellipse', cx: 250, cy: 270, rx: 32, ry: 18, isBlackFill: true },
      { id: 'mask_r', name: 'Right Eye Stripe', type: 'ellipse', cx: 350, cy: 270, rx: 32, ry: 18, isBlackFill: true },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 250, cy: 270, r: 12, defaultFill: '#ffffff' },
      { id: 'eye_l_pupil', name: 'Left Pupil', type: 'circle', cx: 250, cy: 270, r: 7, isBlackFill: true },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 350, cy: 270, r: 12, defaultFill: '#ffffff' },
      { id: 'eye_r_pupil', name: 'Right Pupil', type: 'circle', cx: 350, cy: 270, r: 7, isBlackFill: true },
      // Snout & Sweet Relaxed Smile
      { id: 'snout', name: 'Muzzle', type: 'ellipse', cx: 300, cy: 310, rx: 38, ry: 26 },
      { id: 'nose', name: 'Nose', type: 'ellipse', cx: 300, cy: 300, rx: 14, ry: 10, isBlackFill: true },
      { id: 'smile', name: 'Happy Gentle Smile', type: 'path', d: 'M 285 320 Q 300 332 315 320', isDetailLine: true }
    ]
  },
  {
    id: 'koala',
    name: 'KOALA',
    pageNumber: 33,
    category: 'Australian',
    description: 'A cuddly Australian koala with giant fuzzy ears and a big smooth oval nose.',
    funFact: 'Koalas love eucalyptus leaves so much they can sleep up to 20 hours a day!',
    sound: 'SNORE~',
    svgPaths: [
      // Eucalyptus Tree Trunk
      { id: 'trunk', name: 'Eucalyptus Trunk', type: 'rect', x: 380, y: 70, width: 45, height: 510, rx: 10 },
      { id: 'leaves', name: 'Gum Leaves', type: 'path', d: 'M 425 150 Q 480 130 500 160 Q 460 180 425 170 Z M 425 260 Q 480 240 510 270 Q 470 290 425 280 Z' },
      // Giant Fuzzy Ears
      { id: 'ear_l', name: 'Left Fuzzy Ear', type: 'circle', cx: 180, cy: 170, r: 52 },
      { id: 'ear_r', name: 'Right Fuzzy Ear', type: 'circle', cx: 360, cy: 170, r: 52 },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'circle', cx: 180, cy: 170, r: 32 },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'circle', cx: 360, cy: 170, r: 32 },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 270, cy: 410, rx: 110, ry: 120 },
      { id: 'belly', name: 'Tummy', type: 'ellipse', cx: 260, cy: 420, rx: 65, ry: 75 },
      // Legs Hugging Trunk
      { id: 'leg_l', name: 'Left Leg', type: 'ellipse', cx: 200, cy: 500, rx: 42, ry: 30 },
      { id: 'leg_r', name: 'Right Leg Hugging', type: 'ellipse', cx: 350, cy: 490, rx: 45, ry: 30 },
      // Arms Hugging Trunk
      { id: 'arm_l', name: 'Left Arm', type: 'ellipse', cx: 200, cy: 370, rx: 35, ry: 45 },
      { id: 'arm_r', name: 'Right Arm Hugging', type: 'ellipse', cx: 360, cy: 360, rx: 45, ry: 30 },
      // Head
      { id: 'head', name: 'Head', type: 'circle', cx: 270, cy: 230, r: 95 },
      // Cheeks
      { id: 'cheek_l', name: 'Left Cheek', type: 'circle', cx: 215, cy: 260, r: 15 },
      { id: 'cheek_r', name: 'Right Cheek', type: 'circle', cx: 325, cy: 260, r: 15 },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 225, cy: 210, r: 15, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 221, cy: 206, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 315, cy: 210, r: 15, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 311, cy: 206, r: 5, defaultFill: '#ffffff' },
      // Iconic Big Smooth Dark Koala Nose
      { id: 'nose', name: 'Big Oval Nose', type: 'ellipse', cx: 270, cy: 245, rx: 25, ry: 38, isBlackFill: true },
      // Cute Smile
      { id: 'smile', name: 'Smile', type: 'path', d: 'M 255 290 Q 270 300 285 290', isDetailLine: true }
    ]
  }
];

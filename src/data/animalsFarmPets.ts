import { AnimalDefinition } from '../types';

export const FARM_AND_PET_ANIMALS: AnimalDefinition[] = [
  {
    id: 'rabbit',
    name: 'RABBIT',
    pageNumber: 8,
    category: 'Pets',
    description: 'A sweet bunny rabbit with long perky ears and a crunchy orange carrot.',
    funFact: 'When rabbits are super happy, they jump and twist in the air — this is called a binky!',
    sound: 'SQUEAK!',
    svgPaths: [
      // Long Ears
      { id: 'ear_l', name: 'Left Long Ear', type: 'ellipse', cx: 240, cy: 110, rx: 32, ry: 90 },
      { id: 'ear_r', name: 'Right Long Ear', type: 'ellipse', cx: 360, cy: 110, rx: 32, ry: 90 },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'ellipse', cx: 240, cy: 110, rx: 18, ry: 65 },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'ellipse', cx: 360, cy: 110, rx: 18, ry: 65 },
      // Fluffy Tail
      { id: 'tail', name: 'Fluffy Tail', type: 'circle', cx: 175, cy: 490, r: 35 },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 440, rx: 115, ry: 115 },
      { id: 'belly', name: 'Tummy', type: 'ellipse', cx: 300, cy: 450, rx: 70, ry: 75 },
      // Feet
      { id: 'foot_l', name: 'Left Big Foot', type: 'ellipse', cx: 215, cy: 555, rx: 42, ry: 25 },
      { id: 'foot_r', name: 'Right Big Foot', type: 'ellipse', cx: 385, cy: 555, rx: 42, ry: 25 },
      { id: 'toe_l1', name: 'Toe L1', type: 'path', d: 'M 205 555 L 205 570', isDetailLine: true },
      { id: 'toe_l2', name: 'Toe L2', type: 'path', d: 'M 225 555 L 225 570', isDetailLine: true },
      { id: 'toe_r1', name: 'Toe R1', type: 'path', d: 'M 375 555 L 375 570', isDetailLine: true },
      { id: 'toe_r2', name: 'Toe R2', type: 'path', d: 'M 395 555 L 395 570', isDetailLine: true },
      // Paws holding carrot
      { id: 'carrot', name: 'Carrot', type: 'polygon', points: '275,390 325,390 300,470' },
      { id: 'carrot_lines', name: 'Carrot Creases', type: 'path', d: 'M 285 410 L 310 415 M 290 435 L 310 440', isDetailLine: true },
      { id: 'carrot_leaves', name: 'Carrot Green Top', type: 'path', d: 'M 290 390 Q 280 360 270 365 Q 290 375 295 390 Q 300 350 305 350 Q 305 375 305 390 Q 315 360 325 365 Q 315 380 305 390 Z' },
      { id: 'paw_l', name: 'Left Paw', type: 'circle', cx: 270, cy: 415, r: 20 },
      { id: 'paw_r', name: 'Right Paw', type: 'circle', cx: 330, cy: 415, r: 20 },
      // Head
      { id: 'head', name: 'Head', type: 'circle', cx: 300, cy: 260, r: 95 },
      // Cheeks
      { id: 'cheek_l', name: 'Left Cheek', type: 'circle', cx: 235, cy: 290, r: 16 },
      { id: 'cheek_r', name: 'Right Cheek', type: 'circle', cx: 365, cy: 290, r: 16 },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 255, cy: 235, r: 16, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 250, cy: 230, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 345, cy: 235, r: 16, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 340, cy: 230, r: 5, defaultFill: '#ffffff' },
      // Nose & Buck Teeth
      { id: 'snout', name: 'Snout', type: 'ellipse', cx: 300, cy: 285, rx: 34, ry: 24 },
      { id: 'nose', name: 'Pink Nose', type: 'path', d: 'M 290 270 Q 300 263 310 270 Q 300 282 290 270 Z', isBlackFill: true },
      { id: 'teeth', name: 'Buck Teeth', type: 'rect', x: 293, y: 295, width: 14, height: 12, rx: 2 },
      { id: 'teeth_line', name: 'Teeth Middle', type: 'path', d: 'M 300 295 L 300 307', isDetailLine: true },
      { id: 'mouth', name: 'Smile', type: 'path', d: 'M 290 290 Q 300 300 310 290', isDetailLine: true },
      // Whiskers
      { id: 'whiskers_l1', name: 'L1', type: 'path', d: 'M 260 285 L 210 280', isDetailLine: true },
      { id: 'whiskers_l2', name: 'L2', type: 'path', d: 'M 260 295 L 210 305', isDetailLine: true },
      { id: 'whiskers_r1', name: 'R1', type: 'path', d: 'M 340 285 L 390 280', isDetailLine: true },
      { id: 'whiskers_r2', name: 'R2', type: 'path', d: 'M 340 295 L 390 305', isDetailLine: true }
    ]
  },
  {
    id: 'dog',
    name: 'DOG',
    pageNumber: 14,
    category: 'Pets',
    description: 'A happy puppy with cute floppy ears, wagging tail and a little dog collar.',
    funFact: 'Dogs’ noses are wet to help them absorb scent chemicals from the air!',
    sound: 'WOOF WOOF!',
    svgPaths: [
      // Wagging Tail
      { id: 'tail', name: 'Wagging Tail', type: 'path', d: 'M 400 440 Q 480 390 510 320 Q 500 300 480 315 Q 460 370 390 410 Z' },
      // Floppy Ears
      { id: 'ear_l', name: 'Left Floppy Ear', type: 'path', d: 'M 210 160 C 130 170 140 300 200 310 C 240 310 230 220 220 180 Z' },
      { id: 'ear_r', name: 'Right Floppy Ear', type: 'path', d: 'M 390 160 C 470 170 460 300 400 310 C 360 310 370 220 380 180 Z' },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'path', d: 'M 205 190 C 155 200 165 285 200 290 C 220 290 220 240 210 205 Z' },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'path', d: 'M 395 190 C 445 200 435 285 400 290 C 380 290 380 240 390 205 Z' },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 440, rx: 110, ry: 110 },
      { id: 'belly', name: 'Tummy', type: 'ellipse', cx: 300, cy: 450, rx: 65, ry: 70 },
      // Collar
      { id: 'collar', name: 'Collar', type: 'path', d: 'M 220 320 Q 300 360 380 320 L 375 345 Q 300 385 225 345 Z' },
      { id: 'tag', name: 'Collar Tag', type: 'circle', cx: 300, cy: 380, r: 15 },
      // Front Paws
      { id: 'leg_fl', name: 'Front Left Leg', type: 'path', d: 'M 235 440 L 235 565 Q 260 580 280 565 L 280 440 Z' },
      { id: 'leg_fr', name: 'Front Right Leg', type: 'path', d: 'M 320 440 L 320 565 Q 340 580 365 565 L 365 440 Z' },
      { id: 'paw_fl_c1', name: 'Toe L1', type: 'path', d: 'M 250 550 L 250 565', isDetailLine: true },
      { id: 'paw_fl_c2', name: 'Toe L2', type: 'path', d: 'M 265 550 L 265 565', isDetailLine: true },
      { id: 'paw_fr_c1', name: 'Toe R1', type: 'path', d: 'M 335 550 L 335 565', isDetailLine: true },
      { id: 'paw_fr_c2', name: 'Toe R2', type: 'path', d: 'M 350 550 L 350 565', isDetailLine: true },
      // Head
      { id: 'head', name: 'Head', type: 'circle', cx: 300, cy: 220, r: 95 },
      // Cheeks
      { id: 'cheek_l', name: 'Left Cheek', type: 'circle', cx: 235, cy: 250, r: 15 },
      { id: 'cheek_r', name: 'Right Cheek', type: 'circle', cx: 365, cy: 250, r: 15 },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 255, cy: 195, r: 16, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 250, cy: 190, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 345, cy: 195, r: 16, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 340, cy: 190, r: 5, defaultFill: '#ffffff' },
      // Snout
      { id: 'snout', name: 'Muzzle', type: 'ellipse', cx: 300, cy: 255, rx: 42, ry: 30 },
      { id: 'nose', name: 'Nose', type: 'path', d: 'M 285 238 Q 300 230 315 238 Q 300 258 285 238 Z', isBlackFill: true },
      { id: 'mouth', name: 'Smile', type: 'path', d: 'M 300 250 L 300 265 Q 285 278 272 268 M 300 265 Q 315 278 328 268', isDetailLine: true },
      // Happy tongue
      { id: 'tongue', name: 'Tongue', type: 'path', d: 'M 292 272 Q 300 305 308 272 Z' }
    ]
  },
  {
    id: 'cat',
    name: 'CAT',
    pageNumber: 15,
    category: 'Pets',
    description: 'A cute kitten with pointy ears, sweet whiskers and a curly tail.',
    funFact: 'Cats spend 70% of their lives sleeping and purring!',
    sound: 'MEOW!',
    svgPaths: [
      // Long Tail
      { id: 'tail', name: 'Curled Tail', type: 'path', d: 'M 390 470 C 490 470 510 330 460 280 C 440 260 415 285 435 305 C 460 330 440 430 380 430 Z' },
      // Pointed Triangular Ears
      { id: 'ear_l', name: 'Left Pointy Ear', type: 'polygon', points: '195,190 225,80 270,160' },
      { id: 'ear_r', name: 'Right Pointy Ear', type: 'polygon', points: '405,190 375,80 330,160' },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'polygon', points: '208,180 228,105 258,160' },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'polygon', points: '392,180 372,105 342,160' },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 430, rx: 105, ry: 110 },
      { id: 'belly', name: 'Tummy', type: 'ellipse', cx: 300, cy: 440, rx: 60, ry: 70 },
      // Paws
      { id: 'leg_fl', name: 'Front Left Paw', type: 'path', d: 'M 235 440 L 235 565 Q 260 580 280 565 L 280 440 Z' },
      { id: 'leg_fr', name: 'Front Right Paw', type: 'path', d: 'M 320 440 L 320 565 Q 340 580 365 565 L 365 440 Z' },
      { id: 'paw_l1', name: 'Toe L1', type: 'path', d: 'M 250 550 L 250 565', isDetailLine: true },
      { id: 'paw_l2', name: 'Toe L2', type: 'path', d: 'M 265 550 L 265 565', isDetailLine: true },
      { id: 'paw_r1', name: 'Toe R1', type: 'path', d: 'M 335 550 L 335 565', isDetailLine: true },
      { id: 'paw_r2', name: 'Toe R2', type: 'path', d: 'M 350 550 L 350 565', isDetailLine: true },
      // Head
      { id: 'head', name: 'Head', type: 'circle', cx: 300, cy: 230, r: 95 },
      // Cheeks
      { id: 'cheek_l', name: 'Left Cheek', type: 'circle', cx: 235, cy: 260, r: 15 },
      { id: 'cheek_r', name: 'Right Cheek', type: 'circle', cx: 365, cy: 260, r: 15 },
      // Big Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 255, cy: 205, r: 16, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 250, cy: 200, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 345, cy: 205, r: 16, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 340, cy: 200, r: 5, defaultFill: '#ffffff' },
      // Cute Tiny Nose & Mouth
      { id: 'nose', name: 'Nose', type: 'polygon', points: '290,240 310,240 300,250', isBlackFill: true },
      { id: 'mouth', name: 'Smile', type: 'path', d: 'M 300 250 L 300 262 Q 285 272 275 264 M 300 262 Q 315 272 325 264', isDetailLine: true },
      // Whiskers
      { id: 'whiskers_l1', name: 'L1', type: 'path', d: 'M 255 255 L 180 245', isDetailLine: true },
      { id: 'whiskers_l2', name: 'L2', type: 'path', d: 'M 255 265 L 180 275', isDetailLine: true },
      { id: 'whiskers_r1', name: 'R1', type: 'path', d: 'M 345 255 L 420 245', isDetailLine: true },
      { id: 'whiskers_r2', name: 'R2', type: 'path', d: 'M 345 265 L 420 275', isDetailLine: true }
    ]
  },
  {
    id: 'cow',
    name: 'COW',
    pageNumber: 16,
    category: 'Farm',
    description: 'A friendly farm cow with cute little horns, spots and a gentle bell.',
    funFact: 'Cows have best friends and get stressed if they are separated!',
    sound: 'MOOO!',
    svgPaths: [
      // Horns
      { id: 'horn_l', name: 'Left Horn', type: 'path', d: 'M 240 140 Q 210 100 230 80 Q 255 100 255 130 Z' },
      { id: 'horn_r', name: 'Right Horn', type: 'path', d: 'M 360 140 Q 390 100 370 80 Q 345 100 345 130 Z' },
      // Ears
      { id: 'ear_l', name: 'Left Ear', type: 'path', d: 'M 230 160 C 150 140 150 220 220 200 Z' },
      { id: 'ear_r', name: 'Right Ear', type: 'path', d: 'M 370 160 C 450 140 450 220 380 200 Z' },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'path', d: 'M 220 168 C 170 155 170 205 215 195 Z' },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'path', d: 'M 380 168 C 430 155 430 205 385 195 Z' },
      // Tail
      { id: 'tail', name: 'Tail', type: 'path', d: 'M 420 440 Q 480 470 470 520' },
      { id: 'tail_tip', name: 'Tail Brush', type: 'path', d: 'M 470 520 Q 460 550 480 550 Q 485 530 470 520', isBlackFill: true },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 440, rx: 125, ry: 110 },
      // Cow Spots
      { id: 'spot_1', name: 'Body Spot Left', type: 'path', d: 'M 200 400 Q 240 380 250 420 Q 230 460 190 440 Z' },
      { id: 'spot_2', name: 'Body Spot Right', type: 'path', d: 'M 370 410 Q 410 400 420 450 Q 380 480 360 440 Z' },
      // Udder / Belly
      { id: 'belly', name: 'Tummy Patch', type: 'ellipse', cx: 300, cy: 460, rx: 70, ry: 60 },
      // Legs
      { id: 'leg_fl', name: 'Front Left Leg', type: 'rect', x: 235, y: 460, width: 26, height: 110, rx: 6 },
      { id: 'leg_fr', name: 'Front Right Leg', type: 'rect', x: 339, y: 460, width: 26, height: 110, rx: 6 },
      { id: 'hoof_l', name: 'Left Hoof', type: 'rect', x: 235, y: 545, width: 26, height: 25, rx: 4, isBlackFill: true },
      { id: 'hoof_r', name: 'Right Hoof', type: 'rect', x: 339, y: 545, width: 26, height: 25, rx: 4, isBlackFill: true },
      // Head
      { id: 'head', name: 'Head', type: 'circle', cx: 300, cy: 220, r: 85 },
      // Head spot
      { id: 'head_spot', name: 'Head Spot', type: 'path', d: 'M 240 180 Q 280 160 270 210 Q 240 220 240 180 Z' },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 255, cy: 200, r: 15, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 251, cy: 196, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 345, cy: 200, r: 15, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 341, cy: 196, r: 5, defaultFill: '#ffffff' },
      // Big Cow Muzzle
      { id: 'snout', name: 'Muzzle', type: 'ellipse', cx: 300, cy: 265, rx: 55, ry: 35 },
      { id: 'nostril_l', name: 'Left Nostril', type: 'circle', cx: 275, cy: 265, r: 8, isBlackFill: true },
      { id: 'nostril_r', name: 'Right Nostril', type: 'circle', cx: 325, cy: 265, r: 8, isBlackFill: true },
      { id: 'smile', name: 'Smile', type: 'path', d: 'M 285 285 Q 300 295 315 285', isDetailLine: true }
    ]
  },
  {
    id: 'pig',
    name: 'PIG',
    pageNumber: 17,
    category: 'Farm',
    description: 'A cheerful little piggy with a round snout, floppy ears and a curly tail.',
    funFact: 'Pigs love rolling in mud to keep cool and protect their skin from the sun!',
    sound: 'OINK OINK!',
    svgPaths: [
      // Curly Tail
      { id: 'tail', name: 'Curly Tail', type: 'path', d: 'M 410 440 C 470 420 480 370 450 370 C 430 370 440 400 460 400', isDetailLine: true },
      // Floppy Folded Ears
      { id: 'ear_l', name: 'Left Ear', type: 'polygon', points: '220,160 170,110 240,110' },
      { id: 'ear_r', name: 'Right Ear', type: 'polygon', points: '380,160 430,110 360,110' },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'polygon', points: '215,150 185,120 230,120' },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'polygon', points: '385,150 415,120 370,120' },
      // Body
      { id: 'body', name: 'Round Body', type: 'circle', cx: 300, cy: 440, r: 120 },
      { id: 'belly', name: 'Tummy', type: 'ellipse', cx: 300, cy: 450, rx: 75, ry: 75 },
      // Trotters / Legs
      { id: 'leg_fl', name: 'Front Left Leg', type: 'path', d: 'M 235 480 L 235 565 Q 255 575 275 565 L 275 480 Z' },
      { id: 'leg_fr', name: 'Front Right Leg', type: 'path', d: 'M 325 480 L 325 565 Q 345 575 365 565 L 365 480 Z' },
      { id: 'trotter_l', name: 'Trotter Split L', type: 'path', d: 'M 255 545 L 255 565', isDetailLine: true },
      { id: 'trotter_r', name: 'Trotter Split R', type: 'path', d: 'M 345 545 L 345 565', isDetailLine: true },
      // Head
      { id: 'head', name: 'Head', type: 'circle', cx: 300, cy: 230, r: 100 },
      // Cheeks
      { id: 'cheek_l', name: 'Left Cheek', type: 'circle', cx: 230, cy: 260, r: 16 },
      { id: 'cheek_r', name: 'Right Cheek', type: 'circle', cx: 370, cy: 260, r: 16 },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 250, cy: 200, r: 16, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 245, cy: 195, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 350, cy: 200, r: 16, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 345, cy: 195, r: 5, defaultFill: '#ffffff' },
      // Iconic Oval Snout
      { id: 'snout', name: 'Pig Snout', type: 'ellipse', cx: 300, cy: 260, rx: 45, ry: 32 },
      { id: 'nostril_l', name: 'Left Nostril', type: 'ellipse', cx: 285, cy: 260, rx: 8, ry: 12, isBlackFill: true },
      { id: 'nostril_r', name: 'Right Nostril', type: 'ellipse', cx: 315, cy: 260, rx: 8, ry: 12, isBlackFill: true },
      { id: 'smile', name: 'Smile', type: 'path', d: 'M 285 305 Q 300 320 315 305', isDetailLine: true }
    ]
  },
  {
    id: 'horse',
    name: 'HORSE',
    pageNumber: 18,
    category: 'Farm',
    description: 'A handsome pony with a flowing mane, perky ears and sturdy hooves.',
    funFact: 'Horses can sleep both lying down and standing up!',
    sound: 'NEIGH!',
    svgPaths: [
      // Flowing Mane Back
      { id: 'mane_back', name: 'Flowing Mane', type: 'path', d: 'M 250 140 C 210 180 200 320 230 380 Q 260 360 250 310 Q 240 230 270 170 Z' },
      // Ears
      { id: 'ear_l', name: 'Left Ear', type: 'path', d: 'M 260 110 C 235 60 270 60 280 110 Z' },
      { id: 'ear_r', name: 'Right Ear', type: 'path', d: 'M 320 110 C 330 60 365 60 340 110 Z' },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'path', d: 'M 265 105 C 250 75 270 75 275 105 Z' },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'path', d: 'M 325 105 C 330 75 350 75 335 105 Z' },
      // Mane Forelock Tuft
      { id: 'forelock', name: 'Forelock Hair', type: 'path', d: 'M 280 110 Q 300 70 320 110 Q 310 140 300 130 Q 290 140 280 110 Z' },
      // Tail
      { id: 'tail', name: 'Swishy Tail', type: 'path', d: 'M 400 430 Q 480 450 460 540 Q 430 520 420 480 Z' },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 440, rx: 115, ry: 100 },
      // Legs & Hooves
      { id: 'leg_fl', name: 'Front Left Leg', type: 'rect', x: 245, y: 460, width: 26, height: 110, rx: 6 },
      { id: 'leg_fr', name: 'Front Right Leg', type: 'rect', x: 329, y: 460, width: 26, height: 110, rx: 6 },
      { id: 'hoof_l', name: 'Left Hoof', type: 'rect', x: 245, y: 545, width: 26, height: 25, rx: 4, isBlackFill: true },
      { id: 'hoof_r', name: 'Right Hoof', type: 'rect', x: 329, y: 545, width: 26, height: 25, rx: 4, isBlackFill: true },
      // Neck
      { id: 'neck', name: 'Neck', type: 'path', d: 'M 260 220 L 245 370 L 355 370 L 340 220 Z' },
      // Head
      { id: 'head', name: 'Head', type: 'ellipse', cx: 300, cy: 195, rx: 75, ry: 80 },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 260, cy: 175, r: 15, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 256, cy: 171, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 340, cy: 175, r: 15, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 336, cy: 171, r: 5, defaultFill: '#ffffff' },
      // Muzzle / Snout
      { id: 'snout', name: 'Muzzle', type: 'ellipse', cx: 300, cy: 240, rx: 45, ry: 32 },
      { id: 'nostril_l', name: 'Nostril Left', type: 'circle', cx: 285, cy: 240, r: 5, isBlackFill: true },
      { id: 'nostril_r', name: 'Nostril Right', type: 'circle', cx: 315, cy: 240, r: 5, isBlackFill: true },
      { id: 'smile', name: 'Smile', type: 'path', d: 'M 288 256 Q 300 266 312 256', isDetailLine: true }
    ]
  },
  {
    id: 'sheep',
    name: 'SHEEP',
    pageNumber: 19,
    category: 'Farm',
    description: 'A cloud-soft, woolly sheep with a sweet smile and cute floppy ears.',
    funFact: 'Sheep have incredible memories and can remember up to 50 individual faces!',
    sound: 'BAAA!',
    svgPaths: [
      // Cloud Woolly Body
      { id: 'body_wool', name: 'Woolly Body', type: 'path', d: 'M 240 320 C 180 320 140 380 150 440 C 140 500 190 560 250 560 C 290 570 330 570 360 560 C 420 560 470 500 460 440 C 470 380 430 320 370 320 C 330 300 270 300 240 320 Z' },
      // Legs
      { id: 'leg_fl', name: 'Front Left Leg', type: 'rect', x: 235, y: 520, width: 22, height: 60, rx: 5 },
      { id: 'leg_fr', name: 'Front Right Leg', type: 'rect', x: 343, y: 520, width: 22, height: 60, rx: 5 },
      { id: 'hoof_l', name: 'Left Hoof', type: 'rect', x: 235, y: 560, width: 22, height: 20, rx: 4, isBlackFill: true },
      { id: 'hoof_r', name: 'Right Hoof', type: 'rect', x: 343, y: 560, width: 22, height: 20, rx: 4, isBlackFill: true },
      // Ears Drooping Softly
      { id: 'ear_l', name: 'Left Soft Ear', type: 'ellipse', cx: 200, cy: 230, rx: 35, ry: 20 },
      { id: 'ear_r', name: 'Right Soft Ear', type: 'ellipse', cx: 400, cy: 230, rx: 35, ry: 20 },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'ellipse', cx: 200, cy: 230, rx: 20, ry: 10 },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'ellipse', cx: 400, cy: 230, rx: 20, ry: 10 },
      // Face
      { id: 'head', name: 'Face', type: 'ellipse', cx: 300, cy: 245, rx: 75, ry: 70 },
      // Wool Cloud Hat on top of head
      { id: 'wool_top', name: 'Wool Cloud Hat', type: 'path', d: 'M 240 180 C 230 135 270 120 300 125 C 330 120 370 135 360 180 C 380 200 360 215 300 210 C 240 215 220 200 240 180 Z' },
      // Cheeks
      { id: 'cheek_l', name: 'Left Cheek', type: 'circle', cx: 245, cy: 275, r: 14 },
      { id: 'cheek_r', name: 'Right Cheek', type: 'circle', cx: 355, cy: 275, r: 14 },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 260, cy: 235, r: 15, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 256, cy: 231, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 340, cy: 235, r: 15, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 336, cy: 231, r: 5, defaultFill: '#ffffff' },
      // Muzzle / Nose
      { id: 'nose', name: 'Y-Nose', type: 'path', d: 'M 290 270 Q 300 265 310 270 Q 300 280 290 270 Z', isBlackFill: true },
      { id: 'mouth', name: 'Smile', type: 'path', d: 'M 300 278 L 300 290 Q 288 300 278 292 M 300 290 Q 312 300 322 292', isDetailLine: true }
    ]
  },
  {
    id: 'goat',
    name: 'GOAT',
    pageNumber: 20,
    category: 'Farm',
    description: 'A playful little goat with curved horns, perky ears and a cute chin beard.',
    funFact: 'Goats have rectangular pupils that give them a wide field of vision to spot friends!',
    sound: 'MEHH!',
    svgPaths: [
      // Curved Horns
      { id: 'horn_l', name: 'Left Horn', type: 'path', d: 'M 245 130 C 220 60 190 70 170 85 C 195 100 230 110 235 145 Z' },
      { id: 'horn_r', name: 'Right Horn', type: 'path', d: 'M 355 130 C 380 60 410 70 430 85 C 405 100 370 110 365 145 Z' },
      // Ears
      { id: 'ear_l', name: 'Left Ear', type: 'path', d: 'M 230 160 C 160 150 160 210 220 195 Z' },
      { id: 'ear_r', name: 'Right Ear', type: 'path', d: 'M 370 160 C 440 150 440 210 380 195 Z' },
      { id: 'inner_ear_l', name: 'Inner Ear Left', type: 'path', d: 'M 220 168 C 175 160 175 200 215 190 Z' },
      { id: 'inner_ear_r', name: 'Inner Ear Right', type: 'path', d: 'M 380 168 C 425 160 425 200 385 190 Z' },
      // Little Tail
      { id: 'tail', name: 'Little Tail', type: 'path', d: 'M 400 420 Q 440 400 430 380 Q 400 400 390 420 Z' },
      // Body
      { id: 'body', name: 'Body', type: 'ellipse', cx: 300, cy: 440, rx: 110, ry: 95 },
      { id: 'belly', name: 'Tummy', type: 'ellipse', cx: 300, cy: 450, rx: 65, ry: 65 },
      // Legs & Hooves
      { id: 'leg_fl', name: 'Front Left Leg', type: 'rect', x: 245, y: 460, width: 24, height: 110, rx: 5 },
      { id: 'leg_fr', name: 'Front Right Leg', type: 'rect', x: 331, y: 460, width: 24, height: 110, rx: 5 },
      { id: 'hoof_l', name: 'Left Hoof', type: 'rect', x: 245, y: 545, width: 24, height: 25, rx: 4, isBlackFill: true },
      { id: 'hoof_r', name: 'Right Hoof', type: 'rect', x: 331, y: 545, width: 24, height: 25, rx: 4, isBlackFill: true },
      // Head
      { id: 'head', name: 'Head', type: 'ellipse', cx: 300, cy: 220, rx: 75, ry: 80 },
      // Cute Chin Beard
      { id: 'beard', name: 'Goat Beard', type: 'path', d: 'M 285 295 Q 300 350 315 295 Z' },
      // Eyes
      { id: 'eye_l', name: 'Left Eye', type: 'circle', cx: 260, cy: 195, r: 15, isBlackFill: true },
      { id: 'eye_l_sp', name: 'Left Sparkle', type: 'circle', cx: 256, cy: 191, r: 5, defaultFill: '#ffffff' },
      { id: 'eye_r', name: 'Right Eye', type: 'circle', cx: 340, cy: 195, r: 15, isBlackFill: true },
      { id: 'eye_r_sp', name: 'Right Sparkle', type: 'circle', cx: 336, cy: 191, r: 5, defaultFill: '#ffffff' },
      // Snout
      { id: 'snout', name: 'Muzzle', type: 'ellipse', cx: 300, cy: 255, rx: 42, ry: 28 },
      { id: 'nostril_l', name: 'Nostril Left', type: 'circle', cx: 285, cy: 250, r: 4, isBlackFill: true },
      { id: 'nostril_r', name: 'Nostril Right', type: 'circle', cx: 315, cy: 250, r: 4, isBlackFill: true },
      { id: 'smile', name: 'Smile', type: 'path', d: 'M 288 268 Q 300 278 312 268', isDetailLine: true }
    ]
  }
];

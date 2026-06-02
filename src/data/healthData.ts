/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Doctor, HealthTip } from '../types';

export const MOCK_DOCTORS: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Amina Osei',
    specialty: 'Obstetrics & Gynecology (Maternal Health)',
    hospital: 'Sub-County Referral Clinic B',
    distanceKm: 8.4,
    rating: 4.9,
    availability: ['Mon 9:00 AM', 'Wed 11:00 AM', 'Fri 2:00 PM'],
    consultationFee: 0, // Free or government subsidized
    contact: '+254 711 000101',
    avatarSeed: 'amina'
  },
  {
    id: 'doc-2',
    name: 'Dr. Joseph Ndwiga',
    specialty: 'Pediatrics & Child Wellness',
    hospital: 'Central Hospital (Telehealth Station)',
    distanceKm: 15.2,
    rating: 4.8,
    availability: ['Tue 10:00 AM', 'Thu 1:00 PM', 'Fri 9:00 AM'],
    consultationFee: 150, // Kes 150 / sub-fee
    contact: '+254 722 000202',
    avatarSeed: 'joseph'
  },
  {
    id: 'doc-3',
    name: 'Dr. Sarah Gallagher',
    specialty: 'General Medicine & Family Health',
    hospital: 'Mobile Clinic Outpost Alpha',
    distanceKm: 3.1,
    rating: 4.7,
    availability: ['Mon 2:00 PM', 'Tue 9:00 AM', 'Thu 11:00 AM'],
    consultationFee: 50,
    contact: '+254 733 000303',
    avatarSeed: 'sarah'
  },
  {
    id: 'doc-4',
    name: 'Nurse Grace Mwangi',
    specialty: 'Maternal Care Coach & Community Health',
    hospital: 'Village Aid Health Center',
    distanceKm: 1.8,
    rating: 5.0,
    availability: ['Daily 8:00 AM - 5:00 PM'],
    consultationFee: 0,
    contact: '+254 744 000404',
    avatarSeed: 'grace'
  }
];

export const PREGNANCY_WEEKLY_TIPS: HealthTip[] = [
  {
    week: 4,
    topic: 'Implantation & Early Development',
    babySize: 'Size of a poppy seed',
    babyWeight: '< 1g',
    maternalChanges: 'You may feel light cramping, fatigue, or breast tenderness as hormone levels rise.',
    nutritionTip: 'Begin a high-quality prenatal vitamin with at least 400mcg of Folic Acid to prevent neural tube defects.',
    actionItem: 'Confirm pregnancy with an early urine test and locate your local maternal healthcare outpost.'
  },
  {
    week: 8,
    topic: 'Organogenesis Sparking',
    babySize: 'Size of a raspberry',
    babyWeight: 'Approx. 1g',
    maternalChanges: 'Morning sickness (nausea) and food aversions may peak. Blood volume begins to increase.',
    nutritionTip: 'Eat small, frequent meals with ginger or peppermint tea to combat nausea. Keep hydrated.',
    actionItem: 'Book your first official prenatal visit (Antenatal Care - ANC Booking 1) at the nearest health clinic.'
  },
  {
    week: 12,
    topic: 'First Trimester Milestone',
    babySize: 'Size of a lime',
    babyWeight: 'Approx. 14g',
    maternalChanges: 'Abdominal profile shows subtle swelling. Fatigue begins to lift as the placenta becomes fully functional.',
    nutritionTip: 'Consume iron-rich foods (beans, green leafy spinach, lentils) combined with Vitamin C for optimal absorption.',
    actionItem: 'Log your baseline maternal weight and blood pressure. Start tracking weekly progress.'
  },
  {
    week: 16,
    topic: 'Active Movements & Bone Strengthening',
    babySize: 'Size of an avocado',
    babyWeight: 'Approx. 100g',
    maternalChanges: 'You might start feeling tiny "flutters" (quickening). Your skin may take on a radiant bloom.',
    nutritionTip: 'Increase Calcium intake through fortified milks, legumes, and greens to rebuild baby\'s developing bone structure.',
    actionItem: 'Set up SMS clinic alert reminders for your tetanus toxoid booster immunization.'
  },
  {
    week: 20,
    topic: 'Midway Milestone & Hearing Development',
    babySize: 'Size of a banana',
    babyWeight: 'Approx. 300g',
    maternalChanges: 'The top of your uterus is level with your navel. Baby is starting to hear outside voices and heartbeat rhythms.',
    nutritionTip: 'Keep fiber high with whole grains and local vegetables to prevent digestion slowing down.',
    actionItem: 'Conduct an ultrasound scan if a mobile clinic or outpost scanning day is available nearby.'
  },
  {
    week: 24,
    topic: 'Viability Threshold',
    babySize: 'Size of a sweet corn cob',
    babyWeight: 'Approx. 600g',
    maternalChanges: 'Braxton Hicks contractions (mild, irregular tightening) might start. Stretch marks may occupy localized areas.',
    nutritionTip: 'Restrict unnecessary salty foods. Continue drinking clean filtered or boiled water to prevent urinary tract infections.',
    actionItem: 'Educate yourself on early signs of pre-eclampsia (severe headaches, visual blurring, excessive hand or face swelling).'
  },
  {
    week: 28,
    topic: 'Entering the Third Trimester',
    babySize: 'Size of an eggplant',
    babyWeight: 'Approx. 1.1kg',
    maternalChanges: 'Shortness of breath may occur as the growing uterus pushes up on your diaphragm. Sleep is lighter.',
    nutritionTip: 'Focus on high protein foods (eggs, groundnuts, local fish) to fuel rapid fetal brain development.',
    actionItem: 'Begin logging fetal kick counts daily. Seek care immediately if you count fewer than 10 kicks within 2 hours.'
  },
  {
    week: 32,
    topic: 'Rapid Weight Gain',
    babySize: 'Size of a large squash',
    babyWeight: 'Approx. 1.7kg',
    maternalChanges: 'Heartburn or digestive pressure peaks. Feet swelling is common at the end of hot active days.',
    nutritionTip: 'Eat 5-6 small lightweight meals. Avoid lying down immediately after eating to ward off standard acid reflux.',
    actionItem: 'Ensure your birth emergency plan is written: list transport phone numbers and helper contacts.'
  },
  {
    week: 36,
    topic: 'Preparing for Descent',
    babySize: 'Size of a head of romaine lettuce',
    babyWeight: 'Approx. 2.6kg',
    maternalChanges: 'The baby may drop into your pelvis (lightening), relieving lung compression but increasing bladder pressure.',
    nutritionTip: 'Stay fueled with healthy fats like avocados and nuts to build stamina for active labor contractions.',
    actionItem: 'Review scheduled immunization cards for child vaccines (BCG, Polio) to be scheduled immediately after labor.'
  },
  {
    week: 40,
    topic: 'Full Term Anticipation',
    babySize: 'Size of a watermelon',
    babyWeight: 'Approx. 3.4kg',
    maternalChanges: 'The cervix begins to soften, thin (efface), and dilate. Sleep shifts to frequent, shallow intervals.',
    nutritionTip: 'Eat light, energy-giving meals (porridges, fruits) that stay stomach-settled during physical labor.',
    actionItem: 'Keep emergency hospital materials, transport cash, and warm baby shawls packed for direct travel.'
  }
];

export const GENERAL_HEALTH_EDUCATION = [
  {
    id: 'edu-1',
    category: 'Maternal Health',
    title: 'Danger Signs in Late Pregnancy',
    content: 'Always monitor for: 1. Vaginal bleeding, 2. Severe headache with blurred vision, 3. Sudden swelling of fingers, face or ankles, 4. Reduced baby activity (less than 10 kicks in 2 hours), 5. Early rupture of membranes without contractions. If seen, travel to a clinic immediately.',
    author: 'Amina Osei, OB-GYN'
  },
  {
    id: 'edu-2',
    category: 'Child Health',
    title: 'Importance of Exclusive Breastfeeding',
    content: 'Give your baby only breast milk for the first 6 months of life. Breast milk contains the perfect balance of nutritional essentials and protective maternal antibodies. No water, formula, or herbal teas are required during this early developmental window.',
    author: 'Nurse Grace Mwangi'
  },
  {
    id: 'edu-3',
    category: 'Water Sanitation',
    title: 'Preventing Cholera and Diarrhea',
    content: 'Ensure all home drinking water is treated by rolling boiling (at least 1 minute) or utilizing safe chemical disinfection drops. Always log washing routines: wash hands with soap and flowing water before handling child food or breastfeeding.',
    author: 'Sarah Gallagher, Family Health'
  }
];

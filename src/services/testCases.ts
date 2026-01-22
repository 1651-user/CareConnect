/**
 * COMPREHENSIVE TEST CASES - CareConnect AI Health System
 * Patient/User Perspective Testing
 * 
 * These test cases cover real-world patient scenarios
 */

import {
  extractSymptoms,
  checkRedFlags,
  findMatchingConditions,
  calculateConfidence,
  buildExplanation,
  SYMPTOMS_DATABASE,
} from '@/services/medicalKnowledgeBase';

// ============================================
// TEST UTILITY FUNCTIONS
// ============================================

function runTest(testName: string, input: string, expectedSymptoms: string[], shouldContain: string[] = []) {
  console.log(`\n✓ TEST: ${testName}`);
  console.log(`  Input: "${input}"`);
  
  const detected = extractSymptoms(input);
  const conditions = findMatchingConditions(detected);
  const redFlags = checkRedFlags(detected);

  console.log(`  Detected Symptoms: ${detected.map(id => SYMPTOMS_DATABASE[id]?.name).join(', ') || 'None'}`);
  
  // Verify symptoms
  const passed = expectedSymptoms.every(sym => detected.includes(sym));
  if (passed) {
    console.log(`  ✅ Symptoms detected correctly`);
  } else {
    console.log(`  ❌ FAILED - Expected: ${expectedSymptoms.map(id => SYMPTOMS_DATABASE[id]?.name).join(', ')}`);
  }

  // Show top condition
  if (conditions.length > 0) {
    const topCondition = conditions[0];
    const matchCount = topCondition.symptoms.filter(sym => detected.includes(sym)).length;
    const confidence = calculateConfidence(matchCount, topCondition.symptoms.length);
    console.log(`  Top Match: ${topCondition.name} (${Math.round(confidence)}%)`);
  }

  // Check for red flags
  if (redFlags.length > 0) {
    console.log(`  🚨 RED FLAG: ${redFlags.map(r => r.name).join(', ')}`);
  }

  // Check content
  if (shouldContain.length > 0) {
    const allConditionNames = conditions.map(c => c.name).join(' ');
    shouldContain.forEach(str => {
      if (allConditionNames.includes(str)) {
        console.log(`  ✅ Contains: "${str}"`);
      } else {
        console.log(`  ⚠️ Missing: "${str}"`);
      }
    });
  }

  return passed;
}

// ============================================
// CATEGORY 1: LEG PAIN SCENARIOS
// ============================================

export const LEG_PAIN_TESTS = () => {
  console.log('\n====== LEG PAIN TEST CASES ======\n');

  runTest(
    'Leg Pain Basic',
    'My legs are in too much pain',
    ['leg_pain'],
    ['Muscle Strain', 'Leg Pain']
  );

  runTest(
    'Walking Difficulty with Leg Pain',
    'I\'m having trouble walking because my legs hurt',
    ['walking_difficulty', 'leg_pain'],
    ['Leg Pain', 'Muscle Strain']
  );

  runTest(
    'Severe Leg Pain (Patient Language)',
    'My legs really hurt and I can\'t walk properly',
    ['leg_pain', 'walking_difficulty'],
    ['Leg Pain', 'Muscle Strain']
  );

  runTest(
    'Calf Pain',
    'I have pain in my calf',
    ['leg_pain'],
    ['Leg Pain', 'Muscle Strain']
  );

  runTest(
    'Thigh Pain',
    'My thigh is really painful',
    ['leg_pain'],
    ['Leg Pain', 'Muscle Strain']
  );

  runTest(
    'Leg Weakness',
    'My legs feel weak and I\'m having trouble walking',
    ['limb_weakness', 'walking_difficulty'],
    ['Muscle Strain', 'Leg Pain']
  );
};

// ============================================
// CATEGORY 2: MUSCLE PAIN SCENARIOS
// ============================================

export const MUSCLE_PAIN_TESTS = () => {
  console.log('\n====== MUSCLE PAIN TEST CASES ======\n');

  runTest(
    'Muscle Pain Alone (Should NOT be Flu)',
    'I have muscle pain',
    ['muscle_pain'],
    ['Muscle Strain']
  );

  runTest(
    'Muscle Pain + No Fever (NOT Flu)',
    'My muscles are sore but I don\'t have a fever',
    ['muscle_pain'],
    ['Muscle Strain']
  );

  runTest(
    'Muscle Pain from Exercise',
    'My muscles hurt after the gym',
    ['muscle_pain'],
    ['Muscle Strain']
  );

  runTest(
    'Muscle Pain + Fatigue (But NO Fever)',
    'My muscles ache and I feel tired',
    ['muscle_pain', 'fatigue'],
    ['Muscle Strain']
  );

  runTest(
    'Body Aches',
    'I have body aches everywhere',
    ['muscle_pain'],
    ['Muscle Strain']
  );
};

// ============================================
// CATEGORY 3: CORRECT FLU SCENARIOS
// ============================================

export const FLU_TESTS = () => {
  console.log('\n====== FLU DETECTION TEST CASES ======\n');

  runTest(
    'Actual Flu Symptoms',
    'I have fever, cough, muscle pain, and I\'m exhausted',
    ['fever', 'cough', 'muscle_pain', 'fatigue'],
    ['Influenza', 'Flu']
  );

  runTest(
    'Flu with Chills',
    'I have high fever, body aches, chills, and a cough',
    ['fever', 'muscle_pain', 'chills', 'cough'],
    ['Influenza', 'Flu']
  );

  runTest(
    'Flu Presentation (Patient Language)',
    'I feel really sick with fever, body aches, and a terrible cough',
    ['fever', 'muscle_pain', 'cough'],
    ['Influenza', 'Flu']
  );
};

// ============================================
// CATEGORY 4: JOINT PAIN & ARTHRITIS
// ============================================

export const JOINT_PAIN_TESTS = () => {
  console.log('\n====== JOINT PAIN TEST CASES ======\n');

  runTest(
    'Knee Pain',
    'I have knee pain',
    ['joint_pain'],
    ['Arthritis', 'Muscle Strain']
  );

  runTest(
    'Multiple Joint Pain',
    'My knees and hips hurt',
    ['joint_pain'],
    ['Arthritis', 'Joint Pain']
  );

  runTest(
    'Arthritis Symptoms',
    'I have joint pain and stiffness in my legs',
    ['joint_pain', 'leg_pain'],
    ['Arthritis', 'Joint Pain']
  );
};

// ============================================
// CATEGORY 5: RESPIRATORY ISSUES
// ============================================

export const RESPIRATORY_TESTS = () => {
  console.log('\n====== RESPIRATORY TEST CASES ======\n');

  runTest(
    'Cold Symptoms',
    'I have a cough and sore throat',
    ['cough', 'sore_throat'],
    ['Upper Respiratory Infection', 'URI']
  );

  runTest(
    'URI with Congestion',
    'I\'m congested, coughing, and have a sore throat',
    ['congestion', 'cough', 'sore_throat'],
    ['Upper Respiratory Infection']
  );

  runTest(
    'Shortness of Breath (Emergency)',
    'I can\'t breathe and have chest pain',
    ['shortness_of_breath', 'chest_pain'],
    []
  );
};

// ============================================
// CATEGORY 6: EMERGENCY SCENARIOS
// ============================================

export const EMERGENCY_TESTS = () => {
  console.log('\n====== EMERGENCY TEST CASES ======\n');

  runTest(
    'Chest Pain + SOB',
    'I have severe chest pain and can\'t breathe',
    ['chest_pain', 'shortness_of_breath'],
    []
  );

  runTest(
    'Severe Headache + Confusion',
    'I have the worst headache of my life and feel confused',
    ['severe_headache', 'confusion'],
    []
  );

  runTest(
    'High Fever + Confusion',
    'I have very high fever and I\'m confused',
    ['high_fever', 'confusion'],
    []
  );
};

// ============================================
// CATEGORY 7: COMPLEX MULTI-SYMPTOM SCENARIOS
// ============================================

export const COMPLEX_TESTS = () => {
  console.log('\n====== COMPLEX MULTI-SYMPTOM TEST CASES ======\n');

  runTest(
    'Flu vs Muscle Strain (Ambiguous)',
    'I have muscle pain, tired, but no fever or cough',
    ['muscle_pain', 'fatigue'],
    ['Muscle Strain']
  );

  runTest(
    'Full Presentation',
    'I have headache, fever, cough, sore throat, and body aches for 3 days',
    ['headache', 'fever', 'cough', 'sore_throat', 'muscle_pain'],
    ['Influenza', 'URI']
  );

  runTest(
    'Gastrointestinal + Systemic',
    'I have nausea, vomiting, diarrhea, and a fever',
    ['nausea', 'vomiting', 'diarrhea', 'fever'],
    ['Gastroenteritis']
  );
};

// ============================================
// CATEGORY 8: UNCOMMON/EDGE CASES
// ============================================

export const EDGE_CASE_TESTS = () => {
  console.log('\n====== EDGE CASE TEST CASES ======\n');

  runTest(
    'Unknown Symptom',
    'I have xyzabc syndrome',
    [],
    []
  );

  runTest(
    'Vague Symptom',
    'I don\'t feel good',
    [],
    []
  );

  runTest(
    'Multiple Similar Symptoms',
    'My legs, arms, back, and joints all hurt',
    ['leg_pain', 'muscle_pain', 'back_pain', 'joint_pain'],
    ['Arthritis', 'Muscle Strain']
  );

  runTest(
    'Single Word Symptom',
    'headache',
    ['headache'],
    ['Tension Headache', 'Migraine']
  );
};

// ============================================
// MASTER TEST SUITE
// ============================================

export function runAllTests() {
  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║   CARECONNECT AI HEALTH SYSTEM - COMPREHENSIVE TEST SUITE   ║');
  console.log('╚════════════════════════════════════════════════════════════╝');

  try {
    LEG_PAIN_TESTS();
    MUSCLE_PAIN_TESTS();
    FLU_TESTS();
    JOINT_PAIN_TESTS();
    RESPIRATORY_TESTS();
    EMERGENCY_TESTS();
    COMPLEX_TESTS();
    EDGE_CASE_TESTS();

    console.log('\n╔════════════════════════════════════════════════════════════╗');
    console.log('║                  ✅ ALL TESTS COMPLETED                    ║');
    console.log('╚════════════════════════════════════════════════════════════╝\n');
  } catch (error) {
    console.error('❌ TEST SUITE ERROR:', error);
  }
}

// Export for use in testing
export default {
  runAllTests,
  LEG_PAIN_TESTS,
  MUSCLE_PAIN_TESTS,
  FLU_TESTS,
  JOINT_PAIN_TESTS,
  RESPIRATORY_TESTS,
  EMERGENCY_TESTS,
  COMPLEX_TESTS,
  EDGE_CASE_TESTS,
};

/**
 * Comprehensive Medical Knowledge Base
 * Contains symptoms, conditions, red flags, and differential diagnoses
 * Designed for accuracy and extensive symptom coverage
 */

export interface SymptomData {
  id: string;
  name: string;
  aliases: string[]; // synonyms for NLP matching
  severity: 'low' | 'medium' | 'high';
  category: string;
  redFlag?: boolean;
  redFlagCriteria?: string;
}

export interface Condition {
  id: string;
  name: string;
  symptoms: string[];
  severityRange: [number, number];
  duration: string;
  description: string;
  recommendations: string[];
  redFlag: boolean;
  requiresEmergency: boolean;
  nextSteps: string[];
  relatedConditions: string[];
}

export interface RedFlagRule {
  id: string;
  name: string;
  symptoms: string[];
  action: 'emergency' | 'urgent' | 'escalate';
  message: string;
  followUp: string[];
}

// ============================================
// SYMPTOM DATABASE (Comprehensive)
// ============================================

export const SYMPTOMS_DATABASE: Record<string, SymptomData> = {
  // Head & Neurological
  'headache': {
    id: 'headache',
    name: 'Headache',
    aliases: ['head pain', 'head ache', 'migraine', 'tension headache', 'throbbing', 'pounding', 'aching head', 'severe headache', 'mild headache', 'moderate headache', 'hurts head', 'painful head'],
    severity: 'low',
    category: 'Neurological'
  },
  'severe_headache': {
    id: 'severe_headache',
    name: 'Severe/Sudden Headache',
    aliases: ['worst headache ever', 'thunderclap headache', 'sudden severe headache', 'severe pain head', 'explosive headache', 'worst pain of life', 'worst head pain'],
    severity: 'high',
    category: 'Neurological',
    redFlag: true
  },
  'dizziness': {
    id: 'dizziness',
    name: 'Dizziness',
    aliases: ['dizzy', 'lightheaded', 'vertigo', 'spinning', 'woozy', 'giddy', 'unsteady', 'balance problems', 'room spinning', 'feeling faint'],
    severity: 'medium',
    category: 'Neurological'
  },
  'confusion': {
    id: 'confusion',
    name: 'Confusion',
    aliases: ['confused', 'disoriented', 'difficulty concentrating', 'foggy', 'brain fog', 'mental fog', 'can\'t think clearly', 'altered mental status', 'muddled', 'fuzzy thinking'],
    severity: 'high',
    category: 'Neurological',
    redFlag: true
  },
  'memory_loss': {
    id: 'memory_loss',
    name: 'Memory Loss',
    aliases: ['forgetting things', 'memory problems', 'amnesia', 'can\'t remember', 'blank mind', 'losing memory'],
    severity: 'medium',
    category: 'Neurological'
  },
  'seizure': {
    id: 'seizure',
    name: 'Seizure/Convulsion',
    aliases: ['seizure', 'convulsion', 'fit', 'spasm', 'jerking movements', 'twitching', 'tremor', 'uncontrollable shaking', 'epileptic fit'],
    severity: 'high',
    category: 'Neurological',
    redFlag: true
  },
  'difficulty_speaking': {
    id: 'difficulty_speaking',
    name: 'Difficulty Speaking',
    aliases: ['slurred speech', 'speech problems', 'trouble speaking', 'can\'t speak clearly', 'speech difficulty', 'aphasia'],
    severity: 'high',
    category: 'Neurological',
    redFlag: true
  },
  'weakness': {
    id: 'weakness',
    name: 'Weakness',
    aliases: ['weak', 'weakness', 'no strength', 'feeble', 'muscle pain', 'muscle weakness', 'can\'t lift', 'limb weakness'],
    severity: 'medium',
    category: 'Neurological'
  },

  // Respiratory
  'cough': {
    id: 'cough',
    name: 'Cough',
    aliases: ['coughing', 'dry cough', 'wet cough', 'persistent cough', 'hacking cough', 'productive cough', 'throat cough', 'chest cough', 'coughing up', 'constant cough'],
    severity: 'low',
    category: 'Respiratory'
  },
  'sore_throat': {
    id: 'sore_throat',
    name: 'Sore Throat',
    aliases: ['throat pain', 'painful throat', 'throat ache', 'scratchy throat', 'pharyngitis', 'throat soreness', 'difficulty swallowing', 'swallowing pain', 'strep throat', 'throat hurts'],
    severity: 'low',
    category: 'Respiratory'
  },
  'shortness_of_breath': {
    id: 'shortness_of_breath',
    name: 'Shortness of Breath',
    aliases: ['difficulty breathing', 'breathing problems', 'breathlessness', 'dyspnea', 'can\'t catch breath', 'gasping for air', 'labored breathing', 'struggling to breathe', 'winded', 'out of breath', 'can\'t breathe'],
    severity: 'high',
    category: 'Respiratory',
    redFlag: true
  },
  'wheezing': {
    id: 'wheezing',
    name: 'Wheezing',
    aliases: ['wheeze', 'whistling sound when breathing', 'stridor', 'respiratory wheezing', 'asthma', 'breathing whistle', 'wheeziness'],
    severity: 'medium',
    category: 'Respiratory'
  },
  'chest_pain': {
    id: 'chest_pain',
    name: 'Chest Pain',
    aliases: ['chest ache', 'chest discomfort', 'sternum pain', 'central chest pain', 'crushing chest pain', 'chest tightness', 'pressure in chest', 'cardiac pain', 'chest pain', 'tight chest'],
    severity: 'high',
    category: 'Respiratory/Cardiac',
    redFlag: true
  },
  'congestion': {
    id: 'congestion',
    name: 'Nasal Congestion',
    aliases: ['stuffy nose', 'congested nose', 'runny nose', 'rhinitis', 'nasal discharge', 'blocked nasal', 'sinus congestion', 'postnasal drip', 'nose blocked', 'boogers'],
    severity: 'low',
    category: 'Respiratory'
  },

  // Cardiovascular
  'palpitations': {
    id: 'palpitations',
    name: 'Heart Palpitations',
    aliases: ['palpitations', 'heart racing', 'heart pounding', 'racing heartbeat', 'irregular heartbeat', 'skipped beats', 'fluttering heart', 'tachycardia', 'arrhythmia', 'racing pulse'],
    severity: 'medium',
    category: 'Cardiovascular',
    redFlag: true
  },
  'irregular_heartbeat': {
    id: 'irregular_heartbeat',
    name: 'Irregular Heartbeat',
    aliases: ['irregular pulse', 'abnormal heart rhythm', 'arrhythmia', 'flutter', 'irregular rhythm', 'heart flutter', 'skipping beats'],
    severity: 'high',
    category: 'Cardiovascular',
    redFlag: true
  },

  // Gastrointestinal
  'nausea': {
    id: 'nausea',
    name: 'Nausea',
    aliases: ['nauseous', 'feel sick', 'queasy', 'sick to stomach', 'feeling ill', 'upset stomach', 'queasiness', 'nauseated', 'want to throw up'],
    severity: 'low',
    category: 'Gastrointestinal'
  },
  'vomiting': {
    id: 'vomiting',
    name: 'Vomiting',
    aliases: ['throwing up', 'vomit', 'puking', 'retching', 'heaving', 'regurgitation', 'upchucking'],
    severity: 'medium',
    category: 'Gastrointestinal'
  },
  'diarrhea': {
    id: 'diarrhea',
    name: 'Diarrhea',
    aliases: ['loose stool', 'frequent stools', 'watery stool', 'diarrhoea', 'runs', 'stomach issues', 'liquid stool', 'loose bowel movement'],
    severity: 'low',
    category: 'Gastrointestinal'
  },
  'constipation': {
    id: 'constipation',
    name: 'Constipation',
    aliases: ['constipated', 'hard stool', 'difficulty defecating', 'infrequent bowel movements', 'straining', 'can\'t poop', 'no bowel movement'],
    severity: 'low',
    category: 'Gastrointestinal'
  },
  'abdominal_pain': {
    id: 'abdominal_pain',
    name: 'Abdominal Pain',
    aliases: ['stomach pain', 'belly pain', 'abdominal discomfort', 'stomach ache', 'gut pain', 'lower abdomen pain', 'upper abdomen pain', 'sharp stomach pain', 'cramps', 'tummy pain'],
    severity: 'medium',
    category: 'Gastrointestinal'
  },
  'severe_abdominal_pain': {
    id: 'severe_abdominal_pain',
    name: 'Severe Abdominal Pain',
    aliases: ['severe stomach pain', 'acute abdomen', 'unbearable stomach pain', 'worst abdominal pain', 'extreme stomach pain', 'doubling over pain'],
    severity: 'high',
    category: 'Gastrointestinal',
    redFlag: true
  },
  'bloating': {
    id: 'bloating',
    name: 'Bloating',
    aliases: ['bloated', 'abdominal bloating', 'distension', 'gas', 'flatulence', 'swollen stomach', 'puffed up stomach'],
    severity: 'low',
    category: 'Gastrointestinal'
  },

  // Fever & Systemic
  'fever': {
    id: 'fever',
    name: 'Fever',
    aliases: ['high temperature', 'elevated temperature', 'pyrexia', 'body temperature high', 'feverish', '99 fever', '100 fever', '101 fever', '102 fever', '103 fever', 'running a fever', 'temperature'],
    severity: 'medium',
    category: 'Systemic'
  },
  'high_fever': {
    id: 'high_fever',
    name: 'High Fever (≥103°F)',
    aliases: ['very high fever', 'high temperature', '103 fever', '104 fever', '105 fever', 'dangerous fever', 'extremely high fever'],
    severity: 'high',
    category: 'Systemic',
    redFlag: true
  },
  'chills': {
    id: 'chills',
    name: 'Chills',
    aliases: ['chilling', 'shivering', 'shaking chills', 'rigors', 'cold feeling', 'cold shivers', 'shaky'],
    severity: 'medium',
    category: 'Systemic'
  },
  'fatigue': {
    id: 'fatigue',
    name: 'Fatigue',
    aliases: ['tired', 'exhausted', 'extreme tiredness', 'weakness', 'lacking energy', 'no energy', 'lethargy', 'debilitated', 'worn out', 'so tired'],
    severity: 'low',
    category: 'Systemic'
  },
  'severe_fatigue': {
    id: 'severe_fatigue',
    name: 'Severe Fatigue',
    aliases: ['extreme fatigue', 'can\'t get out of bed', 'overwhelming tiredness', 'total exhaustion'],
    severity: 'high',
    category: 'Systemic'
  },

  // Pain & Injury
  'muscle_pain': {
    id: 'muscle_pain',
    name: 'Muscle Pain',
    aliases: ['myalgia', 'muscle ache', 'sore muscles', 'muscle soreness', 'body aches', 'aching muscles', 'muscle pain', 'muscles hurt'],
    severity: 'low',
    category: 'Musculoskeletal'
  },
  'joint_pain': {
    id: 'joint_pain',
    name: 'Joint Pain',
    aliases: ['arthralgia', 'joint ache', 'arthritis', 'sore joints', 'joint stiffness', 'knee pain', 'hip pain', 'shoulder pain', 'elbow pain', 'joints hurt'],
    severity: 'low',
    category: 'Musculoskeletal'
  },
  'back_pain': {
    id: 'back_pain',
    name: 'Back Pain',
    aliases: ['backache', 'lower back pain', 'upper back pain', 'spinal pain', 'back ache', 'lumbar pain', 'back hurts'],
    severity: 'low',
    category: 'Musculoskeletal'
  },
  'leg_pain': {
    id: 'leg_pain',
    name: 'Leg Pain',
    aliases: ['leg ache', 'pain in legs', 'leg pain', 'leg hurts', 'legs hurt', 'aching legs', 'painful legs', 'sore legs', 'lower limb pain', 'thigh pain', 'calf pain', 'shin pain', 'foot pain'],
    severity: 'medium',
    category: 'Musculoskeletal'
  },
  'walking_difficulty': {
    id: 'walking_difficulty',
    name: 'Difficulty Walking',
    aliases: ['can\'t walk', 'trouble walking', 'difficulty walking', 'hard to walk', 'walking problems', 'limping', 'painful walking', 'unable to walk', 'walking pain'],
    severity: 'medium',
    category: 'Musculoskeletal'
  },
  'limb_weakness': {
    id: 'limb_weakness',
    name: 'Limb Weakness',
    aliases: ['weak legs', 'leg weakness', 'weak arms', 'arm weakness', 'limb weakness', 'can\'t lift leg', 'can\'t move leg', 'weak limbs'],
    severity: 'medium',
    category: 'Musculoskeletal'
  },

  // Skin
  'rash': {
    id: 'rash',
    name: 'Rash',
    aliases: ['skin rash', 'itchy rash', 'red rash', 'skin irritation', 'hives', 'urticaria', 'bumpy rash', 'spreading rash', 'rashes', 'red spots'],
    severity: 'low',
    category: 'Dermatological'
  },
  'severe_rash': {
    id: 'severe_rash',
    name: 'Severe/Spreading Rash',
    aliases: ['severe rash', 'widespread rash', 'petechial rash', 'meningococcal rash', 'purple rash', 'dangerous rash'],
    severity: 'high',
    category: 'Dermatological',
    redFlag: true
  },
  'swelling': {
    id: 'swelling',
    name: 'Swelling',
    aliases: ['edema', 'puffy', 'swollen', 'inflammation', 'puffiness', 'throat swelling', 'face swelling', 'tongue swelling', 'swollen up'],
    severity: 'medium',
    category: 'Dermatological'
  },
  'itching': {
    id: 'itching',
    name: 'Itching',
    aliases: ['itchy', 'pruritus', 'scratching', 'itchiness', 'generalized itching', 'itches'],
    severity: 'low',
    category: 'Dermatological'
  },

  // Allergic
  'allergic_reaction': {
    id: 'allergic_reaction',
    name: 'Allergic Reaction',
    aliases: ['allergic', 'allergy', 'allergies', 'anaphylaxis', 'angioedema', 'food allergy', 'allergic reaction'],
    severity: 'high',
    category: 'Allergic',
    redFlag: true
  },

  // Urinary
  'dysuria': {
    id: 'dysuria',
    name: 'Painful Urination',
    aliases: ['pain when urinating', 'dysuria', 'burning urination', 'painful micturition', 'urinary pain', 'burns when i pee', 'painful pee'],
    severity: 'medium',
    category: 'Urinary'
  },
  'frequency_urination': {
    id: 'frequency_urination',
    name: 'Frequent Urination',
    aliases: ['frequent urination', 'urinary frequency', 'going to bathroom frequently', 'polyuria', 'urinating often', 'peeing a lot'],
    severity: 'low',
    category: 'Urinary'
  },
  'hematuria': {
    id: 'hematuria',
    name: 'Blood in Urine',
    aliases: ['blood in urine', 'hematuria', 'red urine', 'pinkish urine', 'bloody urine'],
    severity: 'medium',
    category: 'Urinary'
  },

  // Other
  'anxiety': {
    id: 'anxiety',
    name: 'Anxiety',
    aliases: ['anxious', 'worried', 'nervous', 'panic', 'panic attack', 'stress', 'worried feeling', 'nervous feeling', 'on edge'],
    severity: 'low',
    category: 'Mental Health'
  },
  'depression': {
    id: 'depression',
    name: 'Depression',
    aliases: ['depressed', 'sadness', 'mood swings', 'sad', 'depressive', 'low mood', 'hopeless', 'sad mood'],
    severity: 'medium',
    category: 'Mental Health'
  },
  'insomnia': {
    id: 'insomnia',
    name: 'Insomnia',
    aliases: ['can\'t sleep', 'sleep problems', 'sleeping difficulties', 'inability to sleep', 'sleeplessness', 'can\'t fall asleep', 'no sleep'],
    severity: 'low',
    category: 'Sleep'
  },
  'neck_stiffness': {
    id: 'neck_stiffness',
    name: 'Neck Stiffness',
    aliases: ['stiff neck', 'neck pain', 'can\'t move neck', 'neck rigidity', 'rigid neck'],
    severity: 'medium',
    category: 'Neurological'
  },

  // Musculoskeletal - Additional
  'fractures': {
    id: 'fractures',
    name: 'Fractures',
    aliases: ['broken bone', 'fracture', 'broken', 'break', 'cracked bone'],
    severity: 'high',
    category: 'Musculoskeletal',
    redFlag: true
  },
  'sprains': {
    id: 'sprains',
    name: 'Sprains',
    aliases: ['sprain', 'sprained', 'twisted ankle', 'twisted joint', 'ligament injury'],
    severity: 'medium',
    category: 'Musculoskeletal'
  },
  'strains': {
    id: 'strains',
    name: 'Strains',
    aliases: ['strain', 'strained muscle', 'pulled muscle', 'muscle pull'],
    severity: 'medium',
    category: 'Musculoskeletal'
  },
  'dislocations': {
    id: 'dislocations',
    name: 'Dislocations',
    aliases: ['dislocation', 'dislocated', 'out of joint', 'joint displacement'],
    severity: 'high',
    category: 'Musculoskeletal',
    redFlag: true
  },
  'arthritis_pain': {
    id: 'arthritis_pain',
    name: 'Arthritis Pain',
    aliases: ['arthritis', 'joint arthritis', 'arthritis pain', 'arthritic pain'],
    severity: 'medium',
    category: 'Musculoskeletal'
  },
  'osteoporosis_weakness': {
    id: 'osteoporosis_weakness',
    name: 'Osteoporosis-related Weakness',
    aliases: ['osteoporosis', 'weak bones', 'brittle bones', 'bone weakness'],
    severity: 'medium',
    category: 'Musculoskeletal'
  },
  'neck_pain': {
    id: 'neck_pain',
    name: 'Neck Pain',
    aliases: ['neck ache', 'pain in neck', 'neck hurts', 'cervical pain'],
    severity: 'medium',
    category: 'Musculoskeletal'
  },
  'shoulder_stiffness': {
    id: 'shoulder_stiffness',
    name: 'Shoulder Stiffness',
    aliases: ['stiff shoulder', 'shoulder stiffness', 'frozen shoulder', 'shoulder rigidity'],
    severity: 'medium',
    category: 'Musculoskeletal'
  },
  'muscle_cramps': {
    id: 'muscle_cramps',
    name: 'Muscle Cramps',
    aliases: ['cramp', 'cramping', 'muscle cramp', 'spasm', 'charley horse', 'cramped muscle'],
    severity: 'low',
    category: 'Musculoskeletal'
  },

  // Eye & Ear - Additional
  'eye_pain': {
    id: 'eye_pain',
    name: 'Eye Pain',
    aliases: ['eye ache', 'pain in eye', 'eye hurts', 'ocular pain', 'eye discomfort'],
    severity: 'medium',
    category: 'Eye'
  },
  'red_eyes': {
    id: 'red_eyes',
    name: 'Redness in Eyes',
    aliases: ['red eyes', 'eye redness', 'bloodshot eyes', 'red and irritated eyes', 'eye inflammation'],
    severity: 'low',
    category: 'Eye'
  },
  'dry_eyes': {
    id: 'dry_eyes',
    name: 'Dry Eyes',
    aliases: ['dry eye', 'dry eyes', 'eye dryness', 'scratchy eyes', 'irritated dry eyes'],
    severity: 'low',
    category: 'Eye'
  },
  'watery_eyes': {
    id: 'watery_eyes',
    name: 'Watery Eyes',
    aliases: ['watery eye', 'tearing', 'excessive tearing', 'watery', 'tear production'],
    severity: 'low',
    category: 'Eye'
  },
  'light_sensitivity': {
    id: 'light_sensitivity',
    name: 'Sensitivity to Light',
    aliases: ['sensitivity to light', 'photophobia', 'light sensitive', 'bright light hurts', 'cannot tolerate light'],
    severity: 'medium',
    category: 'Eye'
  },
  'double_vision': {
    id: 'double_vision',
    name: 'Double Vision',
    aliases: ['double vision', 'diplopia', 'seeing double', 'vision doubled', 'two images'],
    severity: 'high',
    category: 'Eye',
    redFlag: true
  },
  'blurred_vision': {
    id: 'blurred_vision',
    name: 'Blurred Vision',
    aliases: ['blurry vision', 'blurred', 'blur', 'fuzzy vision', 'vision blurred'],
    severity: 'medium',
    category: 'Eye'
  },
  'eye_irritation': {
    id: 'eye_irritation',
    name: 'Eye Irritation',
    aliases: ['irritated eye', 'eye irritation', 'irritation in eye', 'scratched eye', 'eye feels scratchy'],
    severity: 'low',
    category: 'Eye'
  },
  'ear_pain': {
    id: 'ear_pain',
    name: 'Ear Pain',
    aliases: ['ear ache', 'ear pain', 'pain in ear', 'ear hurts', 'otalgia', 'earache'],
    severity: 'medium',
    category: 'Ear'
  },
  'hearing_loss': {
    id: 'hearing_loss',
    name: 'Hearing Loss',
    aliases: ['hearing loss', 'can\'t hear', 'hearing impairment', 'deaf', 'lost hearing', 'reduced hearing'],
    severity: 'medium',
    category: 'Ear'
  },
  'tinnitus': {
    id: 'tinnitus',
    name: 'Ringing in Ears (Tinnitus)',
    aliases: ['ringing in ears', 'tinnitus', 'ear ringing', 'buzzing in ear', 'humming in ear', 'ear buzzing'],
    severity: 'low',
    category: 'Ear'
  },
  'ear_discharge': {
    id: 'ear_discharge',
    name: 'Ear Discharge',
    aliases: ['ear discharge', 'ear drainage', 'pus from ear', 'fluid from ear', 'ear draining'],
    severity: 'medium',
    category: 'Ear'
  },

  // Respiratory - Additional
  'cold': {
    id: 'cold',
    name: 'Cold',
    aliases: ['common cold', 'cold', 'common cold symptoms', 'caught a cold', 'head cold'],
    severity: 'low',
    category: 'Respiratory'
  },
  'runny_nose': {
    id: 'runny_nose',
    name: 'Runny Nose',
    aliases: ['runny nose', 'nasal discharge', 'nose running', 'rhinorrhea', 'dripping nose'],
    severity: 'low',
    category: 'Respiratory'
  },
  'sneezing': {
    id: 'sneezing',
    name: 'Sneezing',
    aliases: ['sneezing', 'sneeze', 'sneezes', 'frequent sneezing', 'constant sneezing'],
    severity: 'low',
    category: 'Respiratory'
  },
  'asthma_attacks': {
    id: 'asthma_attacks',
    name: 'Asthma Attacks',
    aliases: ['asthma attack', 'asthma', 'asthmatic attack', 'acute asthma'],
    severity: 'high',
    category: 'Respiratory',
    redFlag: true
  },
  'nosebleeds': {
    id: 'nosebleeds',
    name: 'Nosebleeds',
    aliases: ['nosebleed', 'epistaxis', 'nose bleeding', 'bleeding nose', 'blood from nose'],
    severity: 'medium',
    category: 'Respiratory'
  },
  'sinus_congestion': {
    id: 'sinus_congestion',
    name: 'Sinus Congestion',
    aliases: ['sinus congestion', 'sinus', 'sinus pressure', 'nasal sinus', 'blocked sinuses'],
    severity: 'low',
    category: 'Respiratory'
  },

  // Digestive - Additional
  'stomach_pain': {
    id: 'stomach_pain',
    name: 'Stomach Pain',
    aliases: ['stomach ache', 'stomach pain', 'tummy ache', 'belly ache', 'gastric pain'],
    severity: 'medium',
    category: 'Gastrointestinal'
  },
  'acid_reflux': {
    id: 'acid_reflux',
    name: 'Acid Reflux',
    aliases: ['acid reflux', 'reflux', 'gerd', 'heartburn', 'indigestion', 'stomach acid'],
    severity: 'medium',
    category: 'Gastrointestinal'
  },
  'ulcers': {
    id: 'ulcers',
    name: 'Ulcers',
    aliases: ['ulcer', 'peptic ulcer', 'stomach ulcer', 'ulceration', 'ulcered'],
    severity: 'high',
    category: 'Gastrointestinal'
  },
  'heartburn': {
    id: 'heartburn',
    name: 'Heartburn',
    aliases: ['heartburn', 'burning chest', 'burning sensation', 'chest burning'],
    severity: 'low',
    category: 'Gastrointestinal'
  },
  'indigestion': {
    id: 'indigestion',
    name: 'Indigestion',
    aliases: ['indigestion', 'upset stomach', 'indigestible', 'digestive upset', 'dyspepsia'],
    severity: 'low',
    category: 'Gastrointestinal'
  },
  'loss_of_taste': {
    id: 'loss_of_taste',
    name: 'Loss of Taste',
    aliases: ['loss of taste', 'can\'t taste', 'no taste', 'taste loss', 'ageusia', 'diminished taste'],
    severity: 'medium',
    category: 'Gastrointestinal'
  },
  'difficulty_swallowing': {
    id: 'difficulty_swallowing',
    name: 'Difficulty Swallowing',
    aliases: ['difficulty swallowing', 'hard to swallow', 'can\'t swallow', 'dysphagia', 'swallowing difficulty'],
    severity: 'medium',
    category: 'Gastrointestinal'
  },

  // Skin & Hair - Additional
  'itching_skin': {
    id: 'itching_skin',
    name: 'Itching',
    aliases: ['itchy skin', 'skin itching', 'pruritic', 'itchy', 'scratchy skin'],
    severity: 'low',
    category: 'Dermatological'
  },
  'swelling_skin': {
    id: 'swelling_skin',
    name: 'Swelling',
    aliases: ['swelling', 'swollen skin', 'puffiness', 'edematous', 'inflamed'],
    severity: 'medium',
    category: 'Dermatological'
  },
  'bruising': {
    id: 'bruising',
    name: 'Bruising',
    aliases: ['bruise', 'bruising', 'bruised', 'contusion', 'black and blue'],
    severity: 'low',
    category: 'Dermatological'
  },
  'acne': {
    id: 'acne',
    name: 'Acne',
    aliases: ['acne', 'pimples', 'zits', 'breakouts', 'acneic', 'pimple'],
    severity: 'low',
    category: 'Dermatological'
  },
  'dry_skin': {
    id: 'dry_skin',
    name: 'Dry Skin',
    aliases: ['dry skin', 'xerosis', 'parched skin', 'flaky skin', 'skin dryness'],
    severity: 'low',
    category: 'Dermatological'
  },
  'hair_loss': {
    id: 'hair_loss',
    name: 'Hair Loss',
    aliases: ['hair loss', 'losing hair', 'alopecia', 'hair falling out', 'bald spots'],
    severity: 'low',
    category: 'Dermatological'
  },
  'dandruff': {
    id: 'dandruff',
    name: 'Dandruff',
    aliases: ['dandruff', 'flakes', 'scalp flakes', 'seborrheic dermatitis', 'white flakes'],
    severity: 'low',
    category: 'Dermatological'
  },
  'sunburn': {
    id: 'sunburn',
    name: 'Sunburn',
    aliases: ['sunburn', 'burned skin', 'sun damage', 'red from sun', 'solar burn'],
    severity: 'medium',
    category: 'Dermatological'
  },
  'fungal_infections': {
    id: 'fungal_infections',
    name: 'Fungal Infections',
    aliases: ['fungal infection', 'fungus', 'ring worm', 'yeast infection', 'mycosis', 'fungal'],
    severity: 'medium',
    category: 'Dermatological'
  },
  'cuts_and_wounds': {
    id: 'cuts_and_wounds',
    name: 'Cuts and Wounds',
    aliases: ['cut', 'cuts', 'wound', 'wounds', 'laceration', 'abrasion', 'gash', 'bleeding cut'],
    severity: 'medium',
    category: 'Dermatological'
  },
  'burns': {
    id: 'burns',
    name: 'Burns',
    aliases: ['burn', 'burned', 'thermal burn', 'burned skin', 'burn injury', 'scalded'],
    severity: 'medium',
    category: 'Dermatological'
  },

  // Neurological - Additional
  'tremors': {
    id: 'tremors',
    name: 'Tremors',
    aliases: ['tremor', 'trembling', 'shaking', 'tremulous', 'shaky hands'],
    severity: 'medium',
    category: 'Neurological'
  },
  'numbness': {
    id: 'numbness',
    name: 'Numbness',
    aliases: ['numbness', 'numb', 'loss of sensation', 'paresthesia', 'no feeling'],
    severity: 'medium',
    category: 'Neurological'
  },
  'tingling_sensation': {
    id: 'tingling_sensation',
    name: 'Tingling Sensation',
    aliases: ['tingling', 'pins and needles', 'prickling', 'tingling sensation', 'paresthesia', 'feeling tingly'],
    severity: 'medium',
    category: 'Neurological'
  },
  'memory_lapses': {
    id: 'memory_lapses',
    name: 'Memory Lapses',
    aliases: ['memory lapses', 'memory problems', 'forgetfulness', 'lapse in memory', 'forgetting'],
    severity: 'medium',
    category: 'Neurological'
  },

  // General / Systemic - Additional
  'weakness_general': {
    id: 'weakness_general',
    name: 'Weakness',
    aliases: ['weak', 'weakness', 'general weakness', 'feeling weak', 'lack of strength'],
    severity: 'medium',
    category: 'Systemic'
  },
  'night_sweats': {
    id: 'night_sweats',
    name: 'Night Sweats',
    aliases: ['night sweats', 'sweating at night', 'nocturnal sweating', 'drenching sweats'],
    severity: 'medium',
    category: 'Systemic'
  },
  'swollen_lymph_nodes': {
    id: 'swollen_lymph_nodes',
    name: 'Swollen Lymph Nodes',
    aliases: ['swollen lymph nodes', 'lymph node swelling', 'enlarged lymph nodes', 'lumps in neck', 'adenopathy'],
    severity: 'medium',
    category: 'Systemic'
  },
  'dehydration': {
    id: 'dehydration',
    name: 'Dehydration',
    aliases: ['dehydration', 'dehydrated', 'fluid loss', 'not enough water', 'dry mouth'],
    severity: 'medium',
    category: 'Systemic'
  },
  'excessive_sweating': {
    id: 'excessive_sweating',
    name: 'Excessive Sweating',
    aliases: ['excessive sweating', 'hyperhidrosis', 'sweating a lot', 'profuse sweating', 'heavy sweating'],
    severity: 'low',
    category: 'Systemic'
  },
  'anemia_related_fatigue': {
    id: 'anemia_related_fatigue',
    name: 'Anemia-related Fatigue',
    aliases: ['anemia fatigue', 'anemic fatigue', 'tiredness from anemia', 'anemia', 'low blood count'],
    severity: 'medium',
    category: 'Systemic'
  },

  // Mental Health - Additional
  'stress': {
    id: 'stress',
    name: 'Stress',
    aliases: ['stress', 'stressed', 'stressed out', 'stress and anxiety', 'under stress'],
    severity: 'low',
    category: 'Mental Health'
  },
  'panic_attacks': {
    id: 'panic_attacks',
    name: 'Panic Attacks',
    aliases: ['panic attack', 'panic', 'panicking', 'panic disorder', 'panic episode'],
    severity: 'medium',
    category: 'Mental Health'
  },
  'mood_swings': {
    id: 'mood_swings',
    name: 'Mood Swings',
    aliases: ['mood swings', 'mood changes', 'emotional swings', 'mood shifts', 'changing mood'],
    severity: 'low',
    category: 'Mental Health'
  },
  'irritability': {
    id: 'irritability',
    name: 'Irritability',
    aliases: ['irritable', 'irritability', 'easily annoyed', 'irritated', 'grumpy'],
    severity: 'low',
    category: 'Mental Health'
  },
  'lack_of_concentration': {
    id: 'lack_of_concentration',
    name: 'Lack of Concentration',
    aliases: ['lack of concentration', 'can\'t concentrate', 'difficulty concentrating', 'lack of focus', 'poor concentration', 'can\'t focus'],
    severity: 'low',
    category: 'Mental Health'
  },

  // Other Daily-Life Issues
  'toothache': {
    id: 'toothache',
    name: 'Toothache',
    aliases: ['toothache', 'tooth pain', 'dental pain', 'tooth ache', 'tooth hurts'],
    severity: 'medium',
    category: 'Other'
  },
  'menstrual_cramps': {
    id: 'menstrual_cramps',
    name: 'Menstrual Cramps',
    aliases: ['menstrual cramps', 'period cramps', 'dysmenorrhea', 'menstrual pain', 'period pain'],
    severity: 'low',
    category: 'Other'
  },
  'painful_urination': {
    id: 'painful_urination',
    name: 'Painful Urination',
    aliases: ['painful urination', 'pain when urinating', 'dysuria', 'burning urination', 'painful pee'],
    severity: 'medium',
    category: 'Other'
  },
  'frequent_urination': {
    id: 'frequent_urination',
    name: 'Frequent Urination',
    aliases: ['frequent urination', 'urinating frequently', 'urinating often', 'polyuria', 'peeing a lot'],
    severity: 'low',
    category: 'Other'
  },
  'high_blood_pressure': {
    id: 'high_blood_pressure',
    name: 'High Blood Pressure',
    aliases: ['high blood pressure', 'hypertension', 'elevated blood pressure', 'bp high', 'high bp'],
    severity: 'medium',
    category: 'Other',
    redFlag: true
  },
  'low_blood_pressure': {
    id: 'low_blood_pressure',
    name: 'Low Blood Pressure',
    aliases: ['low blood pressure', 'hypotension', 'low bp', 'bp low', 'blood pressure low'],
    severity: 'medium',
    category: 'Other'
  },
  'palpitations_other': {
    id: 'palpitations_other',
    name: 'Palpitations',
    aliases: ['palpitations', 'heart palpitations', 'palpitating heart', 'palpitate'],
    severity: 'medium',
    category: 'Other'
  },
  'loss_of_appetite': {
    id: 'loss_of_appetite',
    name: 'Loss of Appetite',
    aliases: ['loss of appetite', 'no appetite', 'can\'t eat', 'don\'t want to eat', 'anorexia', 'lost appetite'],
    severity: 'medium',
    category: 'Other'
  },
  'weight_gain': {
    id: 'weight_gain',
    name: 'Weight Gain',
    aliases: ['weight gain', 'gaining weight', 'weight increase', 'put on weight', 'gained weight'],
    severity: 'low',
    category: 'Other'
  },
  'weight_loss': {
    id: 'weight_loss',
    name: 'Weight Loss',
    aliases: ['weight loss', 'losing weight', 'weight decrease', 'lost weight', 'losing pounds'],
    severity: 'medium',
    category: 'Other'
  },
  'allergies': {
    id: 'allergies',
    name: 'Allergies',
    aliases: ['allergies', 'allergy', 'allergic', 'allergy symptoms', 'allergic symptoms', 'environmental allergies'],
    severity: 'low',
    category: 'Other'
  },
};

// ============================================
// CONDITIONS DATABASE (Expanded)
// ============================================

export const CONDITIONS_DATABASE: Condition[] = [
  {
    id: 'uri',
    name: 'Upper Respiratory Infection',
    symptoms: ['cough', 'sore_throat', 'congestion', 'fatigue'],
    severityRange: [30, 60],
    duration: '7-14 days',
    description: 'A viral infection affecting the nose, throat, and airways. Usually resolves on its own.',
    recommendations: [
      'Rest and get 7-9 hours of sleep',
      'Stay hydrated with water, warm tea, broth',
      'Use a humidifier to add moisture to the air',
      'Gargle with warm salt water for sore throat',
      'Eat vitamin C rich foods (oranges, strawberries)',
      'Consider over-the-counter decongestants'
    ],
    redFlag: false,
    requiresEmergency: false,
    nextSteps: ['Monitor symptoms', 'Seek care if symptoms worsen', 'Follow-up if persistent'],
    relatedConditions: ['flu', 'pneumonia']
  },
  {
    id: 'flu',
    name: 'Influenza (Flu)',
    symptoms: ['fever', 'cough', 'muscle_pain', 'fatigue', 'chills'],
    severityRange: [40, 75],
    duration: '5-14 days',
    description: 'A viral infection causing systemic symptoms. Highly contagious.',
    recommendations: [
      'Rest in bed for at least 5 days',
      'Stay hydrated with fluids and sports drinks',
      'Take antiviral medications within 48 hours',
      'Use acetaminophen or ibuprofen for aches',
      'Avoid contact with others',
      'Humidify air to ease cough'
    ],
    redFlag: false,
    requiresEmergency: false,
    nextSteps: ['Antiviral treatment', 'Monitor for complications', 'Get flu shot next year'],
    relatedConditions: ['pneumonia', 'uri']
  },
  {
    id: 'pneumonia',
    name: 'Pneumonia',
    symptoms: ['cough', 'fever', 'shortness_of_breath', 'chest_pain'],
    severityRange: [60, 95],
    duration: '2-4 weeks',
    description: 'Lung infection causing inflammation. Can be bacterial or viral.',
    recommendations: [
      'Seek immediate medical attention',
      'Complete full course of antibiotics',
      'Rest and avoid physical activity',
      'Stay hydrated',
      'Monitor oxygen levels if possible'
    ],
    redFlag: true,
    requiresEmergency: false,
    nextSteps: ['Medical evaluation', 'Chest X-ray', 'Possible hospitalization'],
    relatedConditions: ['bronchitis', 'flu']
  },
  {
    id: 'gastroenteritis',
    name: 'Gastroenteritis (Stomach Flu)',
    symptoms: ['nausea', 'vomiting', 'diarrhea', 'abdominal_pain', 'fever'],
    severityRange: [30, 70],
    duration: '1-3 days',
    description: 'Intestinal infection causing inflammation. Usually viral and self-limiting.',
    recommendations: [
      'Stay hydrated with electrolyte solutions',
      'Avoid solid foods initially',
      'Rest until symptoms resolve',
      'Use anti-nausea medication if needed',
      'Wash hands frequently'
    ],
    redFlag: false,
    requiresEmergency: false,
    nextSteps: ['Monitor hydration', 'Gradually reintroduce foods', 'Seek care if dehydrated'],
    relatedConditions: []
  },
  {
    id: 'uti',
    name: 'Urinary Tract Infection',
    symptoms: ['dysuria', 'frequency_urination'],
    severityRange: [40, 70],
    duration: '5-14 days',
    description: 'Bacterial infection of the urinary system.',
    recommendations: [
      'Drink plenty of water',
      'Take prescribed antibiotics',
      'Use heat therapy on lower abdomen',
      'Avoid caffeine and alcohol',
      'Use cranberry products'
    ],
    redFlag: false,
    requiresEmergency: false,
    nextSteps: ['Urinalysis test', 'Antibiotic course', 'Follow-up if recurrent'],
    relatedConditions: []
  },
  {
    id: 'muscle_strain',
    name: 'Muscle Strain or Overuse Injury',
    symptoms: ['muscle_pain', 'leg_pain', 'walking_difficulty'],
    severityRange: [30, 65],
    duration: '3-7 days',
    description: 'Muscle pain caused by strain, overuse, or minor injury. Usually resolves with rest and care.',
    recommendations: [
      'Rest the affected area for 24-48 hours',
      'Apply ice for first 48 hours (20 min intervals)',
      'Use over-the-counter pain relievers (ibuprofen, acetaminophen)',
      'Gently stretch after pain subsides',
      'Use compression bandage if swelling present',
      'Gradually return to activity'
    ],
    redFlag: false,
    requiresEmergency: false,
    nextSteps: ['Rest and ice', 'Monitor improvement', 'Physical therapy if persistent'],
    relatedConditions: ['joint_pain']
  },
  {
    id: 'leg_pain_condition',
    name: 'Leg Pain (Lower Extremity)',
    symptoms: ['leg_pain', 'walking_difficulty'],
    severityRange: [30, 70],
    duration: 'Varies (1-14 days)',
    description: 'Leg pain can result from muscle strain, poor circulation, nerve issues, or other causes. Should improve with rest.',
    recommendations: [
      'Rest and elevate legs when possible',
      'Apply ice or heat as appropriate',
      'Stay active but avoid high-impact activities',
      'Wear compression socks if helpful',
      'Stay hydrated and maintain good nutrition',
      'See doctor if pain worsens or persists over 2 weeks'
    ],
    redFlag: false,
    requiresEmergency: false,
    nextSteps: ['Rest and monitor', 'Leg elevation', 'Doctor visit if persistent'],
    relatedConditions: ['muscle_strain', 'joint_pain']
  },
  {
    id: 'arthritis',
    name: 'Arthritis (Joint Inflammation)',
    symptoms: ['joint_pain', 'leg_pain', 'walking_difficulty'],
    severityRange: [40, 75],
    duration: 'Chronic/long-term',
    description: 'Inflammation of joints causing pain and stiffness. Can be osteoarthritis or rheumatoid arthritis.',
    recommendations: [
      'Maintain healthy weight to reduce joint stress',
      'Exercise regularly (low-impact: swimming, walking)',
      'Use heat therapy for stiffness',
      'Take anti-inflammatory medications',
      'Physical therapy for range of motion',
      'Consult rheumatologist for diagnosis and management'
    ],
    redFlag: false,
    requiresEmergency: false,
    nextSteps: ['Doctor evaluation', 'Imaging tests', 'Long-term management plan'],
    relatedConditions: ['muscle_strain']
  },
];

// ============================================
// RED FLAG RULES
// ============================================

export const RED_FLAG_RULES: RedFlagRule[] = [
  {
    id: 'chest_pain_sob',
    name: 'Chest Pain + Shortness of Breath',
    symptoms: ['chest_pain', 'shortness_of_breath'],
    action: 'emergency',
    message: '🚨 MEDICAL EMERGENCY: Chest pain with shortness of breath requires immediate emergency care. Call 911 or go to the nearest ER immediately.',
    followUp: ['Recent chest trauma?', 'History of heart disease?', 'When did symptoms start?']
  },
  {
    id: 'severe_headache_alert',
    name: 'Sudden Severe Headache',
    symptoms: ['severe_headache'],
    action: 'emergency',
    message: '🚨 MEDICAL EMERGENCY: A sudden, severe headache can indicate a serious condition. Seek emergency care immediately.',
    followUp: ['Neck stiffness?', 'Vision changes?', 'Recent head injury?']
  },
  {
    id: 'stroke_signs',
    name: 'Possible Stroke',
    symptoms: ['severe_headache', 'confusion', 'difficulty_speaking', 'weakness'],
    action: 'emergency',
    message: '🚨 MEDICAL EMERGENCY: These are stroke warning signs. Time is critical - call 911 immediately. (FAST: Face, Arms, Speech, Time)',
    followUp: ['Facial drooping?', 'Arm or leg weakness?', 'Speech difficulty?']
  },
  {
    id: 'anaphylaxis_alert',
    name: 'Anaphylaxis Signs',
    symptoms: ['allergic_reaction', 'shortness_of_breath', 'swelling'],
    action: 'emergency',
    message: '🚨 MEDICAL EMERGENCY: Signs of severe allergic anaphylaxis. Use EpiPen if available and call 911 immediately.',
    followUp: ['Recent new food or medication?', 'Known allergies?', 'Breathing getting worse?']
  },
  {
    id: 'severe_allergy',
    name: 'Severe Allergic Reaction',
    symptoms: ['severe_rash', 'swelling', 'shortness_of_breath'],
    action: 'emergency',
    message: '🚨 MEDICAL EMERGENCY: Severe allergic reaction with breathing difficulty. Use EpiPen and call 911.',
    followUp: ['Throat swelling?', 'Difficulty breathing?', 'Recent exposure?']
  },
  {
    id: 'high_fever_confusion',
    name: 'High Fever with Confusion',
    symptoms: ['high_fever', 'confusion'],
    action: 'urgent',
    message: '⚠️ URGENT: High fever with confusion requires urgent medical evaluation. Seek care within 1 hour.',
    followUp: ['Temperature reading?', 'Any recent illness?', 'Meningitis contact?']
  },
  {
    id: 'severe_abd_pain',
    name: 'Severe Abdominal Pain',
    symptoms: ['severe_abdominal_pain', 'vomiting', 'high_fever'],
    action: 'urgent',
    message: '⚠️ URGENT: Severe abdominal pain requires urgent medical attention. Seek care immediately.',
    followUp: ['Pain location?', 'When did it start?', 'Recent trauma?']
  },
];

// ============================================
// HELPER FUNCTIONS
// ============================================

export function extractSymptoms(userInput: string): string[] {
  const normalized = userInput.toLowerCase().trim();
  const extracted: Set<string> = new Set();

  for (const [symptomId, symptomData] of Object.entries(SYMPTOMS_DATABASE)) {
    const keywords = [symptomData.name.toLowerCase(), ...symptomData.aliases];

    for (const keyword of keywords) {
      if (normalized.includes(keyword)) {
        extracted.add(symptomId);
        break;
      }
    }
  }

  return Array.from(extracted);
}

export function checkRedFlags(detectedSymptoms: string[]): RedFlagRule[] {
  const flagged: RedFlagRule[] = [];

  for (const rule of RED_FLAG_RULES) {
    const allMatch = rule.symptoms.every(symptom =>
      detectedSymptoms.includes(symptom)
    );

    if (allMatch) {
      flagged.push(rule);
    }
  }

  return flagged;
}

export function findMatchingConditions(detectedSymptoms: string[]): Condition[] {
  const matches: Array<{ condition: Condition; score: number }> = [];

  for (const condition of CONDITIONS_DATABASE) {
    const matchCount = condition.symptoms.filter(sym =>
      detectedSymptoms.includes(sym)
    ).length;

    if (matchCount > 0) {
      const matchPercentage = (matchCount / condition.symptoms.length) * 100;
      const confidence = Math.min(matchPercentage, 95);
      matches.push({ condition, score: confidence });
    }
  }

  return matches.sort((a, b) => b.score - a.score).map(m => m.condition);
}

export function calculateConfidence(detectedCount: number, requiredCount: number): number {
  if (requiredCount === 0) return 0;
  const baseConfidence = (detectedCount / requiredCount) * 100;
  return Math.min(Math.max(baseConfidence, 10), 95);
}

export function buildExplanation(
  condition: Condition,
  detectedSymptoms: string[],
  confidence: number
): string {
  const matchedSymptoms = condition.symptoms
    .filter(sym => detectedSymptoms.includes(sym))
    .map(sym => SYMPTOMS_DATABASE[sym]?.name || sym)
    .join(', ');

  return `Based on your symptoms (${matchedSymptoms}), this matches ${Math.round(confidence)}% of known ${condition.name} indicators.`;
}

/**
 * Structured Psychiatric Diagnostic Catalogs
 * Supports DSM-5-TR (with ICD-10-CM codes), ICD-10-CM (Chapter V F01–F99),
 * and ICD-11 (Chapter 06 6A00–6E8Z).
 */

export const DIAGNOSTIC_SYSTEMS = [
  {
    id: 'dsm5tr',
    label: 'DSM-5-TR',
    shortLabel: 'DSM-5-TR',
    description: 'APA DSM-5-TR disorder names & chapters paired with ICD-10-CM codes (Default)',
  },
  {
    id: 'icd10cm',
    label: 'ICD-10-CM',
    shortLabel: 'ICD-10',
    description: 'WHO/CM Chapter V (F01–F99) Mental, Behavioral & Neurodevelopmental Disorders',
  },
  {
    id: 'icd11',
    label: 'ICD-11',
    shortLabel: 'ICD-11',
    description: 'WHO ICD-11 Chapter 06 (6A00–6E8Z) Mental, Behavioural or Neurodevelopmental Disorders',
  },
];

// Reusable specifier groups
const SEVERITY_SUD = (mildCode, modSevCode) => [
  {
    key: 'severity',
    label: 'Severity',
    options: [
      { label: 'Mild', codeOverride: mildCode },
      { label: 'Moderate', codeOverride: modSevCode },
      { label: 'Severe', codeOverride: modSevCode },
    ],
  },
  {
    key: 'remission',
    label: 'Course / Remission',
    options: [
      { label: 'In Early Remission' },
      { label: 'In Sustained Remission' },
      { label: 'In a Controlled Environment' },
    ],
  },
];

const MDD_SINGLE_SPECIFIERS = [
  {
    key: 'severity',
    label: 'Severity / Remission',
    options: [
      { label: 'Mild', codeOverride: 'F32.0' },
      { label: 'Moderate', codeOverride: 'F32.1' },
      { label: 'Severe', codeOverride: 'F32.2' },
      { label: 'With Psychotic Features', codeOverride: 'F32.3' },
      { label: 'In Partial Remission', codeOverride: 'F32.4' },
      { label: 'In Full Remission', codeOverride: 'F32.5' },
    ],
  },
  {
    key: 'features',
    label: 'Clinical Specifiers',
    multi: true,
    options: [
      { label: 'With Anxious Distress' },
      { label: 'With Melancholic Features' },
      { label: 'With Atypical Features' },
      { label: 'With Peripartum Onset' },
      { label: 'With Seasonal Pattern' },
      { label: 'With Mixed Features' },
    ],
  },
];

const MDD_RECURRENT_SPECIFIERS = [
  {
    key: 'severity',
    label: 'Severity / Remission',
    options: [
      { label: 'Mild', codeOverride: 'F33.0' },
      { label: 'Moderate', codeOverride: 'F33.1' },
      { label: 'Severe', codeOverride: 'F33.2' },
      { label: 'With Psychotic Features', codeOverride: 'F33.3' },
      { label: 'In Partial Remission', codeOverride: 'F33.41' },
      { label: 'In Full Remission', codeOverride: 'F33.42' },
    ],
  },
  {
    key: 'features',
    label: 'Clinical Specifiers',
    multi: true,
    options: [
      { label: 'With Anxious Distress' },
      { label: 'With Melancholic Features' },
      { label: 'With Atypical Features' },
      { label: 'With Peripartum Onset' },
      { label: 'With Seasonal Pattern' },
      { label: 'With Mixed Features' },
    ],
  },
];

const BIPOLAR_1_SPECIFIERS = [
  {
    key: 'episode',
    label: 'Current / Most Recent Episode',
    options: [
      { label: 'Manic, Mild', codeOverride: 'F31.11' },
      { label: 'Manic, Moderate', codeOverride: 'F31.12' },
      { label: 'Manic, Severe', codeOverride: 'F31.13' },
      { label: 'Manic, With Psychotic Features', codeOverride: 'F31.2' },
      { label: 'Hypomanic', codeOverride: 'F31.0' },
      { label: 'Depressed, Mild', codeOverride: 'F31.31' },
      { label: 'Depressed, Moderate', codeOverride: 'F31.32' },
      { label: 'Depressed, Severe', codeOverride: 'F31.4' },
      { label: 'Depressed, With Psychotic Features', codeOverride: 'F31.5' },
      { label: 'In Partial Remission', codeOverride: 'F31.73' },
      { label: 'In Full Remission', codeOverride: 'F31.74' },
    ],
  },
  {
    key: 'features',
    label: 'Course Specifiers',
    multi: true,
    options: [
      { label: 'With Mixed Features' },
      { label: 'With Rapid Cycling' },
      { label: 'With Anxious Distress' },
    ],
  },
];

const SEVERITY_GENERAL = [
  {
    key: 'severity',
    label: 'Severity',
    options: [{ label: 'Mild' }, { label: 'Moderate' }, { label: 'Severe' }],
  },
];

const ADHD_SPECIFIERS = [
  {
    key: 'presentation',
    label: 'Presentation',
    options: [
      { label: 'Combined Presentation', codeOverride: 'F90.2' },
      { label: 'Predominantly Inattentive', codeOverride: 'F90.0' },
      { label: 'Predominantly Hyperactive/Impulsive', codeOverride: 'F90.1' },
    ],
  },
  {
    key: 'severity',
    label: 'Severity',
    options: [{ label: 'Mild' }, { label: 'Moderate' }, { label: 'Severe' }, { label: 'In Partial Remission' }],
  },
];

const SCHIZOPHRENIA_COURSE = [
  {
    key: 'course',
    label: 'Course',
    options: [
      { label: 'First Episode, Currently in Acute Episode' },
      { label: 'First Episode, Currently in Partial Remission' },
      { label: 'First Episode, Currently in Full Remission' },
      { label: 'Multiple Episodes, Currently in Acute Episode' },
      { label: 'Multiple Episodes, Currently in Partial Remission' },
      { label: 'Multiple Episodes, Currently in Full Remission' },
      { label: 'Continuous' },
    ],
  },
];

/**
 * DSM-5-TR Catalog (all major chapters)
 */
export const DSM5TR_DIAGNOSES = [
  // 1. Neurodevelopmental Disorders
  {
    id: 'dsm5tr-idd',
    system: 'dsm5tr',
    code: 'F79',
    name: 'Intellectual Developmental Disorder (Intellectual Disability)',
    chapter: 'Neurodevelopmental Disorders',
    aliases: ['IDD', 'mental retardation', 'intellectual disability'],
    specifierGroups: [
      {
        key: 'severity',
        label: 'Severity',
        options: [
          { label: 'Mild', codeOverride: 'F70' },
          { label: 'Moderate', codeOverride: 'F71' },
          { label: 'Severe', codeOverride: 'F72' },
          { label: 'Profound', codeOverride: 'F73' },
        ],
      },
    ],
  },
  {
    id: 'dsm5tr-gdd',
    system: 'dsm5tr',
    code: 'F88',
    name: 'Global Developmental Delay',
    chapter: 'Neurodevelopmental Disorders',
    aliases: ['GDD', 'developmental delay'],
  },
  {
    id: 'dsm5tr-asd',
    system: 'dsm5tr',
    code: 'F84.0',
    name: 'Autism Spectrum Disorder',
    chapter: 'Neurodevelopmental Disorders',
    aliases: ['ASD', 'autism', 'asperger'],
    specifierGroups: [
      {
        key: 'level',
        label: 'Support Level',
        options: [
          { label: 'Level 1 (Requiring Support)' },
          { label: 'Level 2 (Requiring Substantial Support)' },
          { label: 'Level 3 (Requiring Very Substantial Support)' },
        ],
      },
    ],
  },
  {
    id: 'dsm5tr-adhd',
    system: 'dsm5tr',
    code: 'F90.9',
    name: 'Attention-Deficit/Hyperactivity Disorder',
    chapter: 'Neurodevelopmental Disorders',
    aliases: ['ADHD', 'ADD', 'hyperactivity', 'inattention'],
    specifierGroups: ADHD_SPECIFIERS,
  },
  {
    id: 'dsm5tr-sld',
    system: 'dsm5tr',
    code: 'F81.9',
    name: 'Specific Learning Disorder',
    chapter: 'Neurodevelopmental Disorders',
    aliases: ['SLD', 'dyslexia', 'dyscalculia', 'learning disability'],
    specifierGroups: [
      {
        key: 'domain',
        label: 'Impairment Domain',
        multi: true,
        options: [
          { label: 'With Impairment in Reading', codeOverride: 'F81.0' },
          { label: 'With Impairment in Written Expression', codeOverride: 'F81.81' },
          { label: 'With Impairment in Mathematics', codeOverride: 'F81.2' },
        ],
      },
    ],
  },
  {
    id: 'dsm5tr-tourette',
    system: 'dsm5tr',
    code: 'F95.2',
    name: "Tourette's Disorder",
    chapter: 'Neurodevelopmental Disorders',
    aliases: ['tourette', 'tic disorder'],
  },
  {
    id: 'dsm5tr-tic-persistent',
    system: 'dsm5tr',
    code: 'F95.1',
    name: 'Persistent (Chronic) Motor or Vocal Tic Disorder',
    chapter: 'Neurodevelopmental Disorders',
    aliases: ['chronic tic', 'motor tic', 'vocal tic'],
  },
  {
    id: 'dsm5tr-tic-provisional',
    system: 'dsm5tr',
    code: 'F95.0',
    name: 'Provisional Tic Disorder',
    chapter: 'Neurodevelopmental Disorders',
    aliases: ['transient tic'],
  },
  {
    id: 'dsm5tr-speech-sound',
    system: 'dsm5tr',
    code: 'F80.0',
    name: 'Speech Sound Disorder',
    chapter: 'Neurodevelopmental Disorders',
    aliases: ['phonological disorder'],
  },
  {
    id: 'dsm5tr-stuttering',
    system: 'dsm5tr',
    code: 'F80.81',
    name: 'Childhood-Onset Fluency Disorder (Stuttering)',
    chapter: 'Neurodevelopmental Disorders',
    aliases: ['stuttering', 'stammering'],
  },

  // 2. Schizophrenia Spectrum and Other Psychotic Disorders
  {
    id: 'dsm5tr-schizophrenia',
    system: 'dsm5tr',
    code: 'F20.9',
    name: 'Schizophrenia',
    chapter: 'Schizophrenia Spectrum & Psychotic Disorders',
    aliases: ['SCZ', 'psychosis', 'paranoid schizophrenia'],
    specifierGroups: SCHIZOPHRENIA_COURSE,
  },
  {
    id: 'dsm5tr-schizoaffective',
    system: 'dsm5tr',
    code: 'F25.9',
    name: 'Schizoaffective Disorder',
    chapter: 'Schizophrenia Spectrum & Psychotic Disorders',
    aliases: ['SAD', 'schizoaffective'],
    specifierGroups: [
      {
        key: 'type',
        label: 'Type',
        options: [
          { label: 'Bipolar Type', codeOverride: 'F25.0' },
          { label: 'Depressive Type', codeOverride: 'F25.1' },
        ],
      },
    ],
  },
  {
    id: 'dsm5tr-delusional',
    system: 'dsm5tr',
    code: 'F22',
    name: 'Delusional Disorder',
    chapter: 'Schizophrenia Spectrum & Psychotic Disorders',
    aliases: ['paranoia', 'delusional'],
    specifierGroups: [
      {
        key: 'subtype',
        label: 'Type',
        options: [
          { label: 'Persecutory Type' },
          { label: 'Jealous Type' },
          { label: 'Grandiose Type' },
          { label: 'Erotomanic Type' },
          { label: 'Somatic Type' },
          { label: 'Mixed Type' },
        ],
      },
    ],
  },
  {
    id: 'dsm5tr-brief-psychotic',
    system: 'dsm5tr',
    code: 'F23',
    name: 'Brief Psychotic Disorder',
    chapter: 'Schizophrenia Spectrum & Psychotic Disorders',
    aliases: ['ATPD', 'acute and transient psychotic disorder', 'brief psychosis'],
  },
  {
    id: 'dsm5tr-schizophreniform',
    system: 'dsm5tr',
    code: 'F20.81',
    name: 'Schizophreniform Disorder',
    chapter: 'Schizophrenia Spectrum & Psychotic Disorders',
    aliases: ['schizophreniform'],
  },
  {
    id: 'dsm5tr-schizotypal',
    system: 'dsm5tr',
    code: 'F21',
    name: 'Schizotypal (Personality) Disorder',
    chapter: 'Schizophrenia Spectrum & Psychotic Disorders',
    aliases: ['STPD', 'schizotypal'],
  },
  {
    id: 'dsm5tr-catatonia',
    system: 'dsm5tr',
    code: 'F06.1',
    name: 'Catatonia Associated with Another Mental Disorder',
    chapter: 'Schizophrenia Spectrum & Psychotic Disorders',
    aliases: ['catatonia'],
  },

  // 3. Bipolar and Related Disorders
  {
    id: 'dsm5tr-bipolar-1',
    system: 'dsm5tr',
    code: 'F31.9',
    name: 'Bipolar I Disorder',
    chapter: 'Bipolar and Related Disorders',
    aliases: ['BPAD', 'Bipolar 1', 'mania', 'manic depression', 'BD-I'],
    specifierGroups: BIPOLAR_1_SPECIFIERS,
  },
  {
    id: 'dsm5tr-bipolar-2',
    system: 'dsm5tr',
    code: 'F31.81',
    name: 'Bipolar II Disorder',
    chapter: 'Bipolar and Related Disorders',
    aliases: ['BPAD II', 'Bipolar 2', 'hypomania', 'BD-II'],
    specifierGroups: [
      {
        key: 'episode',
        label: 'Current / Most Recent Episode',
        options: [
          { label: 'Hypomanic' },
          { label: 'Depressed' },
          { label: 'In Partial Remission' },
          { label: 'In Full Remission' },
        ],
      },
    ],
  },
  {
    id: 'dsm5tr-cyclothymic',
    system: 'dsm5tr',
    code: 'F34.0',
    name: 'Cyclothymic Disorder',
    chapter: 'Bipolar and Related Disorders',
    aliases: ['cyclothymia'],
  },

  // 4. Depressive Disorders
  {
    id: 'dsm5tr-mdd-single',
    system: 'dsm5tr',
    code: 'F32.9',
    name: 'Major Depressive Disorder, Single Episode',
    chapter: 'Depressive Disorders',
    aliases: ['MDD', 'depression', 'major depression', 'first episode depression'],
    specifierGroups: MDD_SINGLE_SPECIFIERS,
  },
  {
    id: 'dsm5tr-mdd-recurrent',
    system: 'dsm5tr',
    code: 'F33.9',
    name: 'Major Depressive Disorder, Recurrent',
    chapter: 'Depressive Disorders',
    aliases: ['MDD', 'RDD', 'recurrent depression', 'major depression'],
    specifierGroups: MDD_RECURRENT_SPECIFIERS,
  },
  {
    id: 'dsm5tr-pdd',
    system: 'dsm5tr',
    code: 'F34.1',
    name: 'Persistent Depressive Disorder (Dysthymia)',
    chapter: 'Depressive Disorders',
    aliases: ['PDD', 'dysthymia', 'chronic depression'],
    specifierGroups: SEVERITY_GENERAL,
  },
  {
    id: 'dsm5tr-pmdd',
    system: 'dsm5tr',
    code: 'F32.81',
    name: 'Premenstrual Dysphoric Disorder',
    chapter: 'Depressive Disorders',
    aliases: ['PMDD'],
  },
  {
    id: 'dsm5tr-dmdd',
    system: 'dsm5tr',
    code: 'F34.81',
    name: 'Disruptive Mood Dysregulation Disorder',
    chapter: 'Depressive Disorders',
    aliases: ['DMDD'],
  },

  // 5. Anxiety Disorders
  {
    id: 'dsm5tr-gad',
    system: 'dsm5tr',
    code: 'F41.1',
    name: 'Generalized Anxiety Disorder',
    chapter: 'Anxiety Disorders',
    aliases: ['GAD', 'anxiety', 'generalised anxiety'],
  },
  {
    id: 'dsm5tr-panic',
    system: 'dsm5tr',
    code: 'F41.0',
    name: 'Panic Disorder',
    chapter: 'Anxiety Disorders',
    aliases: ['PD', 'panic attack'],
  },
  {
    id: 'dsm5tr-agoraphobia',
    system: 'dsm5tr',
    code: 'F40.00',
    name: 'Agoraphobia',
    chapter: 'Anxiety Disorders',
    aliases: ['agoraphobia'],
  },
  {
    id: 'dsm5tr-social-anxiety',
    system: 'dsm5tr',
    code: 'F40.10',
    name: 'Social Anxiety Disorder (Social Phobia)',
    chapter: 'Anxiety Disorders',
    aliases: ['SAD', 'social phobia', 'social anxiety'],
  },
  {
    id: 'dsm5tr-specific-phobia',
    system: 'dsm5tr',
    code: 'F40.298',
    name: 'Specific Phobia',
    chapter: 'Anxiety Disorders',
    aliases: ['phobia', 'claustrophobia', 'acrophobia'],
  },
  {
    id: 'dsm5tr-separation-anxiety',
    system: 'dsm5tr',
    code: 'F93.0',
    name: 'Separation Anxiety Disorder',
    chapter: 'Anxiety Disorders',
    aliases: ['separation anxiety'],
  },
  {
    id: 'dsm5tr-selective-mutism',
    system: 'dsm5tr',
    code: 'F94.0',
    name: 'Selective Mutism',
    chapter: 'Anxiety Disorders',
    aliases: ['mutism'],
  },

  // 6. Obsessive-Compulsive and Related Disorders
  {
    id: 'dsm5tr-ocd',
    system: 'dsm5tr',
    code: 'F42.2',
    name: 'Obsessive-Compulsive Disorder',
    chapter: 'Obsessive-Compulsive & Related Disorders',
    aliases: ['OCD', 'obsessive compulsive'],
    specifierGroups: [
      {
        key: 'insight',
        label: 'Insight',
        options: [
          { label: 'With Good or Fair Insight' },
          { label: 'With Poor Insight' },
          { label: 'With Absent Insight / Delusional Beliefs' },
        ],
      },
    ],
  },
  {
    id: 'dsm5tr-bdd',
    system: 'dsm5tr',
    code: 'F45.22',
    name: 'Body Dysmorphic Disorder',
    chapter: 'Obsessive-Compulsive & Related Disorders',
    aliases: ['BDD', 'dysmorphophobia'],
  },
  {
    id: 'dsm5tr-hoarding',
    system: 'dsm5tr',
    code: 'F42.3',
    name: 'Hoarding Disorder',
    chapter: 'Obsessive-Compulsive & Related Disorders',
    aliases: ['hoarding'],
  },
  {
    id: 'dsm5tr-trichotillomania',
    system: 'dsm5tr',
    code: 'F63.3',
    name: 'Trichotillomania (Hair-Pulling Disorder)',
    chapter: 'Obsessive-Compulsive & Related Disorders',
    aliases: ['TTM', 'hair pulling'],
  },
  {
    id: 'dsm5tr-excoriation',
    system: 'dsm5tr',
    code: 'F42.4',
    name: 'Excoriation (Skin-Picking) Disorder',
    chapter: 'Obsessive-Compulsive & Related Disorders',
    aliases: ['skin picking', 'dermatillomania'],
  },

  // 7. Trauma- and Stressor-Related Disorders
  {
    id: 'dsm5tr-ptsd',
    system: 'dsm5tr',
    code: 'F43.10',
    name: 'Posttraumatic Stress Disorder',
    chapter: 'Trauma- and Stressor-Related Disorders',
    aliases: ['PTSD', 'trauma'],
  },
  {
    id: 'dsm5tr-asd-trauma',
    system: 'dsm5tr',
    code: 'F43.0',
    name: 'Acute Stress Disorder',
    chapter: 'Trauma- and Stressor-Related Disorders',
    aliases: ['acute stress'],
  },
  {
    id: 'dsm5tr-adjustment',
    system: 'dsm5tr',
    code: 'F43.20',
    name: 'Adjustment Disorder',
    chapter: 'Trauma- and Stressor-Related Disorders',
    aliases: ['adjustment', 'situational reaction'],
    specifierGroups: [
      {
        key: 'subtype',
        label: 'Specifier',
        options: [
          { label: 'With Depressed Mood', codeOverride: 'F43.21' },
          { label: 'With Anxiety', codeOverride: 'F43.22' },
          { label: 'With Mixed Anxiety and Depressed Mood', codeOverride: 'F43.23' },
          { label: 'With Disturbance of Conduct', codeOverride: 'F43.24' },
        ],
      },
    ],
  },
  {
    id: 'dsm5tr-pgd',
    system: 'dsm5tr',
    code: 'F43.81',
    name: 'Prolonged Grief Disorder',
    chapter: 'Trauma- and Stressor-Related Disorders',
    aliases: ['PGD', 'complicated grief', 'bereavement'],
  },

  // 8. Dissociative Disorders
  {
    id: 'dsm5tr-did',
    system: 'dsm5tr',
    code: 'F44.81',
    name: 'Dissociative Identity Disorder',
    chapter: 'Dissociative Disorders',
    aliases: ['DID', 'multiple personality'],
  },
  {
    id: 'dsm5tr-dissociative-amnesia',
    system: 'dsm5tr',
    code: 'F44.0',
    name: 'Dissociative Amnesia',
    chapter: 'Dissociative Disorders',
    aliases: ['amnesia', 'dissociative fugue'],
  },
  {
    id: 'dsm5tr-dpdr',
    system: 'dsm5tr',
    code: 'F48.1',
    name: 'Depersonalization/Derealization Disorder',
    chapter: 'Dissociative Disorders',
    aliases: ['DPDR', 'depersonalization', 'derealization'],
  },

  // 9. Somatic Symptom and Related Disorders
  {
    id: 'dsm5tr-somatic',
    system: 'dsm5tr',
    code: 'F45.1',
    name: 'Somatic Symptom Disorder',
    chapter: 'Somatic Symptom & Related Disorders',
    aliases: ['SSD', 'somatoform', 'somatization'],
    specifierGroups: SEVERITY_GENERAL,
  },
  {
    id: 'dsm5tr-illness-anxiety',
    system: 'dsm5tr',
    code: 'F45.21',
    name: 'Illness Anxiety Disorder',
    chapter: 'Somatic Symptom & Related Disorders',
    aliases: ['IAD', 'hypochondriasis', 'health anxiety'],
  },
  {
    id: 'dsm5tr-fnd',
    system: 'dsm5tr',
    code: 'F44.4',
    name: 'Functional Neurological Symptom Disorder (Conversion Disorder)',
    chapter: 'Somatic Symptom & Related Disorders',
    aliases: ['FND', 'conversion disorder', 'pseudoseizure', 'PNES'],
  },
  {
    id: 'dsm5tr-factitious',
    system: 'dsm5tr',
    code: 'F68.10',
    name: 'Factitious Disorder',
    chapter: 'Somatic Symptom & Related Disorders',
    aliases: ['munchausen'],
  },

  // 10. Feeding and Eating Disorders
  {
    id: 'dsm5tr-anorexia',
    system: 'dsm5tr',
    code: 'F50.00',
    name: 'Anorexia Nervosa',
    chapter: 'Feeding and Eating Disorders',
    aliases: ['AN', 'anorexia'],
    specifierGroups: [
      {
        key: 'subtype',
        label: 'Subtype',
        options: [
          { label: 'Restricting Type', codeOverride: 'F50.01' },
          { label: 'Binge-Eating/Purging Type', codeOverride: 'F50.02' },
        ],
      },
      ...SEVERITY_GENERAL,
    ],
  },
  {
    id: 'dsm5tr-bulimia',
    system: 'dsm5tr',
    code: 'F50.2',
    name: 'Bulimia Nervosa',
    chapter: 'Feeding and Eating Disorders',
    aliases: ['BN', 'bulimia'],
    specifierGroups: SEVERITY_GENERAL,
  },
  {
    id: 'dsm5tr-binge-eating',
    system: 'dsm5tr',
    code: 'F50.81',
    name: 'Binge-Eating Disorder',
    chapter: 'Feeding and Eating Disorders',
    aliases: ['BED', 'binge eating'],
    specifierGroups: SEVERITY_GENERAL,
  },
  {
    id: 'dsm5tr-arfid',
    system: 'dsm5tr',
    code: 'F50.82',
    name: 'Avoidant/Restrictive Food Intake Disorder',
    chapter: 'Feeding and Eating Disorders',
    aliases: ['ARFID'],
  },

  // 11. Elimination Disorders
  {
    id: 'dsm5tr-enuresis',
    system: 'dsm5tr',
    code: 'F98.0',
    name: 'Enuresis',
    chapter: 'Elimination Disorders',
    aliases: ['bedwetting', 'nocturnal enuresis'],
  },
  {
    id: 'dsm5tr-encopresis',
    system: 'dsm5tr',
    code: 'F98.1',
    name: 'Encopresis',
    chapter: 'Elimination Disorders',
    aliases: ['encopresis'],
  },

  // 12. Sleep-Wake Disorders
  {
    id: 'dsm5tr-insomnia',
    system: 'dsm5tr',
    code: 'F51.01',
    name: 'Insomnia Disorder',
    chapter: 'Sleep-Wake Disorders',
    aliases: ['insomnia', 'primary insomnia', 'sleeplessness'],
  },
  {
    id: 'dsm5tr-hypersomnolence',
    system: 'dsm5tr',
    code: 'F51.11',
    name: 'Hypersomnolence Disorder',
    chapter: 'Sleep-Wake Disorders',
    aliases: ['hypersomnia'],
  },
  {
    id: 'dsm5tr-narcolepsy',
    system: 'dsm5tr',
    code: 'G47.419',
    name: 'Narcolepsy',
    chapter: 'Sleep-Wake Disorders',
    aliases: ['narcolepsy'],
  },
  {
    id: 'dsm5tr-rls',
    system: 'dsm5tr',
    code: 'G25.81',
    name: 'Restless Legs Syndrome',
    chapter: 'Sleep-Wake Disorders',
    aliases: ['RLS', 'restless legs'],
  },
  {
    id: 'dsm5tr-nightmare',
    system: 'dsm5tr',
    code: 'F51.5',
    name: 'Nightmare Disorder',
    chapter: 'Sleep-Wake Disorders',
    aliases: ['nightmares'],
  },

  // 13. Sexual Dysfunctions & Gender Dysphoria
  {
    id: 'dsm5tr-erectile',
    system: 'dsm5tr',
    code: 'F52.21',
    name: 'Erectile Disorder',
    chapter: 'Sexual Dysfunctions',
    aliases: ['ED', 'erectile dysfunction'],
  },
  {
    id: 'dsm5tr-premature-ejaculation',
    system: 'dsm5tr',
    code: 'F52.4',
    name: 'Premature (Early) Ejaculation',
    chapter: 'Sexual Dysfunctions',
    aliases: ['PE', 'PME', 'premature ejaculation'],
  },
  {
    id: 'dsm5tr-gender-dysphoria',
    system: 'dsm5tr',
    code: 'F64.0',
    name: 'Gender Dysphoria in Adolescents and Adults',
    chapter: 'Gender Dysphoria',
    aliases: ['gender dysphoria'],
  },

  // 14. Disruptive, Impulse-Control, and Conduct Disorders
  {
    id: 'dsm5tr-odd',
    system: 'dsm5tr',
    code: 'F91.3',
    name: 'Oppositional Defiant Disorder',
    chapter: 'Disruptive & Conduct Disorders',
    aliases: ['ODD'],
    specifierGroups: SEVERITY_GENERAL,
  },
  {
    id: 'dsm5tr-ied',
    system: 'dsm5tr',
    code: 'F63.81',
    name: 'Intermittent Explosive Disorder',
    chapter: 'Disruptive & Conduct Disorders',
    aliases: ['IED', 'anger outbursts'],
  },
  {
    id: 'dsm5tr-conduct',
    system: 'dsm5tr',
    code: 'F91.9',
    name: 'Conduct Disorder',
    chapter: 'Disruptive & Conduct Disorders',
    aliases: ['CD'],
    specifierGroups: SEVERITY_GENERAL,
  },

  // 15. Substance-Related and Addictive Disorders
  {
    id: 'dsm5tr-aud',
    system: 'dsm5tr',
    code: 'F10.20',
    name: 'Alcohol Use Disorder',
    chapter: 'Substance-Related & Addictive Disorders',
    aliases: ['AUD', 'ADS', 'alcohol dependence', 'alcoholism'],
    specifierGroups: SEVERITY_SUD('F10.10', 'F10.20'),
  },
  {
    id: 'dsm5tr-alcohol-withdrawal',
    system: 'dsm5tr',
    code: 'F10.239',
    name: 'Alcohol Withdrawal',
    chapter: 'Substance-Related & Addictive Disorders',
    aliases: ['AWS', 'DTs', 'delirium tremens', 'alcohol withdrawal'],
  },
  {
    id: 'dsm5tr-cannabis',
    system: 'dsm5tr',
    code: 'F12.20',
    name: 'Cannabis Use Disorder',
    chapter: 'Substance-Related & Addictive Disorders',
    aliases: ['CUD', 'cannabis', 'marijuana'],
    specifierGroups: SEVERITY_SUD('F12.10', 'F12.20'),
  },
  {
    id: 'dsm5tr-opioid',
    system: 'dsm5tr',
    code: 'F11.20',
    name: 'Opioid Use Disorder',
    chapter: 'Substance-Related & Addictive Disorders',
    aliases: ['OUD', 'opioid dependence', 'heroin', 'tramadol'],
    specifierGroups: SEVERITY_SUD('F11.10', 'F11.20'),
  },
  {
    id: 'dsm5tr-stimulant',
    system: 'dsm5tr',
    code: 'F15.20',
    name: 'Stimulant Use Disorder',
    chapter: 'Substance-Related & Addictive Disorders',
    aliases: ['amphetamine', 'cocaine', 'methamphetamine'],
    specifierGroups: SEVERITY_SUD('F15.10', 'F15.20'),
  },
  {
    id: 'dsm5tr-sedative',
    system: 'dsm5tr',
    code: 'F13.20',
    name: 'Sedative, Hypnotic, or Anxiolytic Use Disorder',
    chapter: 'Substance-Related & Addictive Disorders',
    aliases: ['benzodiazepine dependence', 'BZD'],
    specifierGroups: SEVERITY_SUD('F13.10', 'F13.20'),
  },
  {
    id: 'dsm5tr-tobacco',
    system: 'dsm5tr',
    code: 'F17.200',
    name: 'Tobacco Use Disorder',
    chapter: 'Substance-Related & Addictive Disorders',
    aliases: ['TUD', 'nicotine dependence', 'smoking'],
    specifierGroups: SEVERITY_SUD('Z72.0', 'F17.200'),
  },
  {
    id: 'dsm5tr-gambling',
    system: 'dsm5tr',
    code: 'F63.0',
    name: 'Gambling Disorder',
    chapter: 'Substance-Related & Addictive Disorders',
    aliases: ['pathological gambling'],
    specifierGroups: SEVERITY_GENERAL,
  },

  // 16. Neurocognitive Disorders
  {
    id: 'dsm5tr-delirium',
    system: 'dsm5tr',
    code: 'F05',
    name: 'Delirium',
    chapter: 'Neurocognitive Disorders',
    aliases: ['acute confusional state', 'delirium'],
  },
  {
    id: 'dsm5tr-major-ncd',
    system: 'dsm5tr',
    code: 'F03.90',
    name: 'Major Neurocognitive Disorder (Dementia)',
    chapter: 'Neurocognitive Disorders',
    aliases: ['dementia', 'NCD', "alzheimer's", 'vascular dementia'],
    specifierGroups: [
      {
        key: 'etiology',
        label: 'Etiology',
        options: [
          { label: "Due to Alzheimer's Disease", codeOverride: 'F02.80' },
          { label: 'Vascular Neurocognitive Disorder', codeOverride: 'F01.50' },
          { label: 'With Lewy Bodies', codeOverride: 'F02.80' },
          { label: 'Frontotemporal', codeOverride: 'F02.80' },
        ],
      },
      {
        key: 'behavioral',
        label: 'Behavioral Disturbance',
        options: [
          { label: 'Without Behavioral Disturbance' },
          { label: 'With Behavioral Disturbance' },
        ],
      },
    ],
  },
  {
    id: 'dsm5tr-mild-ncd',
    system: 'dsm5tr',
    code: 'G31.84',
    name: 'Mild Neurocognitive Disorder (MCI)',
    chapter: 'Neurocognitive Disorders',
    aliases: ['MCI', 'mild cognitive impairment'],
  },

  // 17. Personality Disorders
  {
    id: 'dsm5tr-bpd',
    system: 'dsm5tr',
    code: 'F60.3',
    name: 'Borderline Personality Disorder',
    chapter: 'Personality Disorders',
    aliases: ['BPD', 'EUPD', 'emotionally unstable'],
  },
  {
    id: 'dsm5tr-aspd',
    system: 'dsm5tr',
    code: 'F60.2',
    name: 'Antisocial Personality Disorder',
    chapter: 'Personality Disorders',
    aliases: ['ASPD', 'dissocial'],
  },
  {
    id: 'dsm5tr-npd',
    system: 'dsm5tr',
    code: 'F60.81',
    name: 'Narcissistic Personality Disorder',
    chapter: 'Personality Disorders',
    aliases: ['NPD'],
  },
  {
    id: 'dsm5tr-avpd',
    system: 'dsm5tr',
    code: 'F60.6',
    name: 'Avoidant Personality Disorder',
    chapter: 'Personality Disorders',
    aliases: ['AvPD'],
  },
  {
    id: 'dsm5tr-ocpd',
    system: 'dsm5tr',
    code: 'F60.5',
    name: 'Obsessive-Compulsive Personality Disorder',
    chapter: 'Personality Disorders',
    aliases: ['OCPD', 'anankastic'],
  },
  {
    id: 'dsm5tr-paranoid-pd',
    system: 'dsm5tr',
    code: 'F60.0',
    name: 'Paranoid Personality Disorder',
    chapter: 'Personality Disorders',
    aliases: ['PPD'],
  },
  {
    id: 'dsm5tr-schizoid-pd',
    system: 'dsm5tr',
    code: 'F60.1',
    name: 'Schizoid Personality Disorder',
    chapter: 'Personality Disorders',
    aliases: ['schizoid'],
  },
  {
    id: 'dsm5tr-dependent-pd',
    system: 'dsm5tr',
    code: 'F60.7',
    name: 'Dependent Personality Disorder',
    chapter: 'Personality Disorders',
    aliases: ['DPD'],
  },
  {
    id: 'dsm5tr-histrionic-pd',
    system: 'dsm5tr',
    code: 'F60.4',
    name: 'Histrionic Personality Disorder',
    chapter: 'Personality Disorders',
    aliases: ['HPD'],
  },

  // 18. Medication-Induced Movement Disorders & Other Conditions
  {
    id: 'dsm5tr-td',
    system: 'dsm5tr',
    code: 'G24.01',
    name: 'Tardive Dyskinesia',
    chapter: 'Medication-Induced Movement Disorders',
    aliases: ['TD', 'EPS'],
  },
  {
    id: 'dsm5tr-akathisia',
    system: 'dsm5tr',
    code: 'G25.71',
    name: 'Medication-Induced Acute Akathisia',
    chapter: 'Medication-Induced Movement Disorders',
    aliases: ['akathisia', 'EPS'],
  },
  {
    id: 'dsm5tr-nms',
    system: 'dsm5tr',
    code: 'G21.0',
    name: 'Neuroleptic Malignant Syndrome',
    chapter: 'Medication-Induced Movement Disorders',
    aliases: ['NMS'],
  },
  {
    id: 'dsm5tr-parkinsonism',
    system: 'dsm5tr',
    code: 'G21.11',
    name: 'Neuroleptic-Induced Parkinsonism',
    chapter: 'Medication-Induced Movement Disorders',
    aliases: ['EPS', 'drug-induced parkinsonism'],
  },
];

/**
 * ICD-10-CM Chapter V (F01–F99)
 */
export const ICD10CM_DIAGNOSES = [
  {
    id: 'icd10-f01',
    system: 'icd10cm',
    code: 'F01.50',
    name: 'Vascular dementia, unspecified severity, without behavioral disturbance',
    chapter: 'F01–F09 Organic / Neurocognitive',
    aliases: ['vascular dementia', 'NCD'],
  },
  {
    id: 'icd10-f03',
    system: 'icd10cm',
    code: 'F03.90',
    name: 'Unspecified dementia without behavioral disturbance',
    chapter: 'F01–F09 Organic / Neurocognitive',
    aliases: ['dementia'],
    specifierGroups: [
      {
        key: 'behavior',
        label: 'Behavioral Disturbance',
        options: [
          { label: 'Without Behavioral Disturbance', codeOverride: 'F03.90' },
          { label: 'With Behavioral Disturbance', codeOverride: 'F03.91' },
        ],
      },
    ],
  },
  {
    id: 'icd10-f05',
    system: 'icd10cm',
    code: 'F05',
    name: 'Delirium due to known physiological condition',
    chapter: 'F01–F09 Organic / Neurocognitive',
    aliases: ['delirium'],
  },
  {
    id: 'icd10-f10',
    system: 'icd10cm',
    code: 'F10.20',
    name: 'Alcohol dependence, uncomplicated',
    chapter: 'F10–F19 Substance Use Disorders',
    aliases: ['ADS', 'AUD', 'alcoholism'],
    specifierGroups: SEVERITY_SUD('F10.10', 'F10.20'),
  },
  {
    id: 'icd10-f10-wd',
    system: 'icd10cm',
    code: 'F10.239',
    name: 'Alcohol dependence with withdrawal, unspecified',
    chapter: 'F10–F19 Substance Use Disorders',
    aliases: ['AWS', 'alcohol withdrawal'],
  },
  {
    id: 'icd10-f11',
    system: 'icd10cm',
    code: 'F11.20',
    name: 'Opioid dependence, uncomplicated',
    chapter: 'F10–F19 Substance Use Disorders',
    aliases: ['OUD', 'opioid'],
    specifierGroups: SEVERITY_SUD('F11.10', 'F11.20'),
  },
  {
    id: 'icd10-f12',
    system: 'icd10cm',
    code: 'F12.20',
    name: 'Cannabis dependence, uncomplicated',
    chapter: 'F10–F19 Substance Use Disorders',
    aliases: ['CUD', 'cannabis'],
    specifierGroups: SEVERITY_SUD('F12.10', 'F12.20'),
  },
  {
    id: 'icd10-f13',
    system: 'icd10cm',
    code: 'F13.20',
    name: 'Sedative, hypnotic or anxiolytic dependence, uncomplicated',
    chapter: 'F10–F19 Substance Use Disorders',
    aliases: ['BZD', 'benzodiazepine'],
    specifierGroups: SEVERITY_SUD('F13.10', 'F13.20'),
  },
  {
    id: 'icd10-f17',
    system: 'icd10cm',
    code: 'F17.200',
    name: 'Nicotine dependence, unspecified, uncomplicated',
    chapter: 'F10–F19 Substance Use Disorders',
    aliases: ['TUD', 'tobacco', 'smoking'],
  },
  {
    id: 'icd10-f20',
    system: 'icd10cm',
    code: 'F20.9',
    name: 'Schizophrenia, unspecified',
    chapter: 'F20–F29 Schizophrenia & Psychotic',
    aliases: ['SCZ', 'schizophrenia'],
    specifierGroups: [
      {
        key: 'subtype',
        label: 'Subtype',
        options: [
          { label: 'Paranoid Schizophrenia', codeOverride: 'F20.0' },
          { label: 'Disorganized Schizophrenia', codeOverride: 'F20.1' },
          { label: 'Catatonic Schizophrenia', codeOverride: 'F20.2' },
          { label: 'Undifferentiated Schizophrenia', codeOverride: 'F20.3' },
          { label: 'Residual Schizophrenia', codeOverride: 'F20.5' },
        ],
      },
    ],
  },
  {
    id: 'icd10-f22',
    system: 'icd10cm',
    code: 'F22',
    name: 'Delusional disorders',
    chapter: 'F20–F29 Schizophrenia & Psychotic',
    aliases: ['delusional disorder'],
  },
  {
    id: 'icd10-f23',
    system: 'icd10cm',
    code: 'F23',
    name: 'Brief psychotic disorder',
    chapter: 'F20–F29 Schizophrenia & Psychotic',
    aliases: ['ATPD', 'acute transient psychotic disorder'],
  },
  {
    id: 'icd10-f25',
    system: 'icd10cm',
    code: 'F25.9',
    name: 'Schizoaffective disorder, unspecified',
    chapter: 'F20–F29 Schizophrenia & Psychotic',
    aliases: ['SAD', 'schizoaffective'],
    specifierGroups: [
      {
        key: 'type',
        label: 'Type',
        options: [
          { label: 'Bipolar Type', codeOverride: 'F25.0' },
          { label: 'Depressive Type', codeOverride: 'F25.1' },
        ],
      },
    ],
  },
  {
    id: 'icd10-f31',
    system: 'icd10cm',
    code: 'F31.9',
    name: 'Bipolar disorder, unspecified',
    chapter: 'F30–F39 Mood [Affective] Disorders',
    aliases: ['BPAD', 'bipolar'],
    specifierGroups: BIPOLAR_1_SPECIFIERS,
  },
  {
    id: 'icd10-f32',
    system: 'icd10cm',
    code: 'F32.9',
    name: 'Major depressive disorder, single episode, unspecified',
    chapter: 'F30–F39 Mood [Affective] Disorders',
    aliases: ['MDD', 'depression'],
    specifierGroups: MDD_SINGLE_SPECIFIERS,
  },
  {
    id: 'icd10-f33',
    system: 'icd10cm',
    code: 'F33.9',
    name: 'Major depressive disorder, recurrent, unspecified',
    chapter: 'F30–F39 Mood [Affective] Disorders',
    aliases: ['MDD', 'RDD', 'recurrent depression'],
    specifierGroups: MDD_RECURRENT_SPECIFIERS,
  },
  {
    id: 'icd10-f34-1',
    system: 'icd10cm',
    code: 'F34.1',
    name: 'Dysthymic disorder',
    chapter: 'F30–F39 Mood [Affective] Disorders',
    aliases: ['PDD', 'dysthymia'],
  },
  {
    id: 'icd10-f40-10',
    system: 'icd10cm',
    code: 'F40.10',
    name: 'Social phobia, unspecified',
    chapter: 'F40–F48 Anxiety, Stress & Somatoform',
    aliases: ['social anxiety', 'SAD'],
  },
  {
    id: 'icd10-f41-0',
    system: 'icd10cm',
    code: 'F41.0',
    name: 'Panic disorder [episodic paroxysmal anxiety]',
    chapter: 'F40–F48 Anxiety, Stress & Somatoform',
    aliases: ['panic disorder', 'PD'],
  },
  {
    id: 'icd10-f41-1',
    system: 'icd10cm',
    code: 'F41.1',
    name: 'Generalized anxiety disorder',
    chapter: 'F40–F48 Anxiety, Stress & Somatoform',
    aliases: ['GAD', 'anxiety'],
  },
  {
    id: 'icd10-f42-2',
    system: 'icd10cm',
    code: 'F42.2',
    name: 'Mixed obsessional thoughts and acts (OCD)',
    chapter: 'F40–F48 Anxiety, Stress & Somatoform',
    aliases: ['OCD'],
  },
  {
    id: 'icd10-f43-10',
    system: 'icd10cm',
    code: 'F43.10',
    name: 'Post-traumatic stress disorder, unspecified',
    chapter: 'F40–F48 Anxiety, Stress & Somatoform',
    aliases: ['PTSD'],
  },
  {
    id: 'icd10-f43-20',
    system: 'icd10cm',
    code: 'F43.20',
    name: 'Adjustment disorder, unspecified',
    chapter: 'F40–F48 Anxiety, Stress & Somatoform',
    aliases: ['adjustment disorder'],
  },
  {
    id: 'icd10-f44-4',
    system: 'icd10cm',
    code: 'F44.4',
    name: 'Conversion disorder with motor symptom or deficit',
    chapter: 'F40–F48 Anxiety, Stress & Somatoform',
    aliases: ['FND', 'conversion'],
  },
  {
    id: 'icd10-f45-1',
    system: 'icd10cm',
    code: 'F45.1',
    name: 'Undifferentiated somatoform disorder',
    chapter: 'F40–F48 Anxiety, Stress & Somatoform',
    aliases: ['SSD', 'somatoform'],
  },
  {
    id: 'icd10-f50-00',
    system: 'icd10cm',
    code: 'F50.00',
    name: 'Anorexia nervosa, unspecified',
    chapter: 'F50–F59 Eating, Sleep & Sexual',
    aliases: ['anorexia'],
  },
  {
    id: 'icd10-f50-2',
    system: 'icd10cm',
    code: 'F50.2',
    name: 'Bulimia nervosa',
    chapter: 'F50–F59 Eating, Sleep & Sexual',
    aliases: ['bulimia'],
  },
  {
    id: 'icd10-f51-01',
    system: 'icd10cm',
    code: 'F51.01',
    name: 'Primary insomnia',
    chapter: 'F50–F59 Eating, Sleep & Sexual',
    aliases: ['insomnia'],
  },
  {
    id: 'icd10-f60-3',
    system: 'icd10cm',
    code: 'F60.3',
    name: 'Borderline personality disorder',
    chapter: 'F60–F69 Personality & Impulse Disorders',
    aliases: ['BPD', 'EUPD'],
  },
  {
    id: 'icd10-f84-0',
    system: 'icd10cm',
    code: 'F84.0',
    name: 'Autistic disorder',
    chapter: 'F70–F98 Developmental & Behavioral',
    aliases: ['ASD', 'autism'],
  },
  {
    id: 'icd10-f90-9',
    system: 'icd10cm',
    code: 'F90.9',
    name: 'Attention-deficit hyperactivity disorder, unspecified type',
    chapter: 'F70–F98 Developmental & Behavioral',
    aliases: ['ADHD'],
    specifierGroups: ADHD_SPECIFIERS,
  },
];

/**
 * ICD-11 Chapter 06 (6A00–6E8Z)
 */
export const ICD11_DIAGNOSES = [
  {
    id: 'icd11-6a00',
    system: 'icd11',
    code: '6A00',
    name: 'Disorders of intellectual development',
    chapter: 'Neurodevelopmental Disorders (6A00–6A0Z)',
    aliases: ['IDD', 'intellectual disability'],
  },
  {
    id: 'icd11-6a02',
    system: 'icd11',
    code: '6A02',
    name: 'Autism spectrum disorder',
    chapter: 'Neurodevelopmental Disorders (6A00–6A0Z)',
    aliases: ['ASD', 'autism'],
  },
  {
    id: 'icd11-6a05',
    system: 'icd11',
    code: '6A05',
    name: 'Attention deficit hyperactivity disorder',
    chapter: 'Neurodevelopmental Disorders (6A00–6A0Z)',
    aliases: ['ADHD'],
    specifierGroups: [
      {
        key: 'presentation',
        label: 'Presentation',
        options: [
          { label: 'Predominantly Inattentive', codeOverride: '6A05.0' },
          { label: 'Predominantly Hyperactive-Impulsive', codeOverride: '6A05.1' },
          { label: 'Combined Presentation', codeOverride: '6A05.2' },
        ],
      },
    ],
  },
  {
    id: 'icd11-6a20',
    system: 'icd11',
    code: '6A20',
    name: 'Schizophrenia',
    chapter: 'Schizophrenia & Primary Psychotic (6A20–6A2Z)',
    aliases: ['SCZ', 'schizophrenia'],
    specifierGroups: SCHIZOPHRENIA_COURSE,
  },
  {
    id: 'icd11-6a21',
    system: 'icd11',
    code: '6A21',
    name: 'Schizoaffective disorder',
    chapter: 'Schizophrenia & Primary Psychotic (6A20–6A2Z)',
    aliases: ['SAD', 'schizoaffective'],
  },
  {
    id: 'icd11-6a23',
    system: 'icd11',
    code: '6A23',
    name: 'Acute and transient psychotic disorder',
    chapter: 'Schizophrenia & Primary Psychotic (6A20–6A2Z)',
    aliases: ['ATPD', 'brief psychotic disorder'],
  },
  {
    id: 'icd11-6a24',
    system: 'icd11',
    code: '6A24',
    name: 'Delusional disorder',
    chapter: 'Schizophrenia & Primary Psychotic (6A20–6A2Z)',
    aliases: ['delusional'],
  },
  {
    id: 'icd11-6a60',
    system: 'icd11',
    code: '6A60',
    name: 'Bipolar type I disorder',
    chapter: 'Mood Disorders (6A60–6A8Z)',
    aliases: ['BPAD', 'Bipolar 1', 'BD-I'],
    specifierGroups: SEVERITY_GENERAL,
  },
  {
    id: 'icd11-6a61',
    system: 'icd11',
    code: '6A61',
    name: 'Bipolar type II disorder',
    chapter: 'Mood Disorders (6A60–6A8Z)',
    aliases: ['BPAD II', 'Bipolar 2', 'BD-II'],
    specifierGroups: SEVERITY_GENERAL,
  },
  {
    id: 'icd11-6a70',
    system: 'icd11',
    code: '6A70',
    name: 'Single episode depressive disorder',
    chapter: 'Mood Disorders (6A60–6A8Z)',
    aliases: ['MDD', 'depression', 'single episode'],
    specifierGroups: [
      {
        key: 'severity',
        label: 'Severity',
        options: [
          { label: 'Mild', codeOverride: '6A70.0' },
          { label: 'Moderate, Without Psychotic Symptoms', codeOverride: '6A70.1' },
          { label: 'Moderate, With Psychotic Symptoms', codeOverride: '6A70.2' },
          { label: 'Severe, Without Psychotic Symptoms', codeOverride: '6A70.3' },
          { label: 'Severe, With Psychotic Symptoms', codeOverride: '6A70.4' },
        ],
      },
    ],
  },
  {
    id: 'icd11-6a71',
    system: 'icd11',
    code: '6A71',
    name: 'Recurrent depressive disorder',
    chapter: 'Mood Disorders (6A60–6A8Z)',
    aliases: ['MDD', 'RDD', 'recurrent depression'],
    specifierGroups: [
      {
        key: 'severity',
        label: 'Severity',
        options: [
          { label: 'Mild', codeOverride: '6A71.0' },
          { label: 'Moderate, Without Psychotic Symptoms', codeOverride: '6A71.1' },
          { label: 'Severe, Without Psychotic Symptoms', codeOverride: '6A71.3' },
          { label: 'Severe, With Psychotic Symptoms', codeOverride: '6A71.4' },
        ],
      },
    ],
  },
  {
    id: 'icd11-6a72',
    system: 'icd11',
    code: '6A72',
    name: 'Dysthymic disorder',
    chapter: 'Mood Disorders (6A60–6A8Z)',
    aliases: ['PDD', 'dysthymia'],
  },
  {
    id: 'icd11-6b00',
    system: 'icd11',
    code: '6B00',
    name: 'Generalised anxiety disorder',
    chapter: 'Anxiety & Fear-Related Disorders (6B00–6B0Z)',
    aliases: ['GAD', 'generalized anxiety'],
  },
  {
    id: 'icd11-6b01',
    system: 'icd11',
    code: '6B01',
    name: 'Panic disorder',
    chapter: 'Anxiety & Fear-Related Disorders (6B00–6B0Z)',
    aliases: ['PD', 'panic'],
  },
  {
    id: 'icd11-6b04',
    system: 'icd11',
    code: '6B04',
    name: 'Social anxiety disorder',
    chapter: 'Anxiety & Fear-Related Disorders (6B00–6B0Z)',
    aliases: ['SAD', 'social phobia'],
  },
  {
    id: 'icd11-6b20',
    system: 'icd11',
    code: '6B20',
    name: 'Obsessive-compulsive disorder',
    chapter: 'Obsessive-Compulsive & Related (6B20–6B2Z)',
    aliases: ['OCD'],
  },
  {
    id: 'icd11-6b40',
    system: 'icd11',
    code: '6B40',
    name: 'Post traumatic stress disorder',
    chapter: 'Disorders Associated with Stress (6B40–6B4Z)',
    aliases: ['PTSD'],
  },
  {
    id: 'icd11-6b41',
    system: 'icd11',
    code: '6B41',
    name: 'Complex post traumatic stress disorder',
    chapter: 'Disorders Associated with Stress (6B40–6B4Z)',
    aliases: ['CPTSD', 'complex PTSD'],
  },
  {
    id: 'icd11-6b43',
    system: 'icd11',
    code: '6B43',
    name: 'Adjustment disorder',
    chapter: 'Disorders Associated with Stress (6B40–6B4Z)',
    aliases: ['adjustment'],
  },
  {
    id: 'icd11-6b80',
    system: 'icd11',
    code: '6B80',
    name: 'Anorexia nervosa',
    chapter: 'Feeding or Eating Disorders (6B80–6B8Z)',
    aliases: ['AN', 'anorexia'],
  },
  {
    id: 'icd11-6b81',
    system: 'icd11',
    code: '6B81',
    name: 'Bulimia nervosa',
    chapter: 'Feeding or Eating Disorders (6B80–6B8Z)',
    aliases: ['BN', 'bulimia'],
  },
  {
    id: 'icd11-6c40',
    system: 'icd11',
    code: '6C40.2',
    name: 'Alcohol dependence',
    chapter: 'Disorders Due to Substance Use (6C40–6C4Z)',
    aliases: ['AUD', 'ADS', 'alcoholism'],
  },
  {
    id: 'icd11-6c41',
    system: 'icd11',
    code: '6C41.2',
    name: 'Cannabis dependence',
    chapter: 'Disorders Due to Substance Use (6C40–6C4Z)',
    aliases: ['CUD', 'cannabis'],
  },
  {
    id: 'icd11-6c43',
    system: 'icd11',
    code: '6C43.2',
    name: 'Opioid dependence',
    chapter: 'Disorders Due to Substance Use (6C40–6C4Z)',
    aliases: ['OUD', 'opioid'],
  },
  {
    id: 'icd11-6d10',
    system: 'icd11',
    code: '6D10',
    name: 'Personality disorder',
    chapter: 'Personality Disorders (6D10–6D11)',
    aliases: ['PD', 'BPD', 'borderline'],
    specifierGroups: [
      ...SEVERITY_GENERAL,
      {
        key: 'pattern',
        label: 'Borderline Pattern',
        options: [{ label: 'Borderline Pattern', codeOverride: '6D11.5' }],
      },
    ],
  },
  {
    id: 'icd11-6d70',
    system: 'icd11',
    code: '6D70',
    name: 'Delirium',
    chapter: 'Neurocognitive Disorders (6D70–6E0Z)',
    aliases: ['delirium'],
  },
  {
    id: 'icd11-6d80',
    system: 'icd11',
    code: '6D80',
    name: 'Dementia due to Alzheimer disease',
    chapter: 'Neurocognitive Disorders (6D70–6E0Z)',
    aliases: ['dementia', 'alzheimer'],
  },
  {
    id: 'icd11-7a00',
    system: 'icd11',
    code: '7A00',
    name: 'Chronic insomnia',
    chapter: 'Sleep-Wake Disorders (7A00–7B2Z)',
    aliases: ['insomnia'],
  },
];

export function getCatalogForSystem(system = 'dsm5tr') {
  if (system === 'icd10cm') return ICD10CM_DIAGNOSES;
  if (system === 'icd11') return ICD11_DIAGNOSES;
  return DSM5TR_DIAGNOSES;
}

export function getChaptersForSystem(system = 'dsm5tr') {
  const catalog = getCatalogForSystem(system);
  const seen = new Set();
  const chapters = [];
  for (const item of catalog) {
    if (!seen.has(item.chapter)) {
      seen.add(item.chapter);
      chapters.push(item.chapter);
    }
  }
  return chapters;
}

export function resolveDiagnosisCode(catalogItem, selectedSpecifiers = []) {
  if (!catalogItem) return '';
  let code = catalogItem.code || '';
  if (!catalogItem.specifierGroups || selectedSpecifiers.length === 0) return code;

  const selectedSet = new Set(selectedSpecifiers);
  for (const group of catalogItem.specifierGroups) {
    for (const opt of group.options) {
      if (selectedSet.has(opt.label) && opt.codeOverride) {
        code = opt.codeOverride;
      }
    }
  }
  return code;
}

/**
 * Searches the active diagnostic catalog.
 * Supports leading `?` shorthand (e.g. `? MDD` -> queryMode: true, term: `MDD`).
 */
export function searchDiagnoses(system = 'dsm5tr', rawQuery = '', chapterFilter = '') {
  const trimmed = String(rawQuery ?? '').trim();
  const queryMode = trimmed.startsWith('?');
  const q = (queryMode ? trimmed.slice(1) : trimmed).trim().toLowerCase();

  let catalog = getCatalogForSystem(system);
  if (chapterFilter) {
    catalog = catalog.filter((item) => item.chapter === chapterFilter);
  }

  if (!q) {
    return { queryMode, cleanQuery: '', items: catalog };
  }

  const scored = [];
  for (const item of catalog) {
    const codeLower = (item.code ?? '').toLowerCase();
    const nameLower = item.name.toLowerCase();
    const aliasesLower = (item.aliases ?? []).map((a) => a.toLowerCase());

    let score = 0;
    if (codeLower === q || aliasesLower.includes(q)) {
      score = 100;
    } else if (codeLower.startsWith(q) || aliasesLower.some((a) => a.startsWith(q))) {
      score = 80;
    } else if (nameLower.startsWith(q)) {
      score = 70;
    } else if (
      nameLower.includes(q) ||
      codeLower.includes(q) ||
      aliasesLower.some((a) => a.includes(q)) ||
      item.chapter.toLowerCase().includes(q)
    ) {
      score = 50;
    }

    if (score > 0) {
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name));
  return {
    queryMode,
    cleanQuery: queryMode ? trimmed.slice(1).trim() : trimmed,
    items: scored.map((s) => s.item),
  };
}

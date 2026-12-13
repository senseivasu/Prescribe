/**
 * Structured Psychiatric Diagnostic Catalogs
 * Supports DSM-5-TR (with ICD-10-CM codes), ICD-10-CM (Chapter V F01–F99),
 * and ICD-11 (Chapter 06 6A00–6E8Z & Chapter 07 Sleep-Wake).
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
      { label: 'With Catatonia' },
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
      { label: 'With Catatonia' },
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
      { label: 'With Catatonia' },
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
    key: 'subtype',
    label: 'Clinical Presentation / Subtype',
    options: [
      { label: 'Paranoid Type', codeOverride: 'F20.0' },
      { label: 'Disorganized / Hebephrenic Type', codeOverride: 'F20.1' },
      { label: 'Catatonic Type', codeOverride: 'F20.2' },
      { label: 'Undifferentiated Type', codeOverride: 'F20.3' },
      { label: 'Residual Type', codeOverride: 'F20.5' },
      { label: 'With Catatonia' },
    ],
  },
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
 * DSM-5-TR Catalog (all major chapters & disorders)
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
    id: 'dsm5tr-language',
    system: 'dsm5tr',
    code: 'F80.2',
    name: 'Language Disorder',
    chapter: 'Neurodevelopmental Disorders',
    aliases: ['expressive language', 'receptive language'],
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
  {
    id: 'dsm5tr-social-comm',
    system: 'dsm5tr',
    code: 'F80.89',
    name: 'Social (Pragmatic) Communication Disorder',
    chapter: 'Neurodevelopmental Disorders',
    aliases: ['SCD', 'pragmatic communication'],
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
    id: 'dsm5tr-dcd',
    system: 'dsm5tr',
    code: 'F82',
    name: 'Developmental Coordination Disorder',
    chapter: 'Neurodevelopmental Disorders',
    aliases: ['DCD', 'dyspraxia'],
  },
  {
    id: 'dsm5tr-stereotypic',
    system: 'dsm5tr',
    code: 'F98.4',
    name: 'Stereotypic Movement Disorder',
    chapter: 'Neurodevelopmental Disorders',
    aliases: ['stereotypic movement'],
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

  // 2. Schizophrenia Spectrum and Other Psychotic Disorders
  {
    id: 'dsm5tr-schizophrenia',
    system: 'dsm5tr',
    code: 'F20.9',
    name: 'Schizophrenia',
    chapter: 'Schizophrenia Spectrum & Psychotic Disorders',
    aliases: [
      'SCZ',
      'psychosis',
      'paranoid schizophrenia',
      'catatonic schizophrenia',
      'hebephrenic schizophrenia',
      'disorganized schizophrenia',
      'residual schizophrenia',
    ],
    specifierGroups: SCHIZOPHRENIA_COURSE,
  },
  {
    id: 'dsm5tr-paranoid-schizophrenia',
    system: 'dsm5tr',
    code: 'F20.0',
    name: 'Paranoid Schizophrenia',
    chapter: 'Schizophrenia Spectrum & Psychotic Disorders',
    aliases: ['SCZ', 'paranoid psychosis', 'schizophrenia paranoid'],
  },
  {
    id: 'dsm5tr-catatonic-schizophrenia',
    system: 'dsm5tr',
    code: 'F20.2',
    name: 'Catatonic Schizophrenia',
    chapter: 'Schizophrenia Spectrum & Psychotic Disorders',
    aliases: ['SCZ', 'catatonia', 'schizophrenia catatonic'],
  },
  {
    id: 'dsm5tr-disorganized-schizophrenia',
    system: 'dsm5tr',
    code: 'F20.1',
    name: 'Disorganized (Hebephrenic) Schizophrenia',
    chapter: 'Schizophrenia Spectrum & Psychotic Disorders',
    aliases: ['hebephrenia', 'hebephrenic schizophrenia'],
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
      {
        key: 'features',
        label: 'Course / Specifier',
        multi: true,
        options: [{ label: 'With Catatonia' }],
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
          { label: 'Erotomanic Type' },
          { label: 'Grandiose Type' },
          { label: 'Jealous Type' },
          { label: 'Persecutory Type' },
          { label: 'Somatic Type' },
          { label: 'Mixed Type' },
          { label: 'Unspecified Type' },
        ],
      },
      {
        key: 'content',
        label: 'Content Specifier',
        options: [{ label: 'With Bizarre Content' }],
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
    specifierGroups: [
      {
        key: 'stressor',
        label: 'Stressor / Onset',
        options: [
          { label: 'With Marked Stressor(s)' },
          { label: 'Without Marked Stressor(s)' },
          { label: 'With Postpartum Onset' },
        ],
      },
      {
        key: 'features',
        label: 'Additional Specifier',
        options: [{ label: 'With Catatonia' }],
      },
    ],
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
    id: 'dsm5tr-substance-psychotic',
    system: 'dsm5tr',
    code: 'F19.959',
    name: 'Substance/Medication-Induced Psychotic Disorder',
    chapter: 'Schizophrenia Spectrum & Psychotic Disorders',
    aliases: ['drug-induced psychosis', 'SIPD'],
  },
  {
    id: 'dsm5tr-psychotic-amc',
    system: 'dsm5tr',
    code: 'F06.2',
    name: 'Psychotic Disorder Due to Another Medical Condition',
    chapter: 'Schizophrenia Spectrum & Psychotic Disorders',
    aliases: ['organic psychosis', 'secondary psychosis'],
  },
  {
    id: 'dsm5tr-catatonia',
    system: 'dsm5tr',
    code: 'F06.1',
    name: 'Catatonia Associated with Another Mental Disorder',
    chapter: 'Schizophrenia Spectrum & Psychotic Disorders',
    aliases: ['catatonia', 'catatonic stupor'],
  },
  {
    id: 'dsm5tr-catatonia-amc',
    system: 'dsm5tr',
    code: 'F06.1',
    name: 'Catatonic Disorder Due to Another Medical Condition',
    chapter: 'Schizophrenia Spectrum & Psychotic Disorders',
    aliases: ['catatonia', 'organic catatonia'],
  },
  {
    id: 'dsm5tr-catatonia-unspecified',
    system: 'dsm5tr',
    code: 'F06.1',
    name: 'Unspecified Catatonia',
    chapter: 'Schizophrenia Spectrum & Psychotic Disorders',
    aliases: ['catatonia'],
  },
  {
    id: 'dsm5tr-other-psychotic',
    system: 'dsm5tr',
    code: 'F28',
    name: 'Other Specified Schizophrenia Spectrum and Other Psychotic Disorder',
    chapter: 'Schizophrenia Spectrum & Psychotic Disorders',
    aliases: ['psychosis NOS', 'unspecified psychosis'],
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
      {
        key: 'features',
        label: 'Course Specifiers',
        multi: true,
        options: [
          { label: 'With Anxious Distress' },
          { label: 'With Mixed Features' },
          { label: 'With Rapid Cycling' },
          { label: 'With Peripartum Onset' },
          { label: 'With Seasonal Pattern' },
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
  {
    id: 'dsm5tr-substance-bipolar',
    system: 'dsm5tr',
    code: 'F19.94',
    name: 'Substance/Medication-Induced Bipolar and Related Disorder',
    chapter: 'Bipolar and Related Disorders',
    aliases: ['drug-induced mania', 'steroid mania'],
  },
  {
    id: 'dsm5tr-bipolar-amc',
    system: 'dsm5tr',
    code: 'F06.33',
    name: 'Bipolar and Related Disorder Due to Another Medical Condition',
    chapter: 'Bipolar and Related Disorders',
    aliases: ['organic mania'],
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
  {
    id: 'dsm5tr-substance-depressive',
    system: 'dsm5tr',
    code: 'F19.94',
    name: 'Substance/Medication-Induced Depressive Disorder',
    chapter: 'Depressive Disorders',
    aliases: ['drug-induced depression'],
  },
  {
    id: 'dsm5tr-depressive-amc',
    system: 'dsm5tr',
    code: 'F06.31',
    name: 'Depressive Disorder Due to Another Medical Condition',
    chapter: 'Depressive Disorders',
    aliases: ['organic depression'],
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
    specifierGroups: [
      {
        key: 'subtype',
        label: 'Specifier',
        options: [{ label: 'Performance Only' }],
      },
    ],
  },
  {
    id: 'dsm5tr-specific-phobia',
    system: 'dsm5tr',
    code: 'F40.298',
    name: 'Specific Phobia',
    chapter: 'Anxiety Disorders',
    aliases: ['phobia', 'claustrophobia', 'acrophobia', 'needle phobia'],
    specifierGroups: [
      {
        key: 'subtype',
        label: 'Phobia Type',
        options: [
          { label: 'Animal', codeOverride: 'F40.218' },
          { label: 'Natural Environment', codeOverride: 'F40.228' },
          { label: 'Blood-Injection-Injury', codeOverride: 'F40.230' },
          { label: 'Situational', codeOverride: 'F40.248' },
          { label: 'Other', codeOverride: 'F40.298' },
        ],
      },
    ],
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
  {
    id: 'dsm5tr-anxiety-amc',
    system: 'dsm5tr',
    code: 'F06.4',
    name: 'Anxiety Disorder Due to Another Medical Condition',
    chapter: 'Anxiety Disorders',
    aliases: ['organic anxiety'],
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
      {
        key: 'tic',
        label: 'Additional Specifier',
        options: [{ label: 'Tic-Related' }],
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
      {
        key: 'muscle',
        label: 'Subtype',
        options: [{ label: 'With Muscle Dysmorphia' }],
      },
    ],
  },
  {
    id: 'dsm5tr-hoarding',
    system: 'dsm5tr',
    code: 'F42.3',
    name: 'Hoarding Disorder',
    chapter: 'Obsessive-Compulsive & Related Disorders',
    aliases: ['hoarding'],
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
      {
        key: 'acquisition',
        label: 'Additional Specifier',
        options: [{ label: 'With Excessive Acquisition' }],
      },
    ],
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
    specifierGroups: [
      {
        key: 'features',
        label: 'Subtypes & Specifiers',
        multi: true,
        options: [
          { label: 'With Dissociative Symptoms' },
          { label: 'With Delayed Expression' },
          { label: 'Preschool Subtype (≤6 Years)' },
        ],
      },
    ],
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
          { label: 'With Mixed Disturbance of Emotions and Conduct', codeOverride: 'F43.25' },
        ],
      },
      {
        key: 'duration',
        label: 'Duration',
        options: [{ label: 'Acute' }, { label: 'Persistent (Chronic)' }],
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
  {
    id: 'dsm5tr-rad',
    system: 'dsm5tr',
    code: 'F94.1',
    name: 'Reactive Attachment Disorder',
    chapter: 'Trauma- and Stressor-Related Disorders',
    aliases: ['RAD'],
  },
  {
    id: 'dsm5tr-dsed',
    system: 'dsm5tr',
    code: 'F94.2',
    name: 'Disinhibited Social Engagement Disorder',
    chapter: 'Trauma- and Stressor-Related Disorders',
    aliases: ['DSED'],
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
    specifierGroups: [
      {
        key: 'subtype',
        label: 'Subtype',
        options: [{ label: 'With Dissociative Fugue', codeOverride: 'F44.1' }],
      },
    ],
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
    specifierGroups: [
      ...SEVERITY_GENERAL,
      {
        key: 'features',
        label: 'Specifiers',
        multi: true,
        options: [{ label: 'With Predominant Pain' }, { label: 'Persistent' }],
      },
    ],
  },
  {
    id: 'dsm5tr-illness-anxiety',
    system: 'dsm5tr',
    code: 'F45.21',
    name: 'Illness Anxiety Disorder',
    chapter: 'Somatic Symptom & Related Disorders',
    aliases: ['IAD', 'hypochondriasis', 'health anxiety'],
    specifierGroups: [
      {
        key: 'subtype',
        label: 'Subtype',
        options: [{ label: 'Care-Seeking Type' }, { label: 'Care-Avoidant Type' }],
      },
    ],
  },
  {
    id: 'dsm5tr-fnd',
    system: 'dsm5tr',
    code: 'F44.4',
    name: 'Functional Neurological Symptom Disorder (Conversion Disorder)',
    chapter: 'Somatic Symptom & Related Disorders',
    aliases: ['FND', 'conversion disorder', 'pseudoseizure', 'PNES'],
    specifierGroups: [
      {
        key: 'symptom',
        label: 'Symptom Type',
        options: [
          { label: 'With Weakness or Paralysis', codeOverride: 'F44.4' },
          { label: 'With Abnormal Movement', codeOverride: 'F44.4' },
          { label: 'With Swallowing Symptoms', codeOverride: 'F44.4' },
          { label: 'With Speech Symptom', codeOverride: 'F44.4' },
          { label: 'With Attacks or Seizures', codeOverride: 'F44.5' },
          { label: 'With Anesthesia or Sensory Loss', codeOverride: 'F44.6' },
          { label: 'With Special Sensory Symptom', codeOverride: 'F44.6' },
          { label: 'With Mixed Symptoms', codeOverride: 'F44.7' },
        ],
      },
      {
        key: 'course',
        label: 'Course',
        options: [{ label: 'Acute Episode' }, { label: 'Persistent' }],
      },
    ],
  },
  {
    id: 'dsm5tr-factitious',
    system: 'dsm5tr',
    code: 'F68.10',
    name: 'Factitious Disorder',
    chapter: 'Somatic Symptom & Related Disorders',
    aliases: ['munchausen'],
    specifierGroups: [
      {
        key: 'target',
        label: 'Subtype',
        options: [
          { label: 'Imposed on Self', codeOverride: 'F68.10' },
          { label: 'Imposed on Another', codeOverride: 'F68.A' },
        ],
      },
      {
        key: 'course',
        label: 'Course',
        options: [{ label: 'Single Episode' }, { label: 'Recurrent Episodes' }],
      },
    ],
  },

  // 10. Feeding and Eating Disorders
  {
    id: 'dsm5tr-pica',
    system: 'dsm5tr',
    code: 'F98.3',
    name: 'Pica',
    chapter: 'Feeding and Eating Disorders',
    aliases: ['pica'],
  },
  {
    id: 'dsm5tr-rumination',
    system: 'dsm5tr',
    code: 'F98.21',
    name: 'Rumination Disorder',
    chapter: 'Feeding and Eating Disorders',
    aliases: ['rumination'],
  },
  {
    id: 'dsm5tr-arfid',
    system: 'dsm5tr',
    code: 'F50.82',
    name: 'Avoidant/Restrictive Food Intake Disorder',
    chapter: 'Feeding and Eating Disorders',
    aliases: ['ARFID'],
  },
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

  // 11. Elimination Disorders
  {
    id: 'dsm5tr-enuresis',
    system: 'dsm5tr',
    code: 'F98.0',
    name: 'Enuresis',
    chapter: 'Elimination Disorders',
    aliases: ['bedwetting', 'nocturnal enuresis'],
    specifierGroups: [
      {
        key: 'subtype',
        label: 'Subtype',
        options: [
          { label: 'Nocturnal Only' },
          { label: 'Diurnal Only' },
          { label: 'Nocturnal and Diurnal' },
        ],
      },
    ],
  },
  {
    id: 'dsm5tr-encopresis',
    system: 'dsm5tr',
    code: 'F98.1',
    name: 'Encopresis',
    chapter: 'Elimination Disorders',
    aliases: ['encopresis'],
    specifierGroups: [
      {
        key: 'subtype',
        label: 'Subtype',
        options: [
          { label: 'With Constipation and Overflow Incontinence' },
          { label: 'Without Constipation and Overflow Incontinence' },
        ],
      },
    ],
  },

  // 12. Sleep-Wake Disorders
  {
    id: 'dsm5tr-insomnia',
    system: 'dsm5tr',
    code: 'F51.01',
    name: 'Insomnia Disorder',
    chapter: 'Sleep-Wake Disorders',
    aliases: ['insomnia', 'primary insomnia', 'sleeplessness'],
    specifierGroups: [
      {
        key: 'course',
        label: 'Course',
        options: [{ label: 'Episodic' }, { label: 'Persistent' }, { label: 'Recurrent' }],
      },
    ],
  },
  {
    id: 'dsm5tr-hypersomnolence',
    system: 'dsm5tr',
    code: 'F51.11',
    name: 'Hypersomnolence Disorder',
    chapter: 'Sleep-Wake Disorders',
    aliases: ['hypersomnia'],
    specifierGroups: [
      {
        key: 'duration',
        label: 'Duration',
        options: [{ label: 'Acute' }, { label: 'Subacute' }, { label: 'Persistent' }],
      },
      ...SEVERITY_GENERAL,
    ],
  },
  {
    id: 'dsm5tr-narcolepsy',
    system: 'dsm5tr',
    code: 'G47.419',
    name: 'Narcolepsy',
    chapter: 'Sleep-Wake Disorders',
    aliases: ['narcolepsy', 'cataplexy'],
    specifierGroups: [
      {
        key: 'subtype',
        label: 'Subtype',
        options: [
          { label: 'With Cataplexy (Type 1)', codeOverride: 'G47.411' },
          { label: 'Without Cataplexy (Type 2)', codeOverride: 'G47.419' },
        ],
      },
    ],
  },
  {
    id: 'dsm5tr-osa',
    system: 'dsm5tr',
    code: 'G47.33',
    name: 'Obstructive Sleep Apnea Hypopnea',
    chapter: 'Sleep-Wake Disorders',
    aliases: ['OSA', 'sleep apnea'],
    specifierGroups: SEVERITY_GENERAL,
  },
  {
    id: 'dsm5tr-circadian',
    system: 'dsm5tr',
    code: 'G47.20',
    name: 'Circadian Rhythm Sleep-Wake Disorder',
    chapter: 'Sleep-Wake Disorders',
    aliases: ['CRSD', 'delayed sleep phase', 'shift work'],
    specifierGroups: [
      {
        key: 'subtype',
        label: 'Subtype',
        options: [
          { label: 'Delayed Sleep Phase Type', codeOverride: 'G47.21' },
          { label: 'Advanced Sleep Phase Type', codeOverride: 'G47.22' },
          { label: 'Irregular Sleep-Wake Type', codeOverride: 'G47.23' },
          { label: 'Non-24-Hour Sleep-Wake Type', codeOverride: 'G47.24' },
          { label: 'Shift Work Type', codeOverride: 'G47.26' },
        ],
      },
    ],
  },
  {
    id: 'dsm5tr-rem-behavior',
    system: 'dsm5tr',
    code: 'G47.52',
    name: 'REM Sleep Behavior Disorder',
    chapter: 'Sleep-Wake Disorders',
    aliases: ['RBD'],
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
    id: 'dsm5tr-delayed-ejaculation',
    system: 'dsm5tr',
    code: 'F52.32',
    name: 'Delayed Ejaculation',
    chapter: 'Sexual Dysfunctions',
    aliases: ['DE'],
  },
  {
    id: 'dsm5tr-male-hypoactive',
    system: 'dsm5tr',
    code: 'F52.0',
    name: 'Male Hypoactive Sexual Desire Disorder',
    chapter: 'Sexual Dysfunctions',
    aliases: ['low libido', 'HSDD'],
  },
  {
    id: 'dsm5tr-female-arousal',
    system: 'dsm5tr',
    code: 'F52.22',
    name: 'Female Sexual Interest/Arousal Disorder',
    chapter: 'Sexual Dysfunctions',
    aliases: ['FSIAD', 'low libido'],
  },
  {
    id: 'dsm5tr-genito-pelvic',
    system: 'dsm5tr',
    code: 'F52.6',
    name: 'Genito-Pelvic Pain/Penetration Disorder',
    chapter: 'Sexual Dysfunctions',
    aliases: ['vaginismus', 'dyspareunia'],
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
    specifierGroups: [
      {
        key: 'onset',
        label: 'Onset Subtype',
        options: [
          { label: 'Childhood-Onset Type', codeOverride: 'F91.1' },
          { label: 'Adolescent-Onset Type', codeOverride: 'F91.2' },
          { label: 'Unspecified Onset', codeOverride: 'F91.9' },
        ],
      },
      ...SEVERITY_GENERAL,
      {
        key: 'prosocial',
        label: 'Additional Specifier',
        options: [{ label: 'With Limited Prosocial Emotions' }],
      },
    ],
  },
  {
    id: 'dsm5tr-pyromania',
    system: 'dsm5tr',
    code: 'F63.1',
    name: 'Pyromania',
    chapter: 'Disruptive & Conduct Disorders',
    aliases: ['fire setting'],
  },
  {
    id: 'dsm5tr-kleptomania',
    system: 'dsm5tr',
    code: 'F63.2',
    name: 'Kleptomania',
    chapter: 'Disruptive & Conduct Disorders',
    aliases: ['stealing impulse'],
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
    id: 'dsm5tr-inhalant',
    system: 'dsm5tr',
    code: 'F18.20',
    name: 'Inhalant Use Disorder',
    chapter: 'Substance-Related & Addictive Disorders',
    aliases: ['inhalant', 'glue sniffing'],
    specifierGroups: SEVERITY_SUD('F18.10', 'F18.20'),
  },
  {
    id: 'dsm5tr-hallucinogen',
    system: 'dsm5tr',
    code: 'F16.20',
    name: 'Other Hallucinogen Use Disorder',
    chapter: 'Substance-Related & Addictive Disorders',
    aliases: ['LSD', 'hallucinogen'],
    specifierGroups: SEVERITY_SUD('F16.10', 'F16.20'),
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
    id: 'dsm5tr-aspd',
    system: 'dsm5tr',
    code: 'F60.2',
    name: 'Antisocial Personality Disorder',
    chapter: 'Personality Disorders',
    aliases: ['ASPD', 'dissocial'],
  },
  {
    id: 'dsm5tr-bpd',
    system: 'dsm5tr',
    code: 'F60.3',
    name: 'Borderline Personality Disorder',
    chapter: 'Personality Disorders',
    aliases: ['BPD', 'EUPD', 'emotionally unstable'],
  },
  {
    id: 'dsm5tr-histrionic-pd',
    system: 'dsm5tr',
    code: 'F60.4',
    name: 'Histrionic Personality Disorder',
    chapter: 'Personality Disorders',
    aliases: ['HPD'],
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
    id: 'dsm5tr-dependent-pd',
    system: 'dsm5tr',
    code: 'F60.7',
    name: 'Dependent Personality Disorder',
    chapter: 'Personality Disorders',
    aliases: ['DPD'],
  },
  {
    id: 'dsm5tr-ocpd',
    system: 'dsm5tr',
    code: 'F60.5',
    name: 'Obsessive-Compulsive Personality Disorder',
    chapter: 'Personality Disorders',
    aliases: ['OCPD', 'anankastic'],
  },

  // 18. Paraphilic Disorders
  {
    id: 'dsm5tr-voyeuristic',
    system: 'dsm5tr',
    code: 'F65.3',
    name: 'Voyeuristic Disorder',
    chapter: 'Paraphilic Disorders',
    aliases: ['voyeurism'],
  },
  {
    id: 'dsm5tr-exhibitionistic',
    system: 'dsm5tr',
    code: 'F65.2',
    name: 'Exhibitionistic Disorder',
    chapter: 'Paraphilic Disorders',
    aliases: ['exhibitionism'],
  },
  {
    id: 'dsm5tr-pedophilic',
    system: 'dsm5tr',
    code: 'F65.4',
    name: 'Pedophilic Disorder',
    chapter: 'Paraphilic Disorders',
    aliases: ['pedophilia'],
  },
  {
    id: 'dsm5tr-fetishistic',
    system: 'dsm5tr',
    code: 'F65.0',
    name: 'Fetishistic Disorder',
    chapter: 'Paraphilic Disorders',
    aliases: ['fetishism'],
  },

  // 19. Medication-Induced Movement Disorders & Other Conditions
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
    id: 'dsm5tr-dystonia',
    system: 'dsm5tr',
    code: 'G24.02',
    name: 'Medication-Induced Acute Dystonia',
    chapter: 'Medication-Induced Movement Disorders',
    aliases: ['dystonia', 'EPS', 'oculogyric crisis'],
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
  {
    id: 'dsm5tr-antidepressant-discontinuation',
    system: 'dsm5tr',
    code: 'T43.205A',
    name: 'Antidepressant Discontinuation Syndrome',
    chapter: 'Medication-Induced Movement Disorders',
    aliases: ['SSRI withdrawal', 'discontinuation syndrome'],
  },
];

/**
 * ICD-10-CM Chapter V (F01–F99)
 */
export const ICD10CM_DIAGNOSES = [
  // F01–F09 Organic, including symptomatic, mental disorders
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
    id: 'icd10-f06-1',
    system: 'icd10cm',
    code: 'F06.1',
    name: 'Catatonic disorder due to known physiological condition',
    chapter: 'F01–F09 Organic / Neurocognitive',
    aliases: ['catatonia', 'organic catatonia'],
  },
  {
    id: 'icd10-f06-2',
    system: 'icd10cm',
    code: 'F06.2',
    name: 'Psychotic disorder with delusions due to known physiological condition',
    chapter: 'F01–F09 Organic / Neurocognitive',
    aliases: ['organic psychosis'],
  },
  {
    id: 'icd10-f06-3',
    system: 'icd10cm',
    code: 'F06.30',
    name: 'Mood disorder due to known physiological condition',
    chapter: 'F01–F09 Organic / Neurocognitive',
    aliases: ['organic mood disorder'],
  },
  {
    id: 'icd10-f06-4',
    system: 'icd10cm',
    code: 'F06.4',
    name: 'Anxiety disorder due to known physiological condition',
    chapter: 'F01–F09 Organic / Neurocognitive',
    aliases: ['organic anxiety'],
  },

  // F10–F19 Substance Use Disorders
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
    id: 'icd10-f15',
    system: 'icd10cm',
    code: 'F15.20',
    name: 'Other stimulant dependence, uncomplicated',
    chapter: 'F10–F19 Substance Use Disorders',
    aliases: ['amphetamine', 'stimulant'],
  },
  {
    id: 'icd10-f17',
    system: 'icd10cm',
    code: 'F17.200',
    name: 'Nicotine dependence, unspecified, uncomplicated',
    chapter: 'F10–F19 Substance Use Disorders',
    aliases: ['TUD', 'tobacco', 'smoking'],
  },

  // F20–F29 Schizophrenia, schizotypal, delusional, and other non-mood psychotic disorders
  {
    id: 'icd10-f20-0',
    system: 'icd10cm',
    code: 'F20.0',
    name: 'Paranoid schizophrenia',
    chapter: 'F20–F29 Schizophrenia & Psychotic',
    aliases: ['SCZ', 'paranoid'],
  },
  {
    id: 'icd10-f20-1',
    system: 'icd10cm',
    code: 'F20.1',
    name: 'Disorganized (hebephrenic) schizophrenia',
    chapter: 'F20–F29 Schizophrenia & Psychotic',
    aliases: ['hebephrenia', 'hebephrenic schizophrenia'],
  },
  {
    id: 'icd10-f20-2',
    system: 'icd10cm',
    code: 'F20.2',
    name: 'Catatonic schizophrenia',
    chapter: 'F20–F29 Schizophrenia & Psychotic',
    aliases: ['catatonia', 'catatonic'],
  },
  {
    id: 'icd10-f20-3',
    system: 'icd10cm',
    code: 'F20.3',
    name: 'Undifferentiated schizophrenia',
    chapter: 'F20–F29 Schizophrenia & Psychotic',
    aliases: ['undifferentiated'],
  },
  {
    id: 'icd10-f20-5',
    system: 'icd10cm',
    code: 'F20.5',
    name: 'Residual schizophrenia',
    chapter: 'F20–F29 Schizophrenia & Psychotic',
    aliases: ['residual'],
  },
  {
    id: 'icd10-f20',
    system: 'icd10cm',
    code: 'F20.9',
    name: 'Schizophrenia, unspecified',
    chapter: 'F20–F29 Schizophrenia & Psychotic',
    aliases: ['SCZ', 'schizophrenia'],
  },
  {
    id: 'icd10-f21',
    system: 'icd10cm',
    code: 'F21',
    name: 'Schizotypal disorder',
    chapter: 'F20–F29 Schizophrenia & Psychotic',
    aliases: ['STPD', 'schizotypal'],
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
    id: 'icd10-f24',
    system: 'icd10cm',
    code: 'F24',
    name: 'Shared psychotic disorder',
    chapter: 'F20–F29 Schizophrenia & Psychotic',
    aliases: ['folie a deux', 'induced delusional disorder'],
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

  // F30–F39 Mood [Affective] Disorders
  {
    id: 'icd10-f30',
    system: 'icd10cm',
    code: 'F30.9',
    name: 'Manic episode, unspecified',
    chapter: 'F30–F39 Mood [Affective] Disorders',
    aliases: ['mania', 'manic episode'],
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
    id: 'icd10-f34-0',
    system: 'icd10cm',
    code: 'F34.0',
    name: 'Cyclothymic disorder',
    chapter: 'F30–F39 Mood [Affective] Disorders',
    aliases: ['cyclothymia'],
  },
  {
    id: 'icd10-f34-1',
    system: 'icd10cm',
    code: 'F34.1',
    name: 'Dysthymic disorder',
    chapter: 'F30–F39 Mood [Affective] Disorders',
    aliases: ['PDD', 'dysthymia'],
  },

  // F40–F48 Anxiety, Dissociative, Stress-Related & Somatoform
  {
    id: 'icd10-f40-00',
    system: 'icd10cm',
    code: 'F40.00',
    name: 'Agoraphobia, unspecified',
    chapter: 'F40–F48 Anxiety, Stress & Somatoform',
    aliases: ['agoraphobia'],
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
    id: 'icd10-f43-0',
    system: 'icd10cm',
    code: 'F43.0',
    name: 'Acute stress reaction',
    chapter: 'F40–F48 Anxiety, Stress & Somatoform',
    aliases: ['acute stress'],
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
    id: 'icd10-f44-0',
    system: 'icd10cm',
    code: 'F44.0',
    name: 'Dissociative amnesia',
    chapter: 'F40–F48 Anxiety, Stress & Somatoform',
    aliases: ['amnesia'],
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
    id: 'icd10-f44-81',
    system: 'icd10cm',
    code: 'F44.81',
    name: 'Dissociative identity disorder',
    chapter: 'F40–F48 Anxiety, Stress & Somatoform',
    aliases: ['DID'],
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
    id: 'icd10-f45-21',
    system: 'icd10cm',
    code: 'F45.21',
    name: 'Hypochondriasis',
    chapter: 'F40–F48 Anxiety, Stress & Somatoform',
    aliases: ['illness anxiety', 'hypochondria'],
  },
  {
    id: 'icd10-f48-1',
    system: 'icd10cm',
    code: 'F48.1',
    name: 'Depersonalization-derealization syndrome',
    chapter: 'F40–F48 Anxiety, Stress & Somatoform',
    aliases: ['DPDR'],
  },

  // F50–F59 Eating, Sleep & Sexual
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
    id: 'icd10-f52-21',
    system: 'icd10cm',
    code: 'F52.21',
    name: 'Male erectile disorder',
    chapter: 'F50–F59 Eating, Sleep & Sexual',
    aliases: ['ED'],
  },
  {
    id: 'icd10-f52-4',
    system: 'icd10cm',
    code: 'F52.4',
    name: 'Premature ejaculation',
    chapter: 'F50–F59 Eating, Sleep & Sexual',
    aliases: ['PE', 'PME'],
  },

  // F60–F69 Personality & Impulse Disorders
  {
    id: 'icd10-f60-0',
    system: 'icd10cm',
    code: 'F60.0',
    name: 'Paranoid personality disorder',
    chapter: 'F60–F69 Personality & Impulse Disorders',
    aliases: ['PPD'],
  },
  {
    id: 'icd10-f60-1',
    system: 'icd10cm',
    code: 'F60.1',
    name: 'Schizoid personality disorder',
    chapter: 'F60–F69 Personality & Impulse Disorders',
    aliases: ['schizoid'],
  },
  {
    id: 'icd10-f60-2',
    system: 'icd10cm',
    code: 'F60.2',
    name: 'Antisocial personality disorder',
    chapter: 'F60–F69 Personality & Impulse Disorders',
    aliases: ['ASPD'],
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
    id: 'icd10-f60-5',
    system: 'icd10cm',
    code: 'F60.5',
    name: 'Obsessive-compulsive personality disorder',
    chapter: 'F60–F69 Personality & Impulse Disorders',
    aliases: ['OCPD'],
  },
  {
    id: 'icd10-f63-0',
    system: 'icd10cm',
    code: 'F63.0',
    name: 'Pathological gambling',
    chapter: 'F60–F69 Personality & Impulse Disorders',
    aliases: ['gambling disorder'],
  },
  {
    id: 'icd10-f63-3',
    system: 'icd10cm',
    code: 'F63.3',
    name: 'Trichotillomania',
    chapter: 'F60–F69 Personality & Impulse Disorders',
    aliases: ['TTM', 'hair pulling'],
  },

  // F70–F98 Developmental & Behavioral
  {
    id: 'icd10-f70',
    system: 'icd10cm',
    code: 'F70',
    name: 'Mild intellectual disabilities',
    chapter: 'F70–F98 Developmental & Behavioral',
    aliases: ['IDD', 'mental retardation'],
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
  {
    id: 'icd10-f91-3',
    system: 'icd10cm',
    code: 'F91.3',
    name: 'Oppositional defiant disorder',
    chapter: 'F70–F98 Developmental & Behavioral',
    aliases: ['ODD'],
  },
  {
    id: 'icd10-f95-2',
    system: 'icd10cm',
    code: 'F95.2',
    name: "Tourette's disorder",
    chapter: 'F70–F98 Developmental & Behavioral',
    aliases: ['tourette'],
  },
];

/**
 * ICD-11 Chapter 06 (6A00–6E8Z) & Sleep-Wake (7A00–7B2Z)
 */
export const ICD11_DIAGNOSES = [
  // Neurodevelopmental Disorders
  {
    id: 'icd11-6a00',
    system: 'icd11',
    code: '6A00',
    name: 'Disorders of intellectual development',
    chapter: 'Neurodevelopmental Disorders (6A00–6A0Z)',
    aliases: ['IDD', 'intellectual disability'],
  },
  {
    id: 'icd11-6a01',
    system: 'icd11',
    code: '6A01',
    name: 'Developmental speech or language disorders',
    chapter: 'Neurodevelopmental Disorders (6A00–6A0Z)',
    aliases: ['speech disorder', 'language disorder'],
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
    id: 'icd11-6a03',
    system: 'icd11',
    code: '6A03',
    name: 'Developmental learning disorder',
    chapter: 'Neurodevelopmental Disorders (6A00–6A0Z)',
    aliases: ['SLD', 'dyslexia', 'dyscalculia'],
  },
  {
    id: 'icd11-6a04',
    system: 'icd11',
    code: '6A04',
    name: 'Developmental motor coordination disorder',
    chapter: 'Neurodevelopmental Disorders (6A00–6A0Z)',
    aliases: ['DCD', 'dyspraxia'],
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
    id: 'icd11-6a06',
    system: 'icd11',
    code: '6A06',
    name: 'Stereotyped movement disorder',
    chapter: 'Neurodevelopmental Disorders (6A00–6A0Z)',
    aliases: ['stereotypic movement'],
  },

  // Schizophrenia & Catatonia
  {
    id: 'icd11-6a20',
    system: 'icd11',
    code: '6A20',
    name: 'Schizophrenia',
    chapter: 'Schizophrenia, Psychotic & Catatonia (6A20–6A4Z)',
    aliases: ['SCZ', 'schizophrenia', 'paranoid schizophrenia', 'catatonic schizophrenia'],
    specifierGroups: SCHIZOPHRENIA_COURSE,
  },
  {
    id: 'icd11-6a21',
    system: 'icd11',
    code: '6A21',
    name: 'Schizoaffective disorder',
    chapter: 'Schizophrenia, Psychotic & Catatonia (6A20–6A4Z)',
    aliases: ['SAD', 'schizoaffective'],
  },
  {
    id: 'icd11-6a22',
    system: 'icd11',
    code: '6A22',
    name: 'Schizotypal disorder',
    chapter: 'Schizophrenia, Psychotic & Catatonia (6A20–6A4Z)',
    aliases: ['STPD', 'schizotypal'],
  },
  {
    id: 'icd11-6a23',
    system: 'icd11',
    code: '6A23',
    name: 'Acute and transient psychotic disorder',
    chapter: 'Schizophrenia, Psychotic & Catatonia (6A20–6A4Z)',
    aliases: ['ATPD', 'brief psychotic disorder'],
  },
  {
    id: 'icd11-6a24',
    system: 'icd11',
    code: '6A24',
    name: 'Delusional disorder',
    chapter: 'Schizophrenia, Psychotic & Catatonia (6A20–6A4Z)',
    aliases: ['delusional'],
  },
  {
    id: 'icd11-6a40',
    system: 'icd11',
    code: '6A40',
    name: 'Catatonia associated with another mental disorder',
    chapter: 'Schizophrenia, Psychotic & Catatonia (6A20–6A4Z)',
    aliases: ['catatonia', 'catatonic'],
  },
  {
    id: 'icd11-6a41',
    system: 'icd11',
    code: '6A41',
    name: 'Catatonia induced by substances or medications',
    chapter: 'Schizophrenia, Psychotic & Catatonia (6A20–6A4Z)',
    aliases: ['catatonia', 'drug-induced catatonia'],
  },
  {
    id: 'icd11-6a4z',
    system: 'icd11',
    code: '6A4Z',
    name: 'Catatonia, unspecified',
    chapter: 'Schizophrenia, Psychotic & Catatonia (6A20–6A4Z)',
    aliases: ['catatonia'],
  },

  // Mood Disorders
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
    id: 'icd11-6a62',
    system: 'icd11',
    code: '6A62',
    name: 'Cyclothymic disorder',
    chapter: 'Mood Disorders (6A60–6A8Z)',
    aliases: ['cyclothymia'],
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

  // Anxiety & Fear-Related Disorders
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
    id: 'icd11-6b02',
    system: 'icd11',
    code: '6B02',
    name: 'Agoraphobia',
    chapter: 'Anxiety & Fear-Related Disorders (6B00–6B0Z)',
    aliases: ['agoraphobia'],
  },
  {
    id: 'icd11-6b03',
    system: 'icd11',
    code: '6B03',
    name: 'Specific phobia',
    chapter: 'Anxiety & Fear-Related Disorders (6B00–6B0Z)',
    aliases: ['phobia'],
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
    id: 'icd11-6b05',
    system: 'icd11',
    code: '6B05',
    name: 'Separation anxiety disorder',
    chapter: 'Anxiety & Fear-Related Disorders (6B00–6B0Z)',
    aliases: ['separation anxiety'],
  },
  {
    id: 'icd11-6b06',
    system: 'icd11',
    code: '6B06',
    name: 'Selective mutism',
    chapter: 'Anxiety & Fear-Related Disorders (6B00–6B0Z)',
    aliases: ['mutism'],
  },

  // Obsessive-Compulsive & Related
  {
    id: 'icd11-6b20',
    system: 'icd11',
    code: '6B20',
    name: 'Obsessive-compulsive disorder',
    chapter: 'Obsessive-Compulsive & Related (6B20–6B2Z)',
    aliases: ['OCD'],
  },
  {
    id: 'icd11-6b21',
    system: 'icd11',
    code: '6B21',
    name: 'Body dysmorphic disorder',
    chapter: 'Obsessive-Compulsive & Related (6B20–6B2Z)',
    aliases: ['BDD'],
  },
  {
    id: 'icd11-6b23',
    system: 'icd11',
    code: '6B23',
    name: 'Hypochondriasis (Health anxiety disorder)',
    chapter: 'Obsessive-Compulsive & Related (6B20–6B2Z)',
    aliases: ['IAD', 'hypochondriasis'],
  },
  {
    id: 'icd11-6b24',
    system: 'icd11',
    code: '6B24',
    name: 'Hoarding disorder',
    chapter: 'Obsessive-Compulsive & Related (6B20–6B2Z)',
    aliases: ['hoarding'],
  },
  {
    id: 'icd11-6b25',
    system: 'icd11',
    code: '6B25',
    name: 'Body-focused repetitive behaviour disorders (Trichotillomania / Excoriation)',
    chapter: 'Obsessive-Compulsive & Related (6B20–6B2Z)',
    aliases: ['TTM', 'hair pulling', 'skin picking'],
  },

  // Disorders Associated with Stress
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
    id: 'icd11-6b42',
    system: 'icd11',
    code: '6B42',
    name: 'Prolonged grief disorder',
    chapter: 'Disorders Associated with Stress (6B40–6B4Z)',
    aliases: ['PGD', 'grief'],
  },
  {
    id: 'icd11-6b43',
    system: 'icd11',
    code: '6B43',
    name: 'Adjustment disorder',
    chapter: 'Disorders Associated with Stress (6B40–6B4Z)',
    aliases: ['adjustment'],
  },

  // Dissociative & Bodily Distress
  {
    id: 'icd11-6b60',
    system: 'icd11',
    code: '6B60',
    name: 'Dissociative neurological symptom disorder',
    chapter: 'Dissociative & Bodily Distress (6B60–6C2Z)',
    aliases: ['FND', 'conversion disorder'],
  },
  {
    id: 'icd11-6b64',
    system: 'icd11',
    code: '6B64',
    name: 'Dissociative identity disorder',
    chapter: 'Dissociative & Bodily Distress (6B60–6C2Z)',
    aliases: ['DID'],
  },
  {
    id: 'icd11-6c20',
    system: 'icd11',
    code: '6C20',
    name: 'Bodily distress disorder',
    chapter: 'Dissociative & Bodily Distress (6B60–6C2Z)',
    aliases: ['SSD', 'somatoform'],
  },

  // Feeding or Eating Disorders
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
    id: 'icd11-6b82',
    system: 'icd11',
    code: '6B82',
    name: 'Binge eating disorder',
    chapter: 'Feeding or Eating Disorders (6B80–6B8Z)',
    aliases: ['BED'],
  },

  // Substance Use & Addictive Behaviours
  {
    id: 'icd11-6c40',
    system: 'icd11',
    code: '6C40.2',
    name: 'Alcohol dependence',
    chapter: 'Substance Use & Addictive Behaviours (6C40–6C5Z)',
    aliases: ['AUD', 'ADS', 'alcoholism'],
  },
  {
    id: 'icd11-6c41',
    system: 'icd11',
    code: '6C41.2',
    name: 'Cannabis dependence',
    chapter: 'Substance Use & Addictive Behaviours (6C40–6C5Z)',
    aliases: ['CUD', 'cannabis'],
  },
  {
    id: 'icd11-6c43',
    system: 'icd11',
    code: '6C43.2',
    name: 'Opioid dependence',
    chapter: 'Substance Use & Addictive Behaviours (6C40–6C5Z)',
    aliases: ['OUD', 'opioid'],
  },
  {
    id: 'icd11-6c50',
    system: 'icd11',
    code: '6C50',
    name: 'Gambling disorder',
    chapter: 'Substance Use & Addictive Behaviours (6C40–6C5Z)',
    aliases: ['gambling'],
  },
  {
    id: 'icd11-6c51',
    system: 'icd11',
    code: '6C51',
    name: 'Gaming disorder',
    chapter: 'Substance Use & Addictive Behaviours (6C40–6C5Z)',
    aliases: ['internet gaming disorder'],
  },

  // Impulse, Disruptive & Personality Disorders
  {
    id: 'icd11-6c70',
    system: 'icd11',
    code: '6C73',
    name: 'Intermittent explosive disorder',
    chapter: 'Impulse, Disruptive & Personality (6C70–6D1Z)',
    aliases: ['IED'],
  },
  {
    id: 'icd11-6c90',
    system: 'icd11',
    code: '6C90',
    name: 'Oppositional defiant disorder',
    chapter: 'Impulse, Disruptive & Personality (6C70–6D1Z)',
    aliases: ['ODD'],
  },
  {
    id: 'icd11-6c91',
    system: 'icd11',
    code: '6C91',
    name: 'Conduct-dissocial disorder',
    chapter: 'Impulse, Disruptive & Personality (6C70–6D1Z)',
    aliases: ['CD', 'conduct disorder'],
  },
  {
    id: 'icd11-6d10',
    system: 'icd11',
    code: '6D10',
    name: 'Personality disorder',
    chapter: 'Impulse, Disruptive & Personality (6C70–6D1Z)',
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

  // Neurocognitive & Sleep-Wake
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
  {
    id: 'icd11-7a01',
    system: 'icd11',
    code: '7A01',
    name: 'Short-term insomnia',
    chapter: 'Sleep-Wake Disorders (7A00–7B2Z)',
    aliases: ['acute insomnia'],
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

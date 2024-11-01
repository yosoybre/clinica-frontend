export const BLOOD_TYPES: { type: string; description: string }[] = [
  {
    type: 'A+',
    description: 'Antígenos A, anticuerpos anti-B, factor Rh positivo',
  },
  {
    type: 'A-',
    description: 'Antígenos A, anticuerpos anti-B, factor Rh negativo',
  },
  {
    type: 'B+',
    description: 'Antígenos B, anticuerpos anti-A, factor Rh positivo',
  },
  {
    type: 'B-',
    description: 'Antígenos B, anticuerpos anti-A, factor Rh negativo',
  },
  {
    type: 'AB+',
    description:
      'Antígenos A y B, sin anticuerpos anti-A ni anti-B, factor Rh positivo (receptor universal)',
  },
  {
    type: 'AB-',
    description:
      'Antígenos A y B, sin anticuerpos anti-A ni anti-B, factor Rh negativo',
  },
  {
    type: 'O+',
    description:
      'Sin antígenos A ni B, anticuerpos anti-A y anti-B, factor Rh positivo',
  },
  {
    type: 'O-',
    description:
      'Sin antígenos A ni B, anticuerpos anti-A y anti-B, factor Rh negativo (donante universal)',
  },
];

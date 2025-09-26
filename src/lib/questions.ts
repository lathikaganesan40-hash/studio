export type Question = {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
};

export const questions: Question[] = [
  {
    id: 1,
    question: 'The famous Meenakshi Temple is located in which city of Tamil Nadu?',
    options: ['Chennai', 'Madurai', 'Coimbatore', 'Tiruchirappalli'],
    correctAnswer: 'Madurai',
  },
  {
    id: 2,
    question: 'Who is known as the "Father of the Dravidian Movement"?',
    options: ['C. N. Annadurai', 'M. Karunanidhi', 'E. V. Ramasamy (Periyar)', 'K. Kamaraj'],
    correctAnswer: 'E. V. Ramasamy (Periyar)',
  },
  {
    id: 3,
    question: 'Which of the following is the state bird of Tamil Nadu?',
    options: ['Indian Peacock', 'Emerald Dove', 'Indian Roller', 'House Sparrow'],
    correctAnswer: 'Emerald Dove',
  },
  {
    id: 4,
    question: 'The Brihadeeswarar Temple at Thanjavur was built by which Chola king?',
    options: ['Rajaraja Chola I', 'Rajendra Chola I', 'Karikala Chola', 'Kulothunga Chola I'],
    correctAnswer: 'Rajaraja Chola I',
  },
  {
    id: 5,
    question: 'Which is the longest river in Tamil Nadu?',
    options: ['Vaigai', 'Palar', 'Kaveri', 'Thamirabarani'],
    correctAnswer: 'Kaveri',
  },
];

import { Story } from '../types';
import data from '../placeholder-images.json';

const getImg = (id: string) => data.placeholderImages.find(img => img.id === id)?.imageUrl || '';

export const STORIES: Story[] = [
  {
    id: 'the-new-neighbor',
    title: 'The New Neighbor',
    description: 'Conoce a Alex, quien acaba de mudarse. Una historia sobre presentaciones y saludos básicos.',
    level: 'A1',
    thumbnail: getImg('story-1'),
    segments: [
      {
        id: 's1-1',
        title: 'Moving In',
        content: 'Today is Saturday. A big truck is in the street. A man is moving boxes. His name is Alex. He is my new neighbor.',
        imageUrl: getImg('story-1'),
        keywords: [
          { word: 'Saturday', color: 'text-blue-500' },
          { word: 'truck', color: 'text-green-600' },
          { word: 'neighbor', color: 'text-orange-500' }
        ],
        questions: [
          {
            id: 'q1',
            type: 'yesno',
            text: 'Is Alex a new neighbor?',
            correctAnswer: 'Yes'
          },
          {
            id: 'q2',
            type: 'fillblank',
            text: 'Today is _______.',
            correctAnswer: 'Saturday'
          }
        ],
        vocabulary: [
          { id: 'v1', phrase: 'My new neighbor', translation: 'Mi nuevo vecino', example: 'Alex is my new neighbor.' },
          { id: 'v2', phrase: 'Moving boxes', translation: 'Moviendo cajas', example: 'The man is moving boxes.' }
        ]
      }
    ]
  },
  {
    id: 'a-day-at-the-park',
    title: 'A Day at the Park',
    description: 'Disfruta una tarde soleada mientras aprendes sobre el clima y actividades.',
    level: 'A1',
    thumbnail: getImg('story-2'),
    segments: [
      {
        id: 's2-1',
        title: 'The Sunny Afternoon',
        content: 'The sun is shining. It is a warm day. Children are playing with a ball. A woman is reading a book on the grass.',
        imageUrl: getImg('story-2'),
        keywords: [
          { word: 'shining', color: 'text-yellow-500' },
          { word: 'warm', color: 'text-orange-500' },
          { word: 'grass', color: 'text-green-600' }
        ],
        questions: [
          {
            id: 'q3',
            type: 'yesno',
            text: 'Is it a cold day?',
            correctAnswer: 'No'
          }
        ],
        vocabulary: [
          { id: 'v3', phrase: 'Warm day', translation: 'Día cálido', example: 'It is a warm day in July.' },
          { id: 'v4', phrase: 'Reading a book', translation: 'Leyendo un libro', example: 'She is reading a book.' }
        ]
      }
    ]
  },
  {
    id: 'the-surprise-party',
    title: 'The Surprise Party',
    description: 'Aprende vocabulario de celebraciones y comida en esta divertida historia.',
    level: 'A1',
    thumbnail: getImg('story-3'),
    segments: [
      {
        id: 's3-1',
        title: 'Secret Plans',
        content: 'It is Maria\'s birthday. Her friends are at her house. They have a big cake. There are many balloons in the room. Surprise!',
        imageUrl: getImg('story-3'),
        keywords: [
          { word: 'birthday', color: 'text-pink-500' },
          { word: 'cake', color: 'text-yellow-600' },
          { word: 'balloons', color: 'text-purple-500' }
        ],
        questions: [
          {
            id: 'q4',
            type: 'yesno',
            text: 'Is it Maria\'s birthday?',
            correctAnswer: 'Yes'
          }
        ],
        vocabulary: [
          { id: 'v5', phrase: 'Surprise party', translation: 'Fiesta sorpresa', example: 'We have a surprise party for her.' },
          { id: 'v6', phrase: 'Many balloons', translation: 'Muchos globos', example: 'There are many balloons here.' }
        ]
      }
    ]
  }
];

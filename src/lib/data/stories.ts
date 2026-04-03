import { Story } from '../types';
import data from '../placeholder-images.json';

const getImg = (id: string) => data.placeholderImages.find(img => img.id === id)?.imageUrl || '';

export const STORIES: Story[] = [
  {
    id: 'the-new-neighbor',
    title: 'The New Neighbor',
    description: 'Meet Alex, who just moved in next door. A simple story about introductions and basic greetings.',
    level: 'A1',
    thumbnail: getImg('story-1'),
    segments: [
      {
        id: 's1-1',
        title: 'Moving In',
        content: 'Today is Saturday. A big truck is in the street. A man is moving boxes. His name is Alex. He is my new neighbor. He looks friendly and has a big smile.',
        imageUrl: getImg('story-1'),
        questions: [
          {
            id: 'q1',
            type: 'yesno',
            text: 'Is Alex a new neighbor?',
            correctAnswer: 'Yes'
          },
          {
            id: 'q2',
            type: 'mcq',
            text: 'What day is it today?',
            options: ['Monday', 'Saturday', 'Friday'],
            correctAnswer: 'Saturday'
          }
        ],
        vocabulary: [
          { id: 'v1', word: 'Neighbor', translation: 'Vecino', example: 'My neighbor is very kind.' },
          { id: 'v2', word: 'Truck', translation: 'Camión', example: 'The truck is very big.' }
        ]
      }
    ]
  },
  {
    id: 'a-day-at-the-park',
    title: 'A Day at the Park',
    description: 'Enjoy a peaceful afternoon at the park while learning about weather and activities.',
    level: 'A1',
    thumbnail: getImg('story-2'),
    segments: [
      {
        id: 's2-1',
        title: 'The Sunny Afternoon',
        content: 'The sun is shining. It is a warm day. Many people are in the park. Children are playing with a ball. A woman is reading a book on the grass. The trees are green and beautiful.',
        imageUrl: getImg('story-2'),
        questions: [
          {
            id: 'q3',
            type: 'yesno',
            text: 'Is the weather bad?',
            correctAnswer: 'No'
          },
          {
            id: 'q4',
            type: 'mcq',
            text: 'Where are the people?',
            options: ['At home', 'In the park', 'In the city'],
            correctAnswer: 'In the park'
          }
        ],
        vocabulary: [
          { id: 'v3', word: 'Sunshine', translation: 'Luz del sol', example: 'The sunshine is warm.' },
          { id: 'v4', word: 'Grass', translation: 'Hierba', example: 'The grass is green.' }
        ]
      }
    ]
  },
  {
    id: 'the-surprise-party',
    title: 'The Surprise Party',
    description: 'Sarah is turning thirty. Her friends are planning something special.',
    level: 'A1',
    thumbnail: getImg('story-3'),
    segments: [
      {
        id: 's3-1',
        title: 'Secret Plans',
        content: 'It is Friday night. Peter and Maria are in the kitchen. They are quiet. Sarah is not at home. They have balloons and a big cake. Sarah is thirty years old today.',
        imageUrl: getImg('story-3'),
        questions: [
          {
            id: 'q5',
            type: 'yesno',
            text: 'Is Sarah at home?',
            correctAnswer: 'No'
          },
          {
            id: 'q6',
            type: 'mcq',
            text: 'How old is Sarah?',
            options: ['Twenty', 'Thirty', 'Forty'],
            correctAnswer: 'Thirty'
          }
        ],
        vocabulary: [
          { id: 'v5', word: 'Surprise', translation: 'Sorpresa', example: 'It was a big surprise.' },
          { id: 'v6', word: 'Cake', translation: 'Pastel', example: 'I love chocolate cake.' }
        ]
      }
    ]
  }
];
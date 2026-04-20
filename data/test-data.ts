import { uniqueEmail, uniqueName } from '../utils/helpers';

export const newUser = () => ({
  name:   uniqueName(),
  email:  uniqueEmail(),
  gender: 'male',
  status: 'active',
});

export const invalidUserPayloads = [
  { payload: {},                                     label: 'empty body' },
  { payload: { name: 'No Email' },                   label: 'missing email' },
  { payload: { email: uniqueEmail() },               label: 'missing name' },
  { payload: { name: 'Bad Gender', email: uniqueEmail(), gender: 'unknown', status: 'active' }, label: 'invalid gender' },
  { payload: { name: 'Bad Status', email: uniqueEmail(), gender: 'male',   status: 'unknown' }, label: 'invalid status' },
];

export const newPost = (userId: number) => ({
  user_id: userId,
  title:   'Automated Test Post',
  body:    'This post was created by Playwright API test automation.',
});

export const newTodo = (userId: number) => ({
  user_id:   userId,
  title:     'Automated Test Todo',
  due_on:    '2025-12-31T00:00:00.000+05:30',
  status:    'pending',
});

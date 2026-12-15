import { test } from '../utils/fixtures';
import 'dotenv/config';

const email = process.env.API_EMAIL;
const password = process.env.API_PASSWORD;
const baseURL = process.env.API_BASE_URL;
let authToken: string;

test.beforeAll('run before all', async ({ request }) => {
  if (!email || !password) {
    throw new Error('API credentials are missing in .env file');
  }
  const tokenResponse = await request.post(`${baseURL}/users/login`, {
    data: { user: { email: email, password: password } },
  });
  const tokenResponseJSON = await tokenResponse.json();
  authToken = 'Token ' + tokenResponseJSON.user.token;
});

test('Get All Articles', async ({ api }) => {
  api
    .url('baseURL')
    .path('/articles')
    .params({ limit: 10, offset: 0 })
    .headers({ Authorization: authToken })
    .body({});
});

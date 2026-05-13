export const testConfig = {
  baseURL: process.env.API_BASE_URL ?? 'https://jsonplaceholder.typicode.com',
  defaultHeaders: {
    Accept: 'application/json',
    'Content-Type': 'application/json; charset=UTF-8'
  }
};

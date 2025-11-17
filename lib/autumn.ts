import { Autumn } from 'autumn-js';

let _autumn: Autumn | null = null;

export function getAutumn(): Autumn {
  if (_autumn) return _autumn;
  const key = process.env.AUTUMN_SECRET_KEY;
  if (!key) {
    throw new Error('AUTUMN_SECRET_KEY is not set. Please add it to your environment configuration.');
  }
  _autumn = new Autumn({ secretKey: key });
  return _autumn;
}

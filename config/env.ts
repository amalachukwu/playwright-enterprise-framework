import dotenv from 'dotenv';

dotenv.config();

export const ENV = {
  BASE_URL: process.env.BASE_URL!,
  USERNAME: process.env.APP_USERNAME!,
  PASSWORD: process.env.APP_PASSWORD!,


  PRACTICE_BASE_URL: process.env.PRACTICE_BASE_URL!,
  ALICE_EMAIL: process.env.ALICE_EMAIL!,
  ALICE_PASSWORD: process.env.ALICE_PASSWORD!,

  BOB_EMAIL: process.env.BOB_EMAIL!,
  BOB_PASSWORD: process.env.BOB_PASSWORD!,



};

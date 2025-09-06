import { PATH_DB } from '../constants/contacts.js';
import fs from 'node:fs/promises';

export const readContacts = async () => {
  const dataBase = await fs.readFile(PATH_DB, 'utf-8');
  const parseDB = JSON.parse(dataBase);
  return parseDB;
};

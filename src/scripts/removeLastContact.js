import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeLastContact = async () => {
  const db = await readContacts();
  db.pop();
  writeContacts(db);
};

removeLastContact();

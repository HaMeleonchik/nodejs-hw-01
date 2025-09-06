import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeAllContacts = async () => {
  const db = await readContacts();
  const remove = (db.length = []);
  writeContacts(remove);
};

removeAllContacts();

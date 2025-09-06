import { readContacts } from '../utils/readContacts.js';
import { faker } from '@faker-js/faker';
import { createFakeContact } from '../utils/createFakeContact.js';
import { writeContacts } from '../utils/writeContacts.js';

export const addOneContact = async () => {
  const contacts = faker.helpers.multiple(createFakeContact, {
    count: 1,
  });
  const db = await readContacts();
  const newDB = db.concat(contacts);
  writeContacts(newDB);
};

addOneContact();

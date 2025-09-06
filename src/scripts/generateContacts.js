import { readContacts } from '../utils/readContacts.js';
import { faker } from '@faker-js/faker';
import { createFakeContact } from '../utils/createFakeContact.js';
import { writeContacts } from '../utils/writeContacts.js';

const generateContacts = async (number) => {
  const contacts = faker.helpers.multiple(createFakeContact, {
    count: number,
  });
  const db = await readContacts();
  const newDB = db.concat(contacts);
  writeContacts(newDB);
};

generateContacts(5);

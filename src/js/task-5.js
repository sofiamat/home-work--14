import { users } from "../details/object.js";

// Отримати користувача (не масив) по email (поле email, він унікальний).
const getUserWithEmail = (users, email) => {
  const result = users
    .filter((user) => email === user.email)
    .map((user) => user.name);
  return result;
};

console.log(getUserWithEmail(users, "shereeanthony@kog.com")); // {об'єкт користувача Sheree Anthony}
console.log(getUserWithEmail(users, "elmahead@omatom.com")); // {об'єкт користувача Elma Head}

import { users } from "../details/object.js";

//Отримати масив імен користувачів за статтю (поле gender)
const getUsersWithGender = (users, gender) => {
  const result = users
    .filter((user) => gender === user.gender)
    .map((user) => user.name);
  return result;
};
// другий варіант  users.filter((user) => gender === user.gender).map((user) => user.name);
console.log(getUsersWithGender(users, "male")); // [ 'Moore Hensley', 'Ross Vazquez', 'Carey Barr', 'Blackburn Dotson' ]

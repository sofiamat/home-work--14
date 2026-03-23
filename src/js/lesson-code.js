const players = [
  { id: "player-1", name: "Mango", timePlayed: 310, points: 54, online: false },
  { id: "player-2", name: "Poly", timePlayed: 470, points: 92, online: true },
  { id: "player-3", name: "Kiwi", timePlayed: 230, points: 48, online: true },
  { id: "player-4", name: "Ajax", timePlayed: 150, points: 71, online: false },
  { id: "player-5", name: "Chelsy", timePlayed: 80, points: 48, online: true },
];

//1. Отримати масив імен всіх гравців

const findPlayerNames = players.map((player) => player.name);
console.log(findPlayerNames);

//2. Отримати масив всіх гравців офлайн

const findPlayersOnline = players.map((player) => player.online);
console.log(findPlayersOnline);

//3. Отримати масив всіх хардкорних гравців з часом більше 250

const findMostTimePlayed = players.filter((player) => player.timePlayed < 250);
console.log(findMostTimePlayed);

//4. Знайти гравця по id (Напишіть функцію, яка повертатиме потрібний результат)

function findPlayer(arr, id) {}

//5. Перевірити чи всі гравці онлайн

const isPlayersOnline = players.every((player) => player.online === true);
console.log(isPlayersOnline);

//6. Отримати масив всіх гравців онлайн

const onlinePlayers = players.filter((player) => player.online === true);
console.log(onlinePlayers);

//Додаткові

//1.Збільшити кількість годин гравця по id. Переписати на тернарник  (Напишіть функцію, яка повертатиме потрібний результат)

function incrasePLayerHour(arr, id, hours) {
  const result = arr.map((player) => {
    if (id === player.id) {
      return {
        ...player,
        timePlayed: player.timePlayed + hours,
      };
    }
    return player;
  });
  return result;
}
console.log(incrasePLayerHour(players, "player-2", 30));

//2.Отримати час гри всіх гравців
const allTimePlayed = players.reduce((total, player) => {
  total + player.timePlayed;
}, 0);

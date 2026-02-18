
// const users = [
//   { id: 1, name: "Arun", email: "arun@gmail.com" },
//   { id: 2, name: "Bala", email: "bala@gmail.com" },
//   { id: 3, name: "Chandru", email: "chandru@gmail.com" },
//   { id: 4, name: "Divya", email: "divya@gmail.com" },
//   { id: 5, name: "Ezhil", email: "ezhil@gmail.com" },
//     { id: 6, name: "Farhan", email: "farhan@gmail.com" },
//     { id: 7, name: "Geetha", email: "geetha@gmail.com" },
//     { id: 8, name: "Hari", email: "hari@gmail.com" },
//     { id: 9, name: "Indira", email: "indira@gmail.com" },
//     { id: 10, name: "Jaya", email: "jaya@gmail.com" }
// ];

// export default users;



const users = async () => {
  let response = await fetch("https://jsonplaceholder.typicode.com/comments"
  );

  const data = await response.json();
  return data;
};
export default users;
















// const users = Array.from({ length: 25 }, (_, i) => ({
//   id: i + 1,
//   name: `User ${i + 1}`,
//   email: `user${i + 1}@gmail.com`,
// }));

// export default users;

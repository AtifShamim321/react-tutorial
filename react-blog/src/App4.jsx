import React, { useEffect, useState } from "react";

const App = () => {
  const [usersData, setUsersData] = useState([]);

  useEffect(() => {
    getUsersData();
  }, []);

  async function getUsersData() {
    const url = "https://dummyjson.com/users";
    let response = await fetch(url);
    response = await response.json();
    // console.log(response);

    setUsersData(response.users);
  }

  console.log(usersData);

  return (
    <div>
      <h3>Fetch data from API</h3>
      {usersData &&
        usersData.map((user) => {
          return (
            <ul className="user-list">
              <li>{user.firstName} </li>
              <li>{user.lastName}</li>
              <li> {user.age}</li>
            </ul>
          );
        })}
    </div>
  );
};

export default App;

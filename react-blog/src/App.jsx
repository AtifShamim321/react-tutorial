import React, { Suspense, use } from "react";

const fetchData = () =>
  fetch("https://dummyjson.com/users").then((res) => res.json);

const userResource = fetchData();

const App = () => {
  return (
    <div>
      <h1>use API in React.Js</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <User userResource={userResource} />
      </Suspense>
    </div>
  );
};

const User = ({ userResource }) => {

  const userData=use(userResource);
  console.log(userData.users)
  return (
    <div>
      <h2>User List </h2>
   {
    userData?.users>map((user)=>{
      return <h2>{user.firstName}</h2>
    })
   }
    </div>
  );
};

export default App;

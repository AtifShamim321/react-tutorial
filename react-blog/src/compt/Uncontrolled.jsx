import React from "react";

const App = () => {
  const handleForm = (e) => {
    e.preventDefault();
    const user = document.querySelector("#user").value;
    const password = document.querySelector("#password").value;
    console.log(user, password);
  };

  const handleFormRef = (e) => {
    e.preventDefault();

    const user=uRef.current.value()
    console.log("handle Form ref");

  };
  return (
    <div>
      <h2>Uncontrolled Component</h2>
      <form action="" method="post" onSubmit={handleForm}>
        <input type="text" id="user" placeholder="Enter User Name :" />
        <br />
        <br />
        <input type="password" id="password" placeholder="Enter Password : " />
        <br />
        <br />
        <button>Submit</button>
      </form>
      <br />
      <br />

      <hr />
      <hr />
      <hr />

      <br />
      <br />

      <form action="" method="post" onSubmit={handleForm}>
        <input
          type="text"
          ref={userRef}
          id="userRef"
          placeholder="Enter User Name :"
        />
        <br />
        <br />
        <input
          type="password"
          ref={passwodRef}
          id="passwordRef"
          placeholder="Enter Password : "
        />
        <br />
        <br />
        <button>Submit</button>
      </form>
    </div>
  );
};

export default App;

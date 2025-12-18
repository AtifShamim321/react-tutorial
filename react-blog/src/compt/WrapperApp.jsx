import User from "./User";
import Wrapper from "./Wrapper";
function App() {
  return (
    <div>
      <h2>Props in React.Js</h2>
      <User name={"Atif Shamim"} />
      <User />
      <Wrapper color="purple">
        <h2>Hello Wrapper File</h2>
      </Wrapper>
      <hr />

      <Wrapper color={'white'} backgroundColor={'yellow'}>
        <h2>Hello Admin Sahab</h2>
      </Wrapper>
    </div>
  );
}

export default App;

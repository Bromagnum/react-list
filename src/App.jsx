import UserList from "./components/UserList";
import ProductList from "./components/ProductList";

const App = () => {
  // const numbers = [1, 2, 3, 4, 5];
  // const usersInfo = [
  //   {
  //     username: "Dalga",
  //     email: "dalga@gmail.com",
  //     location: "atlantis",
  //   },
  //   {
  //     username: "Kürek",
  //     email: "küreka@gmail.com",
  //     location: "Karadeniz ereylisi",
  //   },
  //   {
  //     username: "Poseydon",
  //     email: "poseydon@gmail.com",
  //     location: "Olimpos ereylisi",
  //   },
  // ];

  return (
    <main>
      <UserList />
      <ProductList />
      {/* {usersInfo.map(({ username, email, location }) => (
        <ul key={username}>
          <li>{username}</li>
          <li>{location}</li>
          <li>{email}</li>
        </ul>
      ))} */}

      {/* {numbers.map((number)=>(
        <ul key={number}>
          <li>{number}</li>
        </ul>
      ))} */}
    </main>
  );
};

export default App;

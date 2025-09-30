import { Suspense } from "react";
import "./App.css";
import Buttons from "./component/Buttons";
import Customers from "./component/Customers";
import Main3 from "./component/Main3";

const fetchCustomers = async () => {
  const res = await fetch("/Api.json");
  return res.json();
};

function App() {
  const customersPromise = fetchCustomers();

  return (
    <>
      {/* hi........................................ i am from App.jsx */}
      <Main3></Main3>
      <Buttons></Buttons>
      <Suspense fallback={"Loading customers..."}>
        <Customers customersPromise={customersPromise}></Customers>
      </Suspense>
    </>
  );
}

export default App;

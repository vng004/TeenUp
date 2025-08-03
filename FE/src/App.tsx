import { Route, Routes } from "react-router-dom";
import Parent from "./components/Parent/Parent";
import LayoutClient from "./layout/LayoutClient";
import Student from "./components/Student/Student";
import Class from "./components/Class/Class";
import Subscription from "./components/Subscription/Subscription";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LayoutClient />}>
          <Route path="/parents" element={<Parent />} />
          <Route path="/students" element={<Student />} />
          <Route path="/classes" element={<Class />} />
          <Route path="/subscriptions" element={<Subscription />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;

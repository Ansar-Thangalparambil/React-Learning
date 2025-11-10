import UserCard from "./components/UserCard";
import Counter  from "./components/Counter";
import InputBox from "./components/InputBox";


export default function App() {
  return (
    <div>
      <h1>React Sprint</h1>

      <UserCard name="Ansar" role="React Learner" />
      <UserCard name="Guest User" role="Visitor" />

      <Counter />
      <InputBox />
    </div>
  );
}

import data from "./api/data.json"
import { MovieCard } from "./components/MovieCard";
import Profile from "./components/Profile";
import { Todo } from "./components/Project/To do app/Todo";
export default function App() {
  return (
    // <DemoComponent />
    // <Profile />
    <Todo />
  );
}


const DemoComponent = () => {
  return (
    <ul>
      {
        data.map((currElem, index) => (
          <MovieCard currElem={currElem} index={index} />
        ))
      }
    </ul>
  )
}
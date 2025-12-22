import "./App.css";
import { useKeywordShoppingTrend } from "./api/shopping";

function App() {
  const { data, isLoading, error } = useKeywordShoppingTrend(
    "2017-08-01",
    "2017-09-30",
    "month",
    "50000000",
    "정장",
    "",
    "",
    ["20", "30"]
  );

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  console.log(data);

  return (
    <div>
      <h1>Hello World</h1>
    </div>
  );
}

export default App;

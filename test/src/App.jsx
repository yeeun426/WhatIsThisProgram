import "./App.css";
import { useKeywordShoppingTrend } from "@/api/shopping";
import { Button } from "@/components/ui/button";
import { ArrowUpIcon } from "lucide-react";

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
    <div className="flex flex-wrap items-center gap-2 md:flex-row">
      <Button variant="secondary">Button</Button>
      <Button variant="outline" size="icon" aria-label="Submit">
        <ArrowUpIcon />
      </Button>
    </div>
  );
}

export default App;

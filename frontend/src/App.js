import { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const API = `\${process.env.REACT_APP_BACKEND_URL}/api`;

function App() {
  const [count, setCount] = useState(0);

  const fetchCount = async () => {
    const res = await axios.get(`\${API}/count`);
    setCount(res.data.count);
  };

  const increment = async () => {
    const res = await axios.post(`\${API}/increment`);
    setCount(res.data.count);
  };

  useEffect(() => {
    fetchCount();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Card className="w-96">
        <CardHeader>
          <CardTitle className="text-center">Simple Counter</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <div className="text-6xl font-bold">{count}</div>
          <Button onClick={increment} size="lg">Increment</Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default App;

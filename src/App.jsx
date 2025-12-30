import axios from "axios";
import { useEffect, useState } from "react";
import Card from "./assets/Components/Card";

const App = () => {
  const [UserData, setUserData] = useState([]);
  const [Index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${Index}&limit=10`
    );

    setUserData(response.data);
  };

  useEffect(() => {
    getData();
  }, [Index]);

  let printData = (
    <h3 className="text-gray-300 font-semibold text-xs absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
      Loading....
    </h3>
  );

  if (UserData.length > 0) {
    printData = UserData.map((elem, idx) => {
      return (
        <div key={idx}>
          <Card elem={elem} />
        </div>
      );
    });
  }

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
    
      <div className="flex-1 flex justify-center items-start p-6 gap-4 flex-wrap overflow-auto">
        {printData}
      </div>

  
      <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 py-4 border-t border-gray-700">
        <button
          disabled={Index === 1}
          className={`px-6 py-2 rounded text-black bg-amber-300 active:scale-95 
      ${Index === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
          onClick={() => {
            if (Index > 1) {
              setIndex(Index - 1);
              setUserData([]);
            }
          }}
        >
          Prev
        </button>

        <h5 className="text-sm sm:text-base font-semibold">Page {Index}</h5>

        <button
          className="px-6 py-2 rounded text-black bg-amber-300 active:scale-95"
          onClick={() => {
            setIndex(Index + 1);
            setUserData([]);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;

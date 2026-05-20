import React, { use, useEffect, useState } from "react";
import axios from "axios";
import Card from "../components/Card";

const App = () => {
  const [data, setData] = useState([]);

  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=8`,
    );
    setData(response.data);
  };

  useEffect(
    function () {
      getData();
    },
    [index],
  );

  let printData = (
    <h3 className="text-gray-500 text-xl font-semibold fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  ">
      Loading...
    </h3>
  );

  if (data.length > 0) {
    printData = data.map(function (elem, idx) {
      return (
        <div key={idx}>
          <Card elem={elem} />
        </div>
      );
    });
  }

  return (
    <div className="bg-gradient-to-r from-[#24243e] via-[#302b63] to-[#0f0c29] h-screen overflow-auto text-white p-6">
      <div className=" h-[82%] flex flex-wrap gap-4  mt-4 ">{printData}</div>

      <div className="flex justify-center items-center gap-4 p-4">
        <button
          className="bg-green-500 px-4 py-2 active:scale-95 cursor-pointer font-bold"
          onClick={() => {
            if (index > 1) {
              setData([]);
              setIndex(index - 1);
            }
          }}
        >
          Pre
        </button>
        <h2>Page {index}</h2>
        <button
          className="bg-green-500 px-4 py-2 active:scale-95 cursor-pointer font-bold"
          onClick={() => {
            setData([]);
            setIndex(index + 1);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;

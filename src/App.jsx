import { useState } from "react";

import Card from "./components/Card";
import Table from "./components/Table";

import { calculateInvestmentResults } from "./utils/investment";

const initialData = {
  initialInvestment: 10000,
  annualInvestment: 1200,
  expectedReturn: 6,
  duration: 10,
};

function App() {
  const [inputData, setInputData] = useState(initialData);
  const [tableData, setTableData] = useState(() =>
    calculateInvestmentResults(initialData),
  );

  function handleInputChange(event) {
    const field = event.target.dataset.field;
    const value =
      event.target.type === "number" ? Number(event.target.value) : event.target.value;

    setInputData((prevData) => {
      const updatedData = {
        ...prevData,
        [field]: value,
      };

      const nextTableData = calculateInvestmentResults(updatedData);

      setTableData(nextTableData);
      console.log("Updated table data:", nextTableData);
      return updatedData;
    });
  }

  return (
    <main className="mt-6 md:mt-10">
      <section>
        <Card onChange={handleInputChange} data={inputData} />
      </section>
      <section className="mt-10 h-50 overflow-y-auto scrollbar-thin scrollbar-thumb-green-300 scrollbar-track-green-100/20">
        <Table data={tableData} />
      </section>
    </main>
  );
}

export default App;

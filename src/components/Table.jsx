import { formatter } from "../utils/investment";

function Table({ data }) {
  const initialInvestment =
    data[0].valueEndOfYear -
    data[0].interest -
    data[0].annualInvestment;

  return (
    <table className="mx-auto w-full max-w-2xl border-separate border-spacing-y-2 text-right text-xs  md:text-sm">
      <thead>
        <tr className="text-green-300">
          <th className="px-2 py-1">Year</th>
          <th className="px-2 py-1">Investment Value</th>
          <th className="px-2 py-1">Interest (Year)</th>
          <th className="px-2 py-1">Total Interest</th>
          <th className="px-2 py-1">Invested Capital</th>
        </tr>
      </thead>

      <tbody>
        {data.map((item) => {
          const totalInterest =
            item.valueEndOfYear -
            item.annualInvestment * item.year -
            initialInvestment;

          const totalAmountInvested = item.valueEndOfYear - totalInterest;
          return (
            <tr key={item.year} className="text-green-100">
              <td className="px-2 py-1">{item.year}</td>
              <td className="px-2 py-1">{formatter.format(item.valueEndOfYear)}</td>
              <td className="px-2 py-1">{formatter.format(item.interest)}</td>
              <td className="px-2 py-1">
                {formatter.format(totalInterest)}
              </td>
              <td className="px-2 py-1">
                {formatter.format(totalAmountInvested)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}


export default Table;
function Card({ onChange, data }) {
  return (
    <div className="grid grid-cols-1 grid-rows-4 md:grid-cols-2 md:grid-rows-2 mx-auto max-w-lg bg-linear-to-b from-white-green/90 via-green-3/90 to-white-green/90 p-6 gap-4 items-center justify-between rounded-lg shadow-2xl md:max-w-xl">

      <div className="mx-auto flex flex-col gap-1 items-start">
        <label className='uppercase font-semibold text-xs text-white tracking-wider' htmlFor="initial-investment">Initial Investment</label>
        <input id='initial-investment' className="rounded-lg py-1 px-2 text-white outline outline-white md:max-w-64" type="number" min="0" data-field="initialInvestment" onChange={onChange} value={data.initialInvestment} />
      </div>

      <div className="mx-auto flex flex-col gap-1 items-start">
        <label className='uppercase font-semibold text-xs text-white tracking-wider' htmlFor="annual-investment">Annual Investment</label>
        <input id='annual-investment' className="rounded-lg py-1 px-2 text-white outline outline-white md:max-w-64" type="number" min="0" data-field="annualInvestment" onChange={onChange} value={data.annualInvestment} />
      </div>

      <div className="mx-auto flex flex-col gap-1 items-start">
        <label className='uppercase font-semibold text-xs text-white tracking-wider' htmlFor="expected-return">Expected Return</label>
        <input id='expected-return' className="rounded-lg py-1 px-2 text-white outline outline-white md:max-w-64" type="number" min="0" data-field="expectedReturn" onChange={onChange} value={data.expectedReturn} />
      </div>

      <div className="mx-auto flex flex-col gap-1 items-start">
        <label className='uppercase font-semibold text-xs text-white tracking-wider' htmlFor="duration">Duration</label>
        <input id='duration' className="rounded-lg py-1 px-2 text-white outline outline-white md:max-w-64" type="number" min="0" data-field="duration" onChange={onChange} value={data.duration} />
      </div>


    </div>
  );
}



export default Card;

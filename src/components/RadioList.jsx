const timeFrameOptions = ["daily", "weekly", "monthly"];

const RadioList = ({ timeframe, onChange }) => (
  <fieldset className="flex justify-around rounded-xl bg-app-navy-900 px-6 py-2">
    <legend className="sr-only">Choose a time period</legend>
    {timeFrameOptions.map((option) => (
      <div className="flex" key={option}>
        <input
          type="radio"
          name="timeframe"
          id={option}
          value={option}
          checked={timeframe === option}
          className="peer sr-only"
          onChange={(event) => onChange(event.target.value)}
        />
        <label
          className="flex min-h-11 w-full cursor-pointer items-center rounded-sm text-sm text-app-purple-500 hover:text-white peer-checked:font-medium peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white"
          htmlFor={option}
        >
          {option[0].toUpperCase() + option.slice(1)}
        </label>
      </div>
    ))}
  </fieldset>
);

export default RadioList;

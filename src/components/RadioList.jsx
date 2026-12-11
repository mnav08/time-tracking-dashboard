const timeFrameOptions = ["daily", "weekly", "monthly"];

const RadioList = ({ timeframe, onChange }) => (
  <div className="categories bg-app-navy-900 rounded-xl p-2">
    <fieldset>
      {timeFrameOptions.map((option) => (
        <div key={option}>
          <input
            type="radio"
            name="timeframe"
            id={option}
            value={option}
            checked={timeframe === option}
            onChange={(event) => onChange(event.target.value)}
          />
          <label htmlFor={option}>
            {option[0].toUpperCase() + option.slice(1)}
          </label>
        </div>
      ))}
    </fieldset>
  </div>
);

export default RadioList;

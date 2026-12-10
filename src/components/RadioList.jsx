const timeFrameOptions = ["Daily", "Weekly", "Monthly"];

const RadioList = () => {
  return (
    <div className="categories bg-app-navy-900 rounded-xl p-2">
      <fieldset>
        {timeFrameOptions.map((option) => (
          <div key={`timeFrame_${option}`}>
            <input type="radio" name="categories" id={option} />
            <label htmlFor={option}>{option}</label>
          </div>
        ))}
      </fieldset>
    </div>
  );
};
export default RadioList;

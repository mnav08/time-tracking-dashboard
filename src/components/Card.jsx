const Card = ({ title, current, previous, timeframe }) => {
  const timeframeLabels = {
    daily: "Yesterday",
    weekly: "Last Week",
    monthly: "Last Month",
  };

  //lookup the timeframe key in the object to assign a label. default is daily if left value is null/undefined
  const timeframeLabel = timeframeLabels[timeframe] ?? timeframeLabels.daily;

  return (
    <article className="p-2 border flex flex-col border-cyan-50 my-4 text-amber-50">
      <p>{title}</p>
      <p>{current}hrs</p>
      <p>
        {timeframeLabel} - {previous}hrs
      </p>
    </article>
  );
};
export default Card;

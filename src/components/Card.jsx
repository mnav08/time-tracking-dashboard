const Card = ({ title, current, previous, timeframe }) => {
  const timeframeLabels = {
    daily: "Yesterday",
    weekly: "Last Week",
    monthly: "Last Month",
  };

  //lookup the timeframe key in the object to assign a label. default is daily if left value is null/undefined
  const timeframeLabel = timeframeLabels[timeframe] ?? timeframeLabels.daily;

  return (
    <article>
      <p>{title}</p>
      <p>{current}hrs</p>
      <p>
        {timeframeLabel} -- {previous}hrs
      </p>
    </article>
  );
};
export default Card;

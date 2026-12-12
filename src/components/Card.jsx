const Card = ({ title, current, previous, timeframe }) => {
  const timeframeLabels = {
    daily: "Yesterday",
    weekly: "Last Week",
    monthly: "Last Month",
  };

  //lookup the timeframe key in the object to assign a label. default is daily if left value is null/undefined
  const timeframeLabel = timeframeLabels[timeframe] ?? timeframeLabels.daily;

  return (
    <div className="outer-card">
      <div
        className={
          title === "Self Care" ? "outer-card-self-care" : `outer-card-${title}`
        }
        aria-hidden="true"
      ></div>
      <article className="relative -mt-2 min-h-37 rounded-xl bg-app-navy-900 px-6 py-5 text-amber-50">
        <p className="mb-6 text-sm font-medium">{title}</p>
        <p className="text-[2.5rem] leading-[1.1] font-light">{current}hrs</p>
        <p className="mt-2 text-xs text-app-navy-200">
          {timeframeLabel} - {previous}hrs
        </p>
      </article>
    </div>
  );
};
export default Card;

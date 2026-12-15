import ellipsis from "../assets/images/icon-ellipsis.svg";

const Card = ({ title, current, previous, timeframe, className = "" }) => {
  const timeframeLabels = {
    daily: "Yesterday",
    weekly: "Last Week",
    monthly: "Last Month",
  };

  //lookup the timeframe key in the object to assign a label. default is daily if left value is null/undefined
  const timeframeLabel = timeframeLabels[timeframe] ?? timeframeLabels.daily;

  return (
    <div className={`outer-card ${className}`}>
      <div
        className={
          title === "Self Care" ? "outer-card-self-care" : `outer-card-${title}`
        }
        aria-hidden="true"
      ></div>
      <article className="relative -mt-2 flex min-h-37 cursor-pointer justify-between rounded-xl bg-app-navy-900 px-4 py-5 text-amber-50 hover:bg-app-purple-500">
        <div className="inner-left flex flex-col justify-center">
          <p className="mb-6 text-lg font-bold">{title}</p>
          <p className="text-[2.5rem] leading-[1.1]">{current}hrs</p>
        </div>

        <div className="inner-right ml-auto flex flex-col items-end justify-center gap-4">
          <img src={ellipsis} alt="" className="block" width={25} />
          <p className="mt-2 text-sm text-app-navy-200">
            {timeframeLabel} - {previous}hrs
          </p>
        </div>
      </article>
    </div>
  );
};
export default Card;

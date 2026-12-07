import Card from "./Card";
const CardGrid = ({ items, timeframeState }) => {
  items.map((item) => (
    <Card
      key={item.title}
      title={item.title}
      timeframe={timeframeState}
      current={item.timeframes.timeframeState.current}
      previous={item.timeframes.timeframeState.previous}
    />
  ));
};
export default CardGrid;

import Card from "./Card";

/**
 * [items] array of objects containig data to populate cards
 * 'timeframeState' state passed as prop from App.jsx
 */
const CardsGrid = ({ items, timeframeState }) => (
  <section className="flex flex-col gap-6">
    {items.map((item) => {
      const timeframe = item.timeframes[timeframeState]; //selected timeframe by user

      return (
        <Card
          key={item.title}
          title={item.title}
          timeframe={timeframeState}
          current={timeframe.current}
          previous={timeframe.previous}
        />
      );
    })}
  </section>
);

export default CardsGrid;

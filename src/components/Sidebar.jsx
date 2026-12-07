import avatar from "../assets/images/image-jeremy.png";

const Sidebar = () => {
  return (
    <section className="border p-2 bg-app-purple-600 rounded-xl">
      <div className="user-info">
        <img src={avatar} alt="user profile picture" width={200} />
        <small>Report for</small>
        <p>Jeremy Robson</p>
      </div>
      <div className="categories bg-app-navy-900">
        <fieldset>
          <div>
            <input type="radio" name="categories" id="daily" />
            <label htmlFor="daily">Daily</label>
          </div>
          <div>
            <input type="radio" name="categories" id="weekly" />
            <label htmlFor="weekly">Weekly</label>
          </div>
          <div>
            <input type="radio" name="categories" id="monthly" />
            <label htmlFor="monthly">Monthly</label>
          </div>
        </fieldset>
      </div>
    </section>
  );
};
export default Sidebar;

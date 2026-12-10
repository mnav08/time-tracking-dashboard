import avatar from "../assets/images/image-jeremy.png";

const Sidebar = () => {
  return (
    <section className="border p-2 bg-app-purple-600 rounded-xl">
      <div className="user-info">
        <img src={avatar} alt="user profile picture" width={200} />
        <small>Report for</small>
        <p>Jeremy Robson</p>
      </div>
    </section>
  );
};
export default Sidebar;

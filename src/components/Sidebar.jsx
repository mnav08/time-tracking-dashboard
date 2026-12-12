import avatar from "../assets/images/image-jeremy.png";

const Sidebar = () => {
  return (
    <section className="border px-2 py-6 bg-app-purple-600 rounded-xl flex alig-center justify-center gap-4">
      <div>
        <img
          src={avatar}
          alt="user profile picture"
          width={100}
          className=" border-white rounded-full border-4"
        />
      </div>
      <div className="text-content flex flex-col justify-center">
        <small className="block text-xs text-app-purple-500 md:text-sm">
          Report for
        </small>
        <p className="text-2xl leading-tight font-light text-app-navy-200 md:text-3xl">
          Jeremy Robson
        </p>
      </div>
    </section>
  );
};
export default Sidebar;

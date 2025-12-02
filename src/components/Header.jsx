import header2 from "../assets/header2.png";
export default function Header({ openContact, openFeedback }) {
  return (
    <header className="bg-white shadow-xl fixed top-0 left-0 w-full z-50">
      <nav className="px-10 flex justify-between items-center h-[14vh] bg-black">
        <a href="#">
          <img src={header2} className="h-15 w-50" />
        </a>

        <div className="flex md:flex-row flex-col md:gap-5 gap-1">
          <button
            onClick={openContact}
            className="px-4 py-2 bg-fuchsia-700 text-white rounded-lg hover:bg-fuchsia-600 transition cursor-pointer"
          >
            Contact Us
          </button>

          <button
            onClick={openFeedback}
            className="px-4 py-2 bg-rose-800 hover:bg-rose-600 text-white rounded-lg  transition cursor-pointer"
          >
            Feedback
          </button>
        </div>
      </nav>
    </header>
  );
}

import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import { Heart } from "lucide-react";
import avt from "./../assets/Avatars_.png";

function Forum() {
  const posts = [
    {
      id: 1,
      title: "Improving energy efficiency of your home",
      desc: "Improving energy efficiency of your home Improving energy efficiency....",
      views: "651,324",
      comments: 56,
      likes: "36,6545",
      author: "Pavel Gvay",
      time: "3 weeks ago",
    },
    {
      id: 2,
      title: "Improving energy efficiency of your home",
      desc: "Improving energy efficiency of your home Improving energy efficiency....",
      views: "651,324",
      comments: 56,
      likes: "36,6545",
      author: "Pavel Gvay",
      time: "3 weeks ago",
    },
    {
      id: 3,
      title: "Improving energy efficiency of your home",
      desc: "Improving energy efficiency of your home Improving energy efficiency....",
      views: "651,324",
      comments: 56,
      likes: "36,6545",
      author: "Pavel Gvay",
      time: "3 weeks ago",
    },
    {
      id: 4,
      title: "Improving energy efficiency of your home",
      desc: "Improving energy efficiency of your home Improving energy efficiency....",
      views: "651,324",
      comments: 56,
      likes: "36,6545",
      author: "Pavel Gvay",
      time: "3 weeks ago",
    },
    {
      id: 5,
      title: "Improving energy efficiency of your home",
      desc: "Improving energy efficiency of your home Improving energy efficiency....",
      views: "651,324",
      comments: 56,
      likes: "36,6545",
      author: "Pavel Gvay",
      time: "3 weeks ago",
    },
    {
      id: 6,
      title: "Improving energy efficiency of your home",
      desc: "Improving energy efficiency of your home Improving energy efficiency....",
      views: "651,324",
      comments: 56,
      likes: "36,6545",
      author: "Pavel Gvay",
      time: "3 weeks ago",
    },
  ];
  return (
    <>
      <div className="relative">
        <Header />

        <main className="relative ">
          <section className="">
            <div className="h-[186px] bg-[#F5FDFF] flex items-center justify-center flex-col space-y-2">
              <h1 className="text-4xl font-bold  text-center">Forum</h1>
              <div>
                <p className="text-center">
                  Explore the latest trend in the realestate community.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center my-12 mb-5 space-x-2">
              <div className="border-1 border-[#C5F1FD] space-x-2 p-4 border-1 rounded-xl">
                <i className="fa fa-search"></i>
                <input type="search" placeholder="Search keywords" />
              </div>
              <button className="bg-[#1381A0] p-4 text-white font-bold rounded-xl">
                Search
              </button>
            </div>
            <div className="px-2 mb-8">
              <select className="w-full border-1 p-3 border-[#C5F1FD] rounded-lg">
                <option>Recent</option>
              </select>
            </div>
          </section>
          <section className="px-2">
            <div className="w-full flex flex-col items-center gap-4 p-4 bg-[#F3FAFF] min-h-screen">
              {posts.map((item) => (
                <div
                  key={item.id}
                  className="w-full max-w-[450px] bg-white rounded-2xl shadow p-5 flex flex-col gap-3"
                >
                  <h2 className="text-lg font-semibold">{item.title}</h2>
                  <p className="text-sm text-gray-600 leading-snug">
                    {item.desc}
                  </p>

                  <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
                    <span>{item.views} Views</span>
                    <span>{item.comments} comments</span>
                    <span className="flex items-center gap-1">
                      {item.likes}
                      <Heart size={15} className="text-gray-300" />
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mt-3">
                    <img
                      src={avt}
                      alt="avatar"
                      className="w-9 h-9 rounded-full"
                    />
                    <div>
                      <p className="text-sm font-medium">{item.author}</p>
                      <p className="text-xs text-gray-500">{item.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="">
              <div className="border-1 border-[#C5F1FD] p-2 rounded-xl">
                <textarea
                  placeholder={`Subject Title \n \n Let's share what going on your mind`}
                  className="bg-[#F4F6F8] p-2 w-full h-[300px] rounded-lg mt-2"
                ></textarea>
                <button className="p-3 mt-4 font-semibold rounded-lg px-5 text-white bg-[#1381A0]">
                  Create Post
                </button>
              </div>
            </div>
          </section>
        </main>

        <div className="mt-24">
          <Footer />
        </div>
      </div>
    </>
  );
}
export default Forum;

import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import { Heart } from "lucide-react";
import avt from "./../assets/Avatars_.png";
import CommentCard from "./CommentCard";

function ForumIII() {
  const textBlock =
    "Explore the hottest property trends in the UK! From charming urban flats to serene countryside estates, our latest blog dives into the top-selling properties that are capturing buyers' hearts. Discover what makes these homes stand out in the competitive market, and find your own slice of British real estate. Explore the hottest property trends in the UK! From charming urban flats to serene countryside estates, our latest blog dives into the top-selling properties that are capturing buyers' hearts.";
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
            <div className="mx-auto bg-white rounded-xl p-6 font-sans">
              <div className="flex items-center mb-4">
                <img
                  src={avt}
                  alt="avatar"
                  className="w-12 h-12 rounded-full mr-3"
                />
                <div>
                  <div className="font-semibold text-[1.05rem]">Pavel Gvay</div>
                  <div className="text-gray-500 text-sm">3 weeks ago</div>
                </div>
              </div>

              <h2 className="text-xl font-semibold mb-3">
                Which properties are selling best right now?
              </h2>

              <p className="text-gray-700 leading-relaxed mb-4">
                Explore the hottest property trends in the UK! From charming
                urban flats to serene countryside estates, our latest blog dives
                into the top-selling properties that are capturing buyers'
                hearts. Discover what makes these homes stand out in the
                competitive market, and find your own slice of British real
                estate... Explore the hottest property trends in the UK! From
                charming urban flats to serene countryside estates, our latest
                blog dives into the top-selling properties that are capturing
                buyers' hearts.
              </p>

              <h3 className="text-lg font-semibold mb-2">
                Best-Selling Properties in the UK
              </h3>

              <p className="text-gray-700 leading-relaxed mb-4">
                Urban properties with green spaces are in high demand. Gardens,
                terraces, and communal outdoor areas attract buyers. Properties
                with home gyms, wellness spaces, and nearby fitness centers are
                popular. Health and well-being considerations drive buyer
                choices.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                Proximity to jogging paths, yoga studios, and health food stores
                is a plus. Compact homes in central locations attract first-time
                buyers.
              </p>

              <div className="flex justify-between text-gray-500 text-sm">
                <span>651,324 Views</span>
                <span>36,6545 Likes</span>
                <span>56 comments</span>
              </div>
            </div>
          </section>
          <section className="px-2 mt-24">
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
          <section className="mt-12">
            <CommentCard
              name="Pavel Gvay"
              time="3 weeks ago"
              text={textBlock}
              likes="36,6545"
              avatar={avt}
            />
            <CommentCard
              name="Pavel Gvay"
              time="3 weeks ago"
              text={textBlock}
              likes="36,6545"
              avatar={avt}
            />
          </section>
        </main>

        <div className="mt-24">
          <Footer />
        </div>
      </div>
    </>
  );
}
export default ForumIII;

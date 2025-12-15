import avt from "./../assets/Avatars_.png";

const CommentCard = ({ name, time, text, likes, avatar }) => {
  return (
    <div className="bg-white rounded-lg p-4 mx-2 mb-6">
      <div className="flex items-center gap-3 mb-2">
        <img src={avt} alt="avatar" className="w-10 h-10 rounded-full" />
        <div>
          <p className="font-semibold text-gray-800">{name}</p>
          <p className="text-sm text-gray-500">{time}</p>
        </div>
      </div>

      <p className="text-gray-700 text-sm leading-relaxed mb-4">{text}</p>

      <div className="flex items-center justify-between text-sm text-gray-600">
        <span>{likes} Likes</span>
        <button className="text-blue-600 font-medium hover:underline">
          Add Comment
        </button>
      </div>
    </div>
  );
};

export default CommentCard;

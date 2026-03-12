import PropTypes from "prop-types";
import { useState } from "react";
import "./FriendList.css";

function FriendListItem({ avatar, name, isOnline, id }) {
  const [isFollowing, setIsFollowing] = useState(false);
  const [animationClass, setAnimationClass] = useState("");

  const handleFollowClick = () => {
    if (isFollowing) {
      setAnimationClass("animate-scroll-down");
    } else {
      setAnimationClass("animate-scroll-up");
    }

    setTimeout(() => {
      setIsFollowing(!isFollowing);
      setAnimationClass("");
    }, 500);
  };

  return (
    <li className={`item ${animationClass}`}>
      <span className={"status " + (isOnline ? "online" : "offline")} />
      <img className="avatar" src={avatar} alt="User avatar" width="48" />
      <p className="name">{name}</p>
      <button 
        className={`follow-btn ${isFollowing ? "following" : ""}`}
        onClick={handleFollowClick}
      >
        {isFollowing ? "✓ Following" : "+ Follow"}
      </button>
    </li>
  );
}

FriendListItem.propTypes = {
  avatar: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  isOnline: PropTypes.bool.isRequired,
  id: PropTypes.string.isRequired,
};

export default function FriendList({ friends }) {
  return (
    <ul className="friend-list">
      {friends.map((f) => (
        <FriendListItem
          key={f.id}
          id={f.id}
          avatar={f.avatar}
          name={f.name}
          isOnline={f.isOnline}
        />
      ))}
    </ul>
  );
}

FriendList.propTypes = {
  friends: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      avatar: PropTypes.string.isRequired,
      isOnline: PropTypes.bool.isRequired,
    })
  ).isRequired,
};
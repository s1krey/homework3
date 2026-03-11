import PropTypes from "prop-types";
import "./FriendList.css";

function FriendListItem({ avatar, name, isOnline }) {
  return (
    <li className="item">
      <span className={"status " + (isOnline ? "online" : "offline")} />
      <img className="avatar" src={avatar} alt="User avatar" width="48" />
      <p className="name">{name}</p>
    </li>
  );
}

FriendListItem.propTypes = {
  avatar: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  isOnline: PropTypes.bool.isRequired,
};

export default function FriendList({ friends }) {
  return (
    <ul className="friend-list">
      {friends.map((f) => (
        <FriendListItem
          key={f.id}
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
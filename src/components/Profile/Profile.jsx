import { useState, useEffect } from "react";
import "./Profile.css";

const formatNumber = (num) => {
  if (typeof num === 'string') return num;
  return num.toLocaleString('en-US');
};

export default function Profile({ username, tag, location, avatar, stats, links }) {
  const [followersAnimation, setFollowersAnimation] = useState("");
  const [prevFollowers, setPrevFollowers] = useState(stats.followers);

  useEffect(() => {
    if (stats.followers !== prevFollowers) {
      // Определяем направление анимации
      if (stats.followers > prevFollowers) {
        setFollowersAnimation("animate-count-up");
      } else {
        setFollowersAnimation("animate-count-down");
      }

      // Убираем анимацию через 600ms
      const timer = setTimeout(() => {
        setFollowersAnimation("");
        setPrevFollowers(stats.followers);
      }, 600);

      return () => clearTimeout(timer);
    }
  }, [stats.followers, prevFollowers]);

  return (
    <div className="profile">
      <div className="description">
        <img src={avatar} alt="User avatar" className="avatar" />

        <p className="name">{username}</p>
        <p className="tag">@{tag}</p>
        <p className="location">{location}</p>
        <p className="links">
          <a href={links} target="_blank" rel="noopener noreferrer">
            Tiktok
          </a>
        </p>
      </div>

      <ul className="stats">
        <li>
          <span className="label">Followers</span>
          <span className={`quantity ${followersAnimation}`}>{formatNumber(stats.followers)}</span>
        </li>

        <li>
          <span className="label">Views</span>
          <span className="quantity">{formatNumber(stats.views)}</span>
        </li>

        <li>
          <span className="label">Likes</span>
          <span className="quantity">{formatNumber(stats.likes)}</span>
        </li>
      </ul>
    </div>
  );
}
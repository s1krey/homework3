import { useEffect, useState } from "react";
import Profile from "./components/Profile/Profile";
import Statistics from "./components/Statistics/Statistics";
import FriendList from "./components/FriendList/FriendList";
import TransactionHistory from "./components/TransactionHistory/TransactionHistory";
import user from "./user.json";
import data from "./data.json";
import friends from "./friends.json";
import transactions from "./transactions.json";
import "./App.css";

function App() {

  const [stats, setStats] = useState(user.stats);
  const [activeTask, setActiveTask] = useState(null);

  const fetchTikTokData = () => {
    fetch("http://localhost:5000/tiktok")
      .then(res => res.json())
      .then(data => {
        setStats({
          followers: data.followers || user.stats.followers,
          views: user.stats.views,
          likes: data.likes || user.stats.likes
        });

      })
      .catch(err => {
        setStats(user.stats);
      });
  };

  useEffect(() => {
    fetchTikTokData();

    const interval = setInterval(() => {
      fetchTikTokData();
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app">
      <div className="task-switch">
        <button
          className={activeTask === 1 ? "active" : ""}
          onClick={() => setActiveTask(prev => (prev === 1 ? null : 1))}
        >
          Задание 1
        </button>
        <button
          className={activeTask === 2 ? "active" : ""}
          onClick={() => setActiveTask(prev => (prev === 2 ? null : 2))}
        >
          Задание 2
        </button>
        <button
          className={activeTask === 3 ? "active" : ""}
          onClick={() => setActiveTask(prev => (prev === 3 ? null : 3))}
        >
          Список друзей
        </button>
        <button
          className={activeTask === 4 ? "active" : ""}
          onClick={() => setActiveTask(prev => (prev === 4 ? null : 4))}
        >
          История транзакций
        </button>
      </div>

      {activeTask === 1 && (
        <Profile
          username={user.username}
          tag={user.tag}
          location={user.location}
          avatar={user.avatar}
          stats={stats}
          links={user.links.Tiktok}
        />
      )}
      {activeTask === 2 && <Statistics title="Upload stats" stats={data} />}
      {activeTask === 3 && <FriendList friends={friends} />}
      {activeTask === 4 && <TransactionHistory items={transactions} />}
    </div>
  );
}

export default App;
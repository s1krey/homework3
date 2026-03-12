import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();

app.use(cors());

app.get("/tiktok", async (req, res) => {
  try {
    const response = await axios.get("https://www.tiktok.com/@codeinm3xy", {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8"
      }
    });

    const html = response.data;
    
    let followers = 0;
    let likes = 0;

    const followersMatch = html.match(/"followerCount":(\d+)|"follower_count":(\d+)|followerCount["\s:]*(\d+)/i);
    if (followersMatch) {
      followers = parseInt(followersMatch[1] || followersMatch[2] || followersMatch[3]);
    }

    const likesMatch = html.match(/"heartCount":(\d+)|"like_count":(\d+)|diggCount["\s:]*(\d+)/i);
    if (likesMatch) {
      likes = parseInt(likesMatch[1] || likesMatch[2] || likesMatch[3]);
    }

    if (followers === 0) followers = 8770;
    if (likes === 0) likes = 295000;

    console.log(`Fetched TikTok data - Followers: ${followers}, Likes: ${likes}`);

    res.json({
      followers: followers,
      likes: likes,
    });

  } catch (error) {
    console.error("Error fetching TikTok data:", error.message);
    res.json({
      followers: 8770,
      likes: 295000,
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
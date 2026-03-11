import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();

app.use(cors());

app.get("/tiktok", async (req, res) => {
  try {
    const response = await axios.get("https://www.tiktok.com/@codeinm3xy", {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
      }
    });

    const html = response.data;
    const followersMatch = html.match(/"followerCount":(\d+)/);
    const likesMatch = html.match(/"heartCount":(\d+)/);
    const videosMatch = html.match(/"videoCount":(\d+)/);

    res.json({
      followers: followersMatch ? parseInt(followersMatch[1]) : 0,
      likes: likesMatch ? parseInt(likesMatch[1]) : 0,
      videos: videosMatch ? parseInt(videosMatch[1]) : 0
    });

  } catch (error) {
    console.error("Error fetching TikTok data:", error.message);
    res.json({
      followers: 8770,
      likes: 295000,
      videos: 0
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
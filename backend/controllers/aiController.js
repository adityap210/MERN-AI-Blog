import { generateBlog } from "../services/geminiService.js";

export const generateBlogWithAI = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Title is required",
      });
    }

    const blog = await generateBlog(title);

    res.status(200).json(blog);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to generate blog",
    });
  }
};
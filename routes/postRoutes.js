import express from "express";
import User from "../models/User.js";
import Post from "../models/Post.js";

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const { apiKey } = req.query;
        const { userId, content } = req.body;

        const user = await User.findOne({ apiKey });

        if (!user) {
            return res.status(401).json({
                message: "apiKey không hợp lệ",
            });
        }

        const newPost = await Post.create({
            userId,
            content,
            createdAt: new Date(),
            updatedAt: new Date(),
        });
        res.status(201).json({
            message: "Tạo bài post thành công",
            data: newPost,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const { apiKey } = req.query;
        const { id } = req.params;
        const { content } = req.body;

        const user = await User.findOne({ apiKey });

        if (!user) {
            return res.status(401).json({
                message: "apiKey không hợp lệ",
            });
        }
        const post = await Post.findById(id);

        if (!post) {
            return res.status(404).json({
                message: "Không tìm thấy bài post",
            });
        }

        post.content = content;
        post.updatedAt = new Date();

        await post.save();

        res.json({
            message: "Cập nhật thành công",
            data: post,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
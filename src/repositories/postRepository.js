import Post from "../models/Post.js";

class PostRepository {
    async create(post) {
        // Aseguramos que los campos nuevos estén presentes
        const newPost = {
            title: post.title,
            content: post.content,
            hashtags: post.hashtags || [],
            imageUrl: post.imageUrl || '',
            createdAt: post.createdAt || Date.now(),
            updatedAt: post.updatedAt || null,
            user: post.user
        };
        return await Post.create(newPost);
    }

    async findAll() {
        return await Post.find().populate("user");
    }

    async findByUser(userId) {
        return await Post.find({ user: userId }).populate("user");
    }

    async update(postId, postData) {
        // Actualizamos updatedAt y los campos nuevos
        const updateData = {
            ...postData,
            updatedAt: Date.now()
        };
        return await Post.findByIdAndUpdate(postId, updateData, { new: true });
        // { new: true } => devuelve el post actualizado en vez del antiguo
    }

    async delete(postId) {
        return await Post.findByIdAndDelete(postId);
    }
}

export default new PostRepository();
import * as repo from '../repository/post.repository.js';

class PostService {
    async createPost(author, data) {
        // TODO add post. data example: {
        // 	"title": "JavaEE",
        // 	"content": "Java is the best for backend",
        // 	"tags":["Java", "Spring", "backend", "JEE"]
        // }
        const post = await repo.createPost(author, data);
        return {
            id: post._id.toString(),
            author: post.author,
            title: post.title,
            content: post.content,
            tags: post.tags,
        };
    }

    async getPostById(id) {
        const post = await repo.findPostById(id);
        if (!post) return null;

        return {
            id: post._id.toString(),
            author: post.author,
            title: post.title,
            content: post.content,
            tags: post.tags,
        };
    }
}

export default new PostService();
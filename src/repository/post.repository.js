import Post from "../model/post.js";

export function createPost(author, data) {
    return Post.create({
        author,
        ...data
    });
}

export function findPostById(id) {
    return Post.findById(id).lean();
}
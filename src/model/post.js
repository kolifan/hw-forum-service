import mongoose from 'mongoose';

// TODO add post. data example: {
// 	"title": "JavaEE",
// 	"content": "Java is the best for backend",
// 	"tags":["Java", "Spring", "backend", "JEE"]
// }

const postSchema = new mongoose.Schema({
    author: {type: String, required: true},
    title: {type: String, required: true},
    content: {type: String, required: true},
    tags: {
        type: [String],
        default: []
    }
}, {
    versionKey: false,
})

const Post = mongoose.model('Post', postSchema, 'forum');

export default Post;

import './Posts.css';
import { User } from 'lucide-react';

interface Post {
    id: number;
    titulo: string;
    mensagem: string;
    imagem: string | null;
}

interface PostsProps {
    posts: Post[];
}

function Posts({ posts }: PostsProps) {
    return (
        <div className="posts-container">
            {posts.map((post) => (
                <article className="post" key={post.id}>
                    <User className='user-icon'/>
                    <h2>{post.titulo}</h2>
                    <p>{post.mensagem}</p>
                    {post.imagem && <img src={post.imagem} alt="post" />}
                </article>
            ))}
        </div>
    );
}

export default Posts;
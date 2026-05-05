import { useState } from 'react';
import { usePage, router, Link } from '@inertiajs/react';
import { Post, Props } from '@/types/posts';
import { Card, CardHeader, CardContent, CardFooter } from '../ui/card';
import { Button } from '../ui/button';
import { Heart, Trash2, Eye, Edit } from 'lucide-react';

export default function ListPost({ posts, showAuthor = true }: Props) {
    const { auth } = usePage().props as any;
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const handleDelete = (postId: number) => {
        if (confirm('Êtes-vous sûr de vouloir supprimer cet article ?')) {
            setDeletingId(postId);

            router.delete(route('posts.destroy', postId), {
                onFinish: () => setDeletingId(null),
            });
        }
    };

    const handleLike = (postId: number) => {
        router.post(route('posts.like', postId), {}, {
            preserveScroll: true,
            preserveState: true,
        });
    };

    const canEditPost = (post: Post) => auth.user?.id === post.user_id;

    return (
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
                <Card key={post.id} className="overflow-hidden">

                    {post.image && (
                        <img
                            src={`/storage/${post.image}`}
                            alt={post.title}
                            className="object-cover w-full h-48"
                        />
                    )}

                    <CardHeader>
                        <h3 className="text-xl font-semibold">
                            {post.title}
                        </h3>
                    </CardHeader>

                    <CardContent>
                        <p className="text-gray-600 line-clamp-3">
                            {post.description}
                        </p>

                        <div className="flex justify-between text-sm text-gray-500 mt-2">
                            {showAuthor && <span>Par {post.author.name}</span>}
                            <span>
                                {new Date(post.created_at).toLocaleDateString('fr-FR')}
                            </span>
                        </div>
                    </CardContent>

                    <CardFooter className="flex justify-between">

                        {/* LIKE */}
                        <div className="flex items-center space-x-2">
                            <button
                                onClick={() => handleLike(post.id)}
                                className={`transition-colors ${
                                    post.is_liked
                                        ? 'text-red-600'
                                        : 'text-gray-500'
                                }`}
                            >
                                <Heart
                                    className="w-6 h-6"
                                    fill={post.is_liked ? 'currentColor' : 'none'}
                                />
                            </button>

                            <span>{post.likes_count}</span>
                        </div>

                        {/* ACTIONS */}
                        <div className="flex space-x-2">

                            <Link href={route('posts.show', post.id)}>
                                <Eye />
                            </Link>

                            {canEditPost(post) && (
                                <>
                                    <Link href={route('posts.edit', post.id)}>
                                        <Edit />
                                    </Link>

                                    <button
                                        onClick={() => handleDelete(post.id)}
                                        disabled={deletingId === post.id}
                                        className="text-red-600"
                                    >
                                        <Trash2 />
                                    </button>
                                </>
                            )}

                        </div>
                    </CardFooter>
                </Card>
            ))}
        </div>
    );
}

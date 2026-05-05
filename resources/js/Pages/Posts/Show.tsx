import Nav from "@/Components/Nav"
import { Button } from "@/Components/ui/button"
import { ShowProps } from "@/types/posts"
import { Head, Link, router } from "@inertiajs/react"
import { Heart } from "lucide-react"

export default function Show({auth, post}: ShowProps) {

    const handleLike = () => {
        if (!auth.user) {
            window.location.href = route('login')
            return;
        }
        router.post(route('posts.like' , post.id), {}, {
            preserveScroll : true,
            preserveState: true
        })
    }

    const handleDelete = () => {
        if (confirm('Et tu veux vraiment supprimer ce post ?')) {
            router.delete(route('posts.destrory', post.id))
        }
    }

    const canEdit = auth.user?.id === post.user_id
  return (
    <div className="min-screen bg-gray-50">
        <Head title={post.title} />
        <Nav />
        <div className="py-12">
            <article className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                <div className="overflow-hidden bg-white shadow-md sm:rounded-lg">
                    <div className="p-6">
                        <div className="flex items-center justify-between mb-6">
                            <Link href="/" className="text-indigo-600 transition-color hover:text-indigo-800">
                                retour
                            </Link>
                            {canEdit && (
                                <div className="flex gap-4">
                                    <Link href={route('posts.edit', post.id)} className="text-indigo-600 transition hover:text-indigo-800-colors">
                                      Modifier
                                    </Link>
                                    <button onClick={handleDelete} className="text-red-500">
                                        Supprimer
                                    </button>
                                </div>
                            )

                            }
                        </div>

                        {post.image &&(
                            <div className="mb-8">
                                <img src={`/storage/${post.image}`} alt={post.title} className="object-cover w-full rounded h-96-lg" />
                            </div>
                        )}
                        <h1 className="mb-4 text-3xl font-bold text-gray-700">
                           {post.title}
                        </h1>

                        <div className="flex items-center justify-between mb-8 text-sm text-gray-500">
                            <div className="flex items-center gap-4">
                                <span>{post.author.name}</span>
                                <span>*</span>
                                <span>{new Date(post.created_at).toLocaleDateString('fr-FR')}</span>
                            </div>
                            <div className="flex items-conter grap-2">
                                <button onClick={handleLike} className={`transition-colors ${post.is_liked ? "text-red-600 hover-red-700" : "text-gray-500 hover:text-red-700"}`}>
                                    <Heart className="w-6 h-6" fill={post.is_liked ? "currentColor" : "none"} />
                                </button>

                                <span className="text-gray-600">
                                    {post.likes_count}
                                </span>
                            </div>
                        </div>

                        <div className="prose max-w-none">
                            <p className="text-gray-700">
                                 {post.description}
                            </p>
                        </div>
                    </div>
                </div>
            </article>
        </div>

    </div>
  )
}


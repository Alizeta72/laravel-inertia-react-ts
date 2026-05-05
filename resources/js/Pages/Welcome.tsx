import { Head, Link } from '@inertiajs/react';
import Nav from '@/Components/Nav';
import { Post } from '@/types/posts';
import { PageProps } from '@/types';
import ListPost from '@/Components/Post/ListPost';

interface WelcomeProps extends PageProps {
    posts: Post[];
    canRegister: boolean;
}

export default function Welcome({ auth, posts, canRegister }: WelcomeProps) {
    return (
        <>
            <Head title="Welcome" />

            <div className="min-h-screen">
                <Nav />

                {/* HERO SECTION */}
                <div className="bg-white">
                    <div className="py-16 mx-auto max-w-7xl sm:py-24 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <h1 className="text-4xl font-black text-gray-800">
                                <span className="block">Bienvenue Sur</span>
                                <span className="block text-indigo-700">
                                    Notre Blog Communautaire
                                </span>
                            </h1>

                            <p className="max-w-md mx-auto mt-3 text-gray-500">
                                Kali ipsum dolor sit amet consectetur adipiscing
                                elit. Error sequi non iure accusamus dicta eaque
                                voluptate dolores sit ipsam dignissimos.
                            </p>

                            {!auth.user && canRegister && (
                                <div className="max-w-md mx-auto mt-5 sm:justify-center md:mt-8">
                                    <div className="rounded-md shadow-md">
                                        <Link
                                            href={route('register')}
                                            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 border rounded-md hover:bg-indigo-700"
                                        >
                                            Commencer
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* POSTS SECTION */}
                <div className="px-4 py-12 mx-auto max-w-7xl sm:px-6">
                    <div className="mb-12 text-center">
                        <h2 className="text-3xl font-extrabold text-gray-800">
                            Articles récents
                        </h2>

                        <p className="max-w-2xl mx-auto mt-3 text-xl text-gray-600">
                            Les derniers articles publiés par nos utilisateurs
                        </p>
                    </div>

                    {/* LIST POSTS */}
                    <ListPost posts={posts} />
                </div>
            </div>
        </>
    );
}

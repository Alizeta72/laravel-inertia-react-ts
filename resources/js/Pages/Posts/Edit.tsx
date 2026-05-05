import { FormEvent, useState } from "react";
import { Head, useForm } from "@inertiajs/react";
import { EditProps, PostFormData } from "@/types/posts";
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Edit({ post }: EditProps) {

    const { data, setData, put, processing, errors } = useForm<PostFormData>({
        title: post.title,
        description: post.description,
        image: null,
    });

    const [previewUrl, setPreviewUrl] = useState<string>(
        post.image ? `/storage/${post.image}` : ''
    );

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];

        if (file) {
            setData('image', file);

            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        put(route('posts.update', post.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Modifier le post
                </h2>
            }
        >
            <Head title="Modifier un post" />

            <div className="py-12">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6">

                            <h2 className="mb-6 text-2xl font-semibold">
                                Modifier le post
                            </h2>

                            <form onSubmit={handleSubmit} className="space-y-6">

                                {/* TITLE */}
                                <div className="space-y-2">
                                    <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                                        Titre
                                    </label>
                                    <input
                                        id="title"
                                        value={data.title}
                                        onChange={e => setData('title', e.target.value)}
                                        className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    />
                                    {errors.title && (
                                        <p className="text-sm text-red-500">{errors.title}</p>
                                    )}
                                </div>

                                {/* DESCRIPTION */}
                                <div className="space-y-2">
                                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                                        Description
                                    </label>
                                    <textarea
                                        id="description"
                                        value={data.description}
                                        onChange={e => setData('description', e.target.value)}
                                        rows={4}
                                        className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    />
                                    {errors.description && (
                                        <p className="text-sm text-red-500">{errors.description}</p>
                                    )}
                                </div>

                                {/* IMAGE */}
                                <div className="space-y-2">
                                    <label htmlFor="image" className="block text-sm font-medium text-gray-700">
                                        Image
                                    </label>

                                    {previewUrl && (
                                        <div className="w-full h-48 overflow-hidden border border-gray-200 rounded-lg">
                                            <img
                                                src={previewUrl}
                                                alt="preview"
                                                className="object-cover w-full h-full"
                                            />
                                        </div>
                                    )}

                                    <input
                                        type="file"
                                        id="image"
                                        onChange={handleImageChange}
                                        accept="image/*"
                                        className="block py-2 file:mr-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                                    />

                                    {errors.image && (
                                        <p className="text-sm text-red-500">{errors.image}</p>
                                    )}
                                </div>

                                {/* BUTTONS */}
                                <div className="flex justify-end gap-4 pt-4 border-t border-gray-100">
                                    <button
                                        type="button"
                                        className="px-4 py-2 text-sm border rounded hover:bg-gray-50"
                                        onClick={() => window.history.back()}
                                    >
                                        Annuler
                                    </button>


                                     {/* <button
                                            type="submit"
                                            disabled={processing}
                                            className="px-4 py-2 text-sm text-white bg-indigo-600 rounded hover:bg-indigo-700 disabled:opacity-50"
                                        >
                                            {processing ? 'Modification...' : 'Modifier'}
                                        </button> */}

                                    <button
                                        type="submit"
                                        className="px-4 py-2 text-sm text-white bg-red-600"
                                    >
                                       {processing ? 'Modification...' : 'Modifier'}
                                    </button>

                                </div>

                            </form>

                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

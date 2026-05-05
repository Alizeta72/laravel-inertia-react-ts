import React from 'react'
import {FormEvent, useState} from "react";
import {Head, useForm} from "@inertiajs/react";
import {CreateProps, PostFormData} from "@/types/posts";
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Label } from '@/Components/ui/label';
import { Input } from '@/Components/ui/input';
import { Textarea } from '@/Components/ui/textarea';
import { Button } from '@/Components/ui/button';


export default function Create({} : CreateProps) {

    const {data, setData, post, processing, errors, reset} = useForm<PostFormData>({
        title: '',
        description : '',
        image: null as File | null

    });
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) =>{
        const file = e.target.files?.[0];
        if(file){
            setData('image', file)
            const reader = new FileReader();
            reader.onloadend = ()=>{
                setPreviewUrl(reader.result as string);
            };
            reader.readAsDataURL(file)
        }
    }

    const handleSubmit =(e: FormEvent)=>{
        e.preventDefault()

        post(route('posts.store'), {
            onSuccess: ()=> {
                reset();
                setPreviewUrl('');
            }

        })
    }


  return (
    <AuthenticatedLayout header={<h2 className='text-xl font-semibold leading-tight text-gray-800'>
        Créer un post </h2>}>
        <Head title="Créer un post" />
        <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div className="overflow-hidden bg-white shadow-sm sm rounded-jg">
                <div className="p-6">
                    <h2 className="mb-6 text-2xl font-semiblod">Créer un post</h2>

                    <form onSubmit={handleSubmit} className='space-y-6' action="">
                        <div className="space-y-2">
                            <label htmlFor="title">Title</label>
                            <input id="title" value={data.title} onChange={e => setData('title', e.target.value)} />
                            {errors.title && <p className='text-sm text-red-500'>{errors.title} </p> }
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="description">Description</label>
                            <textarea id="description" value={data.description} onChange={e => setData('description', e.target.value)} />
                            {errors.description && <p className='text-sm text-red-500'>{errors.description} </p> }
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="image">Image</label>
                            <input type="file" id="image" onChange={handleImageChange} accept="images/*"
                            className="block py-2 mr-4 file:rounded-md file:border-0 file:text-sm file:text-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
                            {errors.image && <p className='text-sm text-red-500'>{errors.image} </p> }

                            {previewUrl && (
                                <div className="nt-2">
                                    <img src="{previewUrl}" alt="preciew" className='rounded-sm max-h-48' />
                                </div>
                            )}
                        </div>

                        <div className="flex items-center justify-end space-x-4">
                            <Button type="button" variant="outline"  className="px-4 py-2" onClick={() => window.history.back()}>
                                Annuler
                            </Button>
                            <Button type="submit" className="px-4 py-2" disabled={processing} >
                                {processing ? 'Création...' : 'Créer le post'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </AuthenticatedLayout>
  )
}

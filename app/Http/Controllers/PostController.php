<?php

namespace App\Http\Controllers;

use App\Models\post;
use Illuminate\Container\Attributes\Storage;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\Auth;


class PostController extends Controller
{
     public function create(): Response {
        if(!Auth::check()){
            abort(403);
        }
        return  Inertia::render('Posts/Create');
    }

    public function store(Request $request){
        if(!Auth::check()){
            abort(403);
        }
        $validated = $request->validate([
           'title' =>'required|string|max:255',
           'description' =>'required|string',
           'image' =>'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
        ]);

        $post = new post();
        $post->title = $validated['title'];
        $post->description = $validated['description'];
        $post->user_id = Auth::id();

        if($request->hasFile('image')){
            $path = $request->file('image')->store('posts', 'public');
            $post->image = $path;
       }
       $post->save();

       return redirect()->route('dashboard')->with('success','Posts créer avec succes');

    }

    public function show(post $post) : Response {
        return Inertia::render('Posts/Show',[
            'post'=> $post->load('author')
        ]);
    }

     public function edit(post $post) : Response {
        return Inertia::render('Posts/Edit',[
            'post'=> $post->load('author')
        ]);
    }

    public function update(Request $request, post $post){

        $validated = $request->validate([
           'title' =>'required|string|max:255',
           'description' =>'required|string',
           'image' =>'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
        ]);

        $post->title = $validated['title'];
        $post->description = $validated['description'];

        if($request->hasFile('image')){
            if ($post->image) {
                Storage::disk('public')->delete($post->image);
            }
            $path = $request->file('image')->store('posts', 'public');
            $post->image = $path;
       }
       $post->save();

       return redirect()->route('dashboard')->with('success','Posts modifier avec succes');

    }

    public function destroy(post $post){
        if($post->image){
            Storage::disk('public')->delete($post->image);
        }
        $post->delete();

        return redirect()->back()->with('success','Post supprimé avec succes');
    }

    public function like (post $post){
        $user = Auth::user();
        if($post->likedBy()->where('user_id',$user->id)->exists()){
            $post->likedBy()->detach($user->id);
            $message = 'Post retiré';
        }else {
            $post->likedBy()->attach($user->id);
            $message = 'Post liké';
        }
        return redirect()->back()->with('success',$message);
    }


}

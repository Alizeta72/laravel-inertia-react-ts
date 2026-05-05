<?php

namespace App\Http\Controllers;

use App\Models\post;
use Inertia\Inertia;
use Inertia\Response;


class WelcomeController extends Controller
{
   public function index() : Response
{
    $posts = post::with('author')->latest()->get();

    return Inertia::render('Welcome', [
        'posts' => $posts,
        'canRegister' => config('sevices.registration.enabled', true)
    ]);
   }
}

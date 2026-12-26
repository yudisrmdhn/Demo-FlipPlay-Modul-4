<?php

namespace App\Http\Controllers;

use App\Models\Media;
use Illuminate\Http\Request;
use App\Http\Resources\UserResource;

class CollectionController extends Controller
{
    /**
     * Menampilkan koleksi media milik pengguna yang sedang login.
     */
    public function index(Request $request)
    {
        $user = $request->user();

        $user->load('media');

        return new UserResource($user);
    }

    /**
     * Menambahkan media ke koleksi pengguna.
     */
    public function attach(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'media_id' => 'required|exists:media,id',
        ]);

        $mediaId = $validated['media_id'];

        if ($user->media()->where('media.id', $mediaId)->exists()) {
            return response()->json([
                'message' => 'Media sudah ada di koleksi pengguna.'
            ], 409);
        }

        $user->media()->attach($mediaId);

        return response()->json([
            'message' => 'Media berhasil ditambahkan ke koleksi.'
        ], 201);
    }

    /**
     * Menghapus media dari koleksi pengguna.
     */
    public function detach(Request $request, Media $media)
    {
        $user = $request->user();

        if (!$user->media()->where('media.id', $media->id)->exists()) {
            return response()->json([
                'message' => 'Media tidak ditemukan dalam koleksi pengguna.'
            ], 404);
        }

        $user->media()->detach($media->id);

        return response()->json([
            'message' => 'Media berhasil dihapus dari koleksi.'
        ]);
    }
}

<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Media;

class MediaSeeder extends Seeder
{
    public function run(): void
    {
        Media::updateOrCreate(
            ['id' => 1],
            [
                'title' => 'Naruto',
                'genre' => 'Action',
                'type' => 'Anime',
                'year' => 2002,
            ]
        );

        Media::updateOrCreate(
            ['id' => 2],
            [
                'title' => 'Titanic',
                'genre' => 'Romance',
                'type' => 'Film',
                'year' => 1997,
            ]
        );

        Media::updateOrCreate(
            ['id' => 3],
            [
                'title' => 'One Piece',
                'genre' => 'Adventure',
                'type' => 'Anime',
                'year' => 1999,
            ]
        );

        Media::updateOrCreate(
            ['id' => 4],
            [
                'title' => 'Interstellar',
                'genre' => 'Sci-Fi',
                'type' => 'Film',
                'year' => 2014,
            ]
        );

        Media::updateOrCreate(
            ['id' => 5],
            [
                'title' => 'Demon Slayer',
                'genre' => 'Action',
                'type' => 'Anime',
                'year' => 2019,
            ]
        );
    }
}

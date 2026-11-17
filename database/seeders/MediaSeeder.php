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
                'title' => 'Interstellar',
                'genre' => 'Sci-Fi',
                'type' => 'Film',
                'year' => 2014,
            ]
        );

        Media::updateOrCreate(
            ['title' => 'Parasite'],
            [
                'genre' => 'Thriller',
                'type' => 'Film',
                'year' => 2019,
            ]
        );

        Media::updateOrCreate(
            ['title' => 'Solo Leveling'],
            [
                'genre' => 'Action',
                'type' => 'Anime',
                'year' => 2024,
            ]
        );

        Media::updateOrCreate(
            ['title' => 'Attack on Titan'],
            [
                'genre' => 'Fantasy',
                'type' => 'Anime',
                'year' => 2013,
            ]
        );
    }
}

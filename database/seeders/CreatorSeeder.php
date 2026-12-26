<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class CreatorSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'creator@flipplay.com'],
            [
                'name' => 'FlipPlay Creator',
                'password' => 'creator123',
                'role' => 'creator',
            ]
        );
    }
}

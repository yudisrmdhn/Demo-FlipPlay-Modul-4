<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'yudhistira@gmail.com'],
            [
                'name' => 'Yudhistira',
                'password' => 'password123',
                'role' => 'user',
            ]
        );
    }
}

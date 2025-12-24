<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $adminEmail = 'adminbersenandung@gmail.com';

        // Check if admin already exists
        $adminUser = User::where('email', $adminEmail)->first();

        if (!$adminUser) {
            User::create([
                'name' => 'Admin Bersenandung',
                'email' => $adminEmail,
                'password' => 'SenandungAdmin', // Auto hashed by cast
                'role' => 'admin',
            ]);

            $this->command->info('Default Admin Account Created: adminbersenandung@gmail.com / SenandungAdmin');
        } else {
            // Update existing admin
            $adminUser->update([
                'password' => 'SenandungAdmin',
                'role' => 'admin',
            ]);

            $this->command->info('Admin Account Reset: adminbersenandung@gmail.com / SenandungAdmin');
        }
    }
}

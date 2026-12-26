<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateMediaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => 'sometimes|required|string|max:255',
            'type' => 'sometimes|required|in:Anime,Film',
            'genre' => 'sometimes|required|string|max:100',
            'year' => 'sometimes|required|integer|min:1900|max:' . date('Y'),

            // Validasi thumbnail
            'thumbnail' => 'sometimes|nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ];
    }
}

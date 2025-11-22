<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Schema;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class StaffController extends Controller
{
    /**
     * Display a listing of staff accounts.
     *
     * Suggested routes in routes/web.php:
     *
     * Route::middleware(['auth', 'verified', 'role:admin'])
     *     ->resource('staff', StaffController::class);
     *
     * Route::middleware(['auth', 'verified', 'role:admin'])
     *     ->get('/staff/next-id-number', [StaffController::class, 'nextIdNumber'])
     *     ->name('staff.next-id');
     */
    public function index(Request $request): Response
    {
        $search = (string) $request->string('search');

        $hasIdNumber = Schema::hasColumn('users', 'id_number');
        $hasPosition = Schema::hasColumn('users', 'position');
        $hasRole     = Schema::hasColumn('users', 'role');

        $query = User::query();

        if ($search !== '') {
            $query->where(function ($q) use ($search, $hasIdNumber, $hasPosition) {
                $q->where('name', 'like', '%' . $search . '%')
                  ->orWhere('email', 'like', '%' . $search . '%');

                if ($hasIdNumber) {
                    $q->orWhere('id_number', 'like', '%' . $search . '%');
                }

                if ($hasPosition) {
                    $q->orWhere('position', 'like', '%' . $search . '%');
                }
            });
        }

        $staff = $query
            ->orderByDesc('id')
            ->paginate(15)
            ->through(function (User $user) use ($hasIdNumber, $hasPosition, $hasRole) {
                return [
                    'id'        => $user->id,
                    'name'      => $user->name,
                    'email'     => $user->email,
                    'id_number' => $hasIdNumber ? $user->id_number : null,
                    'position'  => $hasPosition ? $user->position : null,
                    'role'      => $hasRole ? $user->role : null,
                ];
            });

        return Inertia::render('Staff/Index', [
            'staff' => $staff,
            'filters' => [
                'search' => $search,
            ],
        ]);
    }

    /**
     * Quick endpoint that mimics the old idStaff.php behaviour.
     *
     * Returns the next ID number based on users.id_number (or users.id as a fallback).
     */
    public function nextIdNumber()
    {
        $hasIdNumber = Schema::hasColumn('users', 'id_number');

        if ($hasIdNumber) {
            $last = User::whereNotNull('id_number')->max('id_number');
        } else {
            $last = User::max('id');
        }

        $next = $last ? ((int) $last + 1) : 1;

        return response()->json([
            'status'          => 'success',
            'next_id_number'  => $next,
            'using_column'    => $hasIdNumber ? 'id_number' : 'id',
        ]);
    }

    /**
     * Show the form for creating a new staff user.
     */
    public function create(): Response
    {
        $hasIdNumber = Schema::hasColumn('users', 'id_number');
        $hasPosition = Schema::hasColumn('users', 'position');
        $hasRole     = Schema::hasColumn('users', 'role');

        return Inertia::render('Staff/Create', [
            'meta' => [
                'hasIdNumber' => $hasIdNumber,
                'hasPosition' => $hasPosition,
                'hasRole'     => $hasRole,
            ],
        ]);
    }

    /**
     * Store a newly created staff user in storage.
     */
    public function store(Request $request)
    {
        $hasIdNumber = Schema::hasColumn('users', 'id_number');
        $hasPosition = Schema::hasColumn('users', 'position');
        $hasRole     = Schema::hasColumn('users', 'role');

        $rules = [
            'name'     => ['required', 'string', 'max:255'],
            'email'    => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ];

        if ($hasIdNumber) {
            $rules['id_number'] = ['required', 'numeric', 'unique:users,id_number'];
        }

        if ($hasPosition) {
            $rules['position'] = ['nullable', 'string', 'max:255'];
        }

        if ($hasRole) {
            $rules['role'] = ['nullable', 'string', 'max:50'];
        }

        $data = $request->validate($rules);

        $user = new User();
        $user->name     = $data['name'];
        $user->email    = $data['email'];
        $user->password = Hash::make($data['password']);

        if ($hasIdNumber && isset($data['id_number'])) {
            $user->id_number = $data['id_number'];
        }

        if ($hasPosition && array_key_exists('position', $data)) {
            $user->position = $data['position'];
        }

        if ($hasRole) {
            // Default all new staff to "enumerator" if role is not provided.
            $user->role = $data['role'] ?? 'enumerator';
        }

        $user->save();

        return redirect()
            ->route('staff.index')
            ->with('success', 'Staff user created successfully.');
    }

    /**
     * Show the form for editing the specified staff user.
     */
    public function edit(User $user): Response
    {
        $hasIdNumber = Schema::hasColumn('users', 'id_number');
        $hasPosition = Schema::hasColumn('users', 'position');
        $hasRole     = Schema::hasColumn('users', 'role');

        return Inertia::render('Staff/Edit', [
            'user' => [
                'id'        => $user->id,
                'name'      => $user->name,
                'email'     => $user->email,
                'id_number' => $hasIdNumber ? $user->id_number : null,
                'position'  => $hasPosition ? $user->position : null,
                'role'      => $hasRole ? $user->role : null,
            ],
            'meta' => [
                'hasIdNumber' => $hasIdNumber,
                'hasPosition' => $hasPosition,
                'hasRole'     => $hasRole,
            ],
        ]);
    }

    /**
     * Update the specified staff user in storage.
     */
    public function update(Request $request, User $user)
    {
        $hasIdNumber = Schema::hasColumn('users', 'id_number');
        $hasPosition = Schema::hasColumn('users', 'position');
        $hasRole     = Schema::hasColumn('users', 'role');

        $rules = [
            'name'  => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'email',
                'max:255',
                Rule::unique('users', 'email')->ignore($user->id),
            ],
            'password' => ['nullable', 'string', 'min:8', 'confirmed'],
        ];

        if ($hasIdNumber) {
            $rules['id_number'] = [
                'required',
                'numeric',
                Rule::unique('users', 'id_number')->ignore($user->id),
            ];
        }

        if ($hasPosition) {
            $rules['position'] = ['nullable', 'string', 'max:255'];
        }

        if ($hasRole) {
            $rules['role'] = ['nullable', 'string', 'max:50'];
        }

        $data = $request->validate($rules);

        $user->name  = $data['name'];
        $user->email = $data['email'];

        if (! empty($data['password'])) {
            $user->password = Hash::make($data['password']);
        }

        if ($hasIdNumber && array_key_exists('id_number', $data)) {
            $user->id_number = $data['id_number'];
        }

        if ($hasPosition && array_key_exists('position', $data)) {
            $user->position = $data['position'];
        }

        if ($hasRole && array_key_exists('role', $data)) {
            $user->role = $data['role'];
        }

        $user->save();

        return redirect()
            ->route('staff.index')
            ->with('success', 'Staff user updated successfully.');
    }

    /**
     * Remove the specified staff user from storage.
     */
    public function destroy(User $user)
    {
        // Optional: prevent currently authenticated user from deleting themselves
        // if (auth()->id() === $user->id) {
        //     return back()->with('error', 'You cannot delete your own account.');
        // }

        $user->delete();

        return redirect()
            ->route('staff.index')
            ->with('success', 'Staff user removed successfully.');
    }
}

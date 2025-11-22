<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RoleMiddleware
{
    /**
     * Simple role guard based on the users.role column.
     *
     * Register this in app/Http/Kernel.php inside the $routeMiddleware array:
     *
     *   'role' => \App\Http\Middleware\RoleMiddleware::class,
     *
     * Usage example in routes/web.php:
     *
     *   Route::middleware(['auth', 'verified', 'role:admin'])->group(function () {
     *       // admin-only routes...
     *   });
     *
     *   Route::middleware(['auth', 'verified', 'role:enumerator'])->group(function () {
     *       // enumerator-only routes...
     *   });
     */
    public function handle(Request $request, Closure $next, ...$roles): Response
    {
        $user = $request->user();

        if (! $user) {
            // If not authenticated, let auth middleware handle redirects,
            // but we can also send them to login as a fallback.
            return redirect()->route('login');
        }

        if (empty($roles)) {
            return $next($request);
        }

        $userRole = $user->role ?? null;

        if ($userRole === null || ! in_array($userRole, $roles, true)) {
            abort(403, 'You are not allowed to access this page.');
        }

        return $next($request);
    }
}

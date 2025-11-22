<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__ . '/../routes/web.php',
        commands: __DIR__ . '/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        /**
         * Route middleware aliases (can be used in routes like: ->middleware('role:admin')).
         */
        $middleware->alias([
            'role' => \App\Http\Middleware\RoleMiddleware::class,
            // kung meron ka pang ibang alias (auth, throttle, etc.)
            // idagdag mo rin dito:
            // 'auth' => \App\Http\Middleware\Authenticate::class,
        ]);

        /**
         * Web middleware group
         */
        $middleware->web(append: [
            \App\Http\Middleware\HandleInertiaRequests::class,
            \Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        //
    })
    ->create();

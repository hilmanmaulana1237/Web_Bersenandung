<?php

namespace App\Http\Middleware;

use Closure;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class JwtMiddleware
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $authHeader = $request->header('Authorization');

        if (!$authHeader) {
            return response()->json([
                'message' => 'No token provided'
            ], 403);
        }

        // Extract token from "Bearer TOKEN"
        $token = null;
        if (preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches)) {
            $token = $matches[1];
        }

        if (!$token) {
            return response()->json([
                'message' => 'No token provided'
            ], 403);
        }

        try {
            $decoded = JWT::decode($token, new Key(config('app.jwt_secret'), 'HS256'));

            // Attach user info to request
            $request->merge(['user' => $decoded]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Unauthorized: Invalid token'
            ], 401);
        }

        return $next($request);
    }
}

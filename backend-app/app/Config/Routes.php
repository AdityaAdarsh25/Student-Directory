<?php

use CodeIgniter\Router\RouteCollection;

/** @var RouteCollection $routes */
$routes->post('auth/login', 'Auth::login');
$routes->post('auth/logout', 'Auth::logout');

$routes->group('', ['filter' => 'auth'], static function ($routes) {
    $routes->get('auth/me', 'Auth::me');
    $routes->get('students', 'Students::index');
    $routes->post('students', 'Students::create');
    $routes->put('students/(:num)', 'Students::update/$1');
    $routes->delete('students/(:num)', 'Students::delete/$1');
    $routes->post('students/(:num)/photo', 'Students::upload/$1');
});

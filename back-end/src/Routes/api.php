<?php

use App\Controllers\CepController;
use App\Controllers\CustomerController;

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];

$base = '/teste_tecnico_cep/back-end/public';

$uri = str_replace($base, '', $uri);

if (
    $method === 'GET' &&
    preg_match('/\/api\/cep\/([0-9]{8})/', $uri, $matches)
) {

    (new CepController())
        ->search($matches[1]);

    exit;
}

if (
    $method === 'GET' &&
    $uri === '/api/customers'
) {

    (new CustomerController())
        ->index();

    exit;
}

if (
    $method === 'POST' &&
    $uri === '/api/customers'
) {

    (new CustomerController())
        ->store();

    exit;
}

http_response_code(404);

echo json_encode([
    "message" => "Route not found"
]);
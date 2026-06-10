<?php

namespace App\Controllers;

use App\Repositories\CustomerRepository;

class CustomerController
{
public function store(): void
{
    try {
        $data = json_decode(file_get_contents("php://input"), true);

        if (!$data) {
            http_response_code(400);
            echo json_encode(["message" => "JSON inválido"]);
            return;
        }

        $requiredFields = [
            'name',
            'email',
            'cep',
            'logradouro',
            'numero',
            'bairro',
            'cidade',
            'uf'
        ];

        foreach ($requiredFields as $field) {
            if (!isset($data[$field]) || trim($data[$field]) === '') {
                http_response_code(422);
                echo json_encode(["message" => "O campo {$field} é obrigatório"]);
                return;
            }
        }

        if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
            http_response_code(422);
            echo json_encode(["message" => "E-mail inválido"]);
            return;
        }

        if (!preg_match('/^\d{5}-?\d{3}$/', $data['cep'])) {
            http_response_code(422);
            echo json_encode(["message" => "CEP inválido"]);
            return;
        }

        if (!preg_match('/^[A-Z]{2}$/', strtoupper($data['uf']))) {
            http_response_code(422);
            echo json_encode(["message" => "UF inválida"]);
            return;
        }

        $repository = new CustomerRepository();
        $repository->create($data);

        http_response_code(201);
        echo json_encode([
            "message" => "Cadastro realizado"
        ]);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode([
            "message" => "Erro ao salvar cadastro"
        ]);
    }
}

    public function index(): void
    {
        $repository = new CustomerRepository();

        echo json_encode(
            $repository->all(),
            JSON_UNESCAPED_UNICODE
        );
    }
}
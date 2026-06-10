<?php

namespace App\Controllers;

use App\Services\ViaCepService;

class CepController
{
    public function search(string $cep): void
    {
        try {

            $service = new ViaCepService();

            echo json_encode(
                $service->find($cep),
                JSON_UNESCAPED_UNICODE
            );

        } catch (\Exception $e) {

            http_response_code(400);

            echo json_encode([
                "message" => $e->getMessage()
            ]);
        }
    }
}
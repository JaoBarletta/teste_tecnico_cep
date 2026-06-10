<?php

namespace App\Services;

class ViaCepService
{
    public function find(string $cep): array
    {
        $cep = preg_replace('/[^0-9]/', '', $cep);

        $url = $_ENV['VIA_CEP_URL'] . "/{$cep}/json/";

        $response = file_get_contents($url);

        if (!$response) {
            throw new \Exception("Erro ao consultar CEP");
        }

        $data = json_decode($response, true);

        if (isset($data['erro'])) {
            throw new \Exception("CEP não encontrado");
        }

        return [
            "cep" => $data["cep"],
            "logradouro" => $data["logradouro"],
            "bairro" => $data["bairro"],
            "cidade" => $data["localidade"],
            "uf" => $data["uf"]
        ];
    }
}
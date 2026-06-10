<?php

namespace App\Repositories;

use App\Config\Database;
use PDO;

class CustomerRepository
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::connect();
    }

    public function create(array $data): bool
    {
        $sql = "
            INSERT INTO customers
            (
                name,
                email,
                cep,
                logradouro,
                numero,
                complemento,
                bairro,
                cidade,
                uf
            )
            VALUES
            (
                :name,
                :email,
                :cep,
                :logradouro,
                :numero,
                :complemento,
                :bairro,
                :cidade,
                :uf
            )
        ";

        $stmt = $this->db->prepare($sql);

        return $stmt->execute($data);
    }

    public function all(): array
    {
        return $this->db
            ->query("SELECT * FROM customers ORDER BY id DESC")
            ->fetchAll();
    }
}
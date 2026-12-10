<?php

namespace App\Models;

use CodeIgniter\Model;

class StudentCredModel extends Model
{
    protected $table            = 'student_cred';
    protected $primaryKey       = 'student_pk';
    protected $useAutoIncrement = false;
    protected $returnType       = 'array';
    protected $allowedFields    = ['student_pk', 'email', 'password_hash'];
}
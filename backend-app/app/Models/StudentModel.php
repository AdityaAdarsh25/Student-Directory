<?php

namespace App\Models;

use CodeIgniter\Model;

class StudentModel extends Model
{
    protected $table            = 'students';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = true;
    protected $returnType       = 'array';
    protected $useSoftDeletes   = true;
    protected $deletedField     = 'deleted_at';
    protected $useTimestamps    = false;

    protected $allowedFields = [
        'student_id',
        'student_name',
        'date_of_birth',
        'year_of_study',
        'department',
        'profile_picture',
    ];

    protected $validationRules = [
        'id' => 'permit_empty|is_natural_no_zero',
        'student_id'    => 'required|max_length[20]|is_unique[students.student_id,id,{id}]',
        'student_name'  => 'required|max_length[100]',
        'date_of_birth' => 'required|valid_date[Y-m-d]',
        'year_of_study' => 'required|in_list[1,2,3,4]',
        'department'    => 'required|max_length[100]',
    ];

    protected $validationMessages = [
        'student_id' => [
            'is_unique' => 'That Student ID already exists.',
        ],
        'year_of_study' => [
            'in_list' => 'Year of study must be 1, 2, 3 or 4.',
        ],
    ];
}
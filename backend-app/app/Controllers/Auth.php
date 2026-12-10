<?php

namespace App\Controllers;

use App\Models\StudentCredModel;
use App\Models\StudentModel;
use CodeIgniter\RESTful\ResourceController;

class Auth extends ResourceController
{
    protected $format = 'json';

    // POST /auth/login
    public function login()
    {
        $input    = $this->request->getJSON(true) ?? [];
        $email    = strtolower(trim($input['email'] ?? ''));
        $password = $input['password'] ?? '';

        if (! $this->validateData(
            ['email' => $email, 'password' => $password],
            [
                'email'    => 'required|valid_email|max_length[254]',
                'password' => 'required|max_length[72]',
            ]
        )) {
            return $this->failValidationErrors($this->validator->getErrors());
        }

        $cred = (new StudentCredModel())->where('email', $email)->first();

        if ($cred === null || ! password_verify($password, $cred['password_hash'])) {
            return $this->failUnauthorized('Invalid email or password');
        }

        // find() skips soft-deleted students, so a deleted student can't log in
        $student = (new StudentModel())->find($cred['student_pk']);
        if ($student === null) {
            return $this->failUnauthorized('Invalid email or password');
        }

        $session = session();
        $session->regenerate(true);
        $session->set('student_pk', (int) $student['id']);

        return $this->respond($this->profile($student, $cred['email']));
    }

    // POST /auth/logout
    public function logout()
    {
        session()->destroy();
        return $this->respond(['message' => 'Logged out']);
    }

    // GET /auth/me (behind the auth filter)
    public function me()
    {
        $id      = session()->get('student_pk');
        $student = (new StudentModel())->find($id);
        $cred    = (new StudentCredModel())->find($id);

        return $this->respond($this->profile($student, $cred['email']));
    }

    private function profile(array $student, string $email): array
    {
        return [
            'id'              => $student['id'],
            'student_name'    => $student['student_name'],
            'email'           => $email,
            'profile_picture' => $student['profile_picture'],
        ];
    }
}
<?php

namespace App\Filters;

use App\Models\StudentModel;
use CodeIgniter\Filters\FilterInterface;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;

class AuthFilter implements FilterInterface
{
    public function before(RequestInterface $request, $arguments = null)
    {
        $id = session()->get('student_pk');

        if ($id === null || (new StudentModel())->find($id) === null) {
            session()->destroy();
            return service('response')
                ->setStatusCode(401)
                ->setJSON(['status' => 401, 'error' => 401, 'messages' => ['error' => 'Not logged in']]);
        }
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
    }
}
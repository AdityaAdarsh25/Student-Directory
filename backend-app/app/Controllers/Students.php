<?php

namespace App\Controllers;

use App\Controllers\BaseController;
use CodeIgniter\HTTP\ResponseInterface;
use App\Models\StudentModel;
use CodeIgniter\RESTful\ResourceController;
class Students extends ResourceController
{
    protected $modelName=StudentModel::class;
    protected $format='json';
    private const FIELDS = [
        'student_id',
        'student_name',
        'date_of_birth',
        'year_of_study',
        'department',
    ];


    public function index()
    {
                $page    = max(1, (int) ($this->request->getGet('page') ?? 1));
        $perPage = min(100, max(1, (int) ($this->request->getGet('per_page') ?? 10)));
        $search  = trim((string) $this->request->getGet('search'));
        if ($search !== '') {
            $this->model->like('student_name', $search);
        }

        $total = $this->model->countAllResults(false);
        $rows  = $this->model->findAll($perPage, ($page - 1) * $perPage);
        return $this->respond([
            'data' => $rows,
            'meta' => [
                'page'        => $page,
                'per_page'    => $perPage,
                'total'       => $total,
                'total_pages' => (int) ceil($total / $perPage),
            ],
        ]);
    }

    public function create(){
        $data = $this->payload();
        $id = $this->model->insert($data);
        if ($id === false) {
            return $this->failValidationErrors($this->model->errors());
        }

        return $this->respondCreated($this->model->find($id));
    }

    public function update($id = null)
    {
        if ($this->model->find($id) === null) {
            return $this->failNotFound('Student not found');
        }
        $data = $this->payload();
        if(empty($data)){
            return $this->fail("Nothing given to upload");
        }
        $data['id'] = $id;
        if ($this->model->update($id, $data) === false) {
            return $this->failValidationErrors($this->model->errors());
        }

        return $this->respond($this->model->find($id));
    }

    public function delete($id = null)
    {
        if($this->model->find($id) === null){
            return $this->failNotFound('Student does not exist');
        }

        $this->model->delete($id);
        return $this->respondDeleted(['id'=>$id]);
    }
    public function upload($id = null)
    {
        $student = $this->model->find($id);
        if ($student === null) {
            return $this->failNotFound('Student not found');
        }

        $rules = [
            'photo' => 'uploaded[photo]|is_image[photo]|mime_in[photo,image/jpg,image/jpeg,image/png]|max_size[photo,2048]',
        ];
        if (! $this->validate($rules)) {
            return $this->failValidationErrors($this->validator->getErrors());
        }

        $file = $this->request->getFile('photo');

        $dir = FCPATH . 'uploads';
        if (! is_dir($dir)) {
            mkdir($dir, 0755, true);
        }

        $name = $file->getRandomName();
        $file->move($dir, $name);

        // save the new filename, skipping the text-field rules (only the photo changes)
        $this->model->skipValidation(true)->update($id, ['profile_picture' => $name]);

        // remove the previous photo from disk only after the new one is saved
        if (! empty($student['profile_picture'])) {
            $old = $dir . DIRECTORY_SEPARATOR . basename($student['profile_picture']);
            if (is_file($old)) {
                unlink($old);
            }
        }

        return $this->respond($this->model->find($id));
    }

    // Accept JSON or form data, keep only whitelisted fields (never emp_id)
    private function payload(): array
    {
        $input = $this->request->getJSON(true) ?? $this->request->getPost() ?? [];
        return array_intersect_key($input, array_flip(self::FIELDS));

    }
}

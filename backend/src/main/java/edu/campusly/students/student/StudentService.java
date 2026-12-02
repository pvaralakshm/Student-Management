package edu.campusly.students.student;

import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class StudentService {
    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<Student> findAll() {
        return repository.findAllByOrderByIdDesc();
    }

    @Transactional(readOnly = true)
    public Student findById(Long id) {
        return repository.findById(id).orElseThrow(() -> new StudentNotFoundException(id));
    }

    public Student create(Student student) {
        if (repository.existsByEmailIgnoreCase(student.getEmail())) {
            throw new DuplicateStudentEmailException(student.getEmail());
        }
        student.setId(null);
        return repository.save(student);
    }

    public Student update(Long id, Student changes) {
        Student existing = findById(id);
        if (repository.existsByEmailIgnoreCaseAndIdNot(changes.getEmail(), id)) {
            throw new DuplicateStudentEmailException(changes.getEmail());
        }
        existing.setName(changes.getName());
        existing.setEmail(changes.getEmail());
        existing.setPhone(changes.getPhone());
        existing.setGender(changes.getGender());
        existing.setDateOfBirth(changes.getDateOfBirth());
        existing.setDepartment(changes.getDepartment());
        existing.setCourse(changes.getCourse());
        existing.setAddress(changes.getAddress());
        existing.setStatus(changes.getStatus());
        return repository.save(existing);
    }

    public void delete(Long id) {
        repository.delete(findById(id));
    }
}

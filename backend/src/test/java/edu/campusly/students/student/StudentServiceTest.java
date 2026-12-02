package edu.campusly.students.student;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.time.LocalDate;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource;

@SpringBootTest
@TestPropertySource(properties = {
        "spring.datasource.url=jdbc:h2:mem:student-test;MODE=MySQL;DB_CLOSE_DELAY=-1",
        "spring.datasource.driver-class-name=org.h2.Driver",
        "spring.datasource.username=root",
        "spring.datasource.password=root",
        "spring.jpa.hibernate.ddl-auto=create-drop"
})
class StudentServiceTest {
    @Autowired
    private StudentService service;

    @Test
    void createRejectsDuplicateEmail() {
        String email = uniqueEmail();
        service.create(student(email));

        assertThrows(DuplicateStudentEmailException.class, () -> service.create(student(email)));
    }

    @Test
    void updateKeepsEnrollmentDateAndId() {
        Student existing = service.create(student(uniqueEmail()));
        LocalDate enrollmentDate = existing.getEnrollmentDate();
        Student changes = student(uniqueEmail());
        changes.setName("Updated Student");

        Student result = service.update(existing.getId(), changes);

        assertEquals(existing.getId(), result.getId());
        assertEquals(enrollmentDate, result.getEnrollmentDate());
        assertEquals("Updated Student", result.getName());
        assertEquals(changes.getEmail(), result.getEmail());
    }

    @Test
    void findByIdThrowsWhenStudentDoesNotExist() {
        assertThrows(StudentNotFoundException.class, () -> service.findById(Long.MAX_VALUE));
    }

    private Student student(String email) {
        Student student = new Student();
        student.setName("Test Student");
        student.setEmail(email);
        student.setPhone("555-0100");
        student.setDepartment("Computer Science");
        student.setCourse("BSc Computer Science");
        return student;
    }

    private String uniqueEmail() {
        return UUID.randomUUID() + "@campus.edu";
    }
}

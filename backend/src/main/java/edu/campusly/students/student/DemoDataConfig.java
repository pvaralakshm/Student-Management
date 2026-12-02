package edu.campusly.students.student;

import java.time.LocalDate;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DemoDataConfig {
    @Bean
    CommandLineRunner seedStudents(StudentRepository repository) {
        return args -> {
            if (repository.count() > 0) return;
            repository.save(student("Olivia Rhye", "olivia.rhye@campus.edu", "+1 (555) 010-2847", "Female", "Computer Science", "BSc Computer Science"));
            repository.save(student("Phoenix Baker", "phoenix.baker@campus.edu", "+1 (555) 010-3948", "Male", "Business", "BBA Business Administration"));
            repository.save(student("Lana Steiner", "lana.steiner@campus.edu", "+1 (555) 010-1276", "Female", "Design", "BA Graphic Design"));
        };
    }

    private Student student(String name, String email, String phone, String gender, String department, String course) {
        Student student = new Student();
        student.setName(name);
        student.setEmail(email);
        student.setPhone(phone);
        student.setGender(gender);
        student.setDepartment(department);
        student.setCourse(course);
        student.setAddress("Northstar College");
        student.setStatus("Active");
        student.setEnrollmentDate(LocalDate.now().minusDays(7));
        return student;
    }
}

const today = new Date();
const daysAgo = (days) => {
  const date = new Date(today);
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
};

export const demoStudents = [
  { id: 1001, name: 'Olivia Rhye', email: 'olivia.rhye@campus.edu', phone: '+1 (555) 010-2847', gender: 'Female', dateOfBirth: '2003-04-12', department: 'Computer Science', course: 'BSc Computer Science', address: '24 Maple Street, Boston, MA', status: 'Active', enrollmentDate: daysAgo(2) },
  { id: 1002, name: 'Phoenix Baker', email: 'phoenix.baker@campus.edu', phone: '+1 (555) 010-3948', gender: 'Male', dateOfBirth: '2002-11-08', department: 'Business', course: 'BBA Business Administration', address: '8 Oak Avenue, Boston, MA', status: 'Active', enrollmentDate: daysAgo(5) },
  { id: 1003, name: 'Lana Steiner', email: 'lana.steiner@campus.edu', phone: '+1 (555) 010-1276', gender: 'Female', dateOfBirth: '2004-01-21', department: 'Design', course: 'BA Graphic Design', address: '107 Charles Street, Cambridge, MA', status: 'Active', enrollmentDate: daysAgo(9) },
  { id: 1004, name: 'Demi Wilkinson', email: 'demi.wilkinson@campus.edu', phone: '+1 (555) 010-8854', gender: 'Female', dateOfBirth: '2003-07-30', department: 'Psychology', course: 'BA Psychology', address: '16 Beacon Hill, Boston, MA', status: 'Inactive', enrollmentDate: daysAgo(14) },
  { id: 1005, name: 'Candice Wu', email: 'candice.wu@campus.edu', phone: '+1 (555) 010-7440', gender: 'Female', dateOfBirth: '2002-09-02', department: 'Computer Science', course: 'BSc Data Science', address: '52 Harvard Street, Cambridge, MA', status: 'Active', enrollmentDate: daysAgo(22) },
  { id: 1006, name: 'Natali Craig', email: 'natali.craig@campus.edu', phone: '+1 (555) 010-6743', gender: 'Female', dateOfBirth: '2004-05-17', department: 'Business', course: 'BBA Marketing', address: '4 Tremont Street, Boston, MA', status: 'Active', enrollmentDate: daysAgo(31) },
  { id: 1007, name: 'Drew Cano', email: 'drew.cano@campus.edu', phone: '+1 (555) 010-9432', gender: 'Male', dateOfBirth: '2003-02-11', department: 'Engineering', course: 'BEng Mechanical Engineering', address: '91 Main Street, Somerville, MA', status: 'Active', enrollmentDate: daysAgo(45) },
  { id: 1008, name: 'Andi Lane', email: 'andi.lane@campus.edu', phone: '+1 (555) 010-1189', gender: 'Non-binary', dateOfBirth: '2002-12-19', department: 'Design', course: 'BA Interaction Design', address: '28 Newbury Street, Boston, MA', status: 'Inactive', enrollmentDate: daysAgo(67) },
  { id: 1009, name: 'Orlando Diggs', email: 'orlando.diggs@campus.edu', phone: '+1 (555) 010-5336', gender: 'Male', dateOfBirth: '2003-08-06', department: 'Engineering', course: 'BEng Computer Engineering', address: '3 Garden Street, Cambridge, MA', status: 'Active', enrollmentDate: daysAgo(83) },
  { id: 1010, name: 'Kate Morrison', email: 'kate.morrison@campus.edu', phone: '+1 (555) 010-3097', gender: 'Female', dateOfBirth: '2004-03-26', department: 'Psychology', course: 'BA Psychology', address: '44 Boylston Street, Boston, MA', status: 'Active', enrollmentDate: daysAgo(105) },
  { id: 1011, name: 'Jared Dunn', email: 'jared.dunn@campus.edu', phone: '+1 (555) 010-6381', gender: 'Male', dateOfBirth: '2002-06-14', department: 'Computer Science', course: 'BSc Software Engineering', address: '12 Pearl Street, Boston, MA', status: 'Active', enrollmentDate: daysAgo(129) },
  { id: 1012, name: 'Sienna Kaur', email: 'sienna.kaur@campus.edu', phone: '+1 (555) 010-4622', gender: 'Female', dateOfBirth: '2003-10-04', department: 'Business', course: 'BBA Finance', address: '67 Broadway, Cambridge, MA', status: 'Active', enrollmentDate: daysAgo(158) },
];

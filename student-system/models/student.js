const Person = require('./person');

class Student extends Person {
    constructor(id, name, major) {
        super(id, name); // 부모 클래스의 생성자 호출
        this.major = major;
    }
}
module.exports = Student;
const test = require('node:test');
const assert = require('node:assert');

const { getStudentInfo, getGrade } = require('./app');

const student = {
    id: 102,
    name: 'Sara Khan',
    course: 'Computer Science',
    semester: 6
};

// Student information tests
test('Student ID should be correct', () => {
    assert.strictEqual(getStudentInfo(student).id, 102);
});

test('Student name should be correct', () => {
    assert.strictEqual(getStudentInfo(student).name, 'Sara Khan');
});

test('Student course should be correct', () => {
    assert.strictEqual(getStudentInfo(student).course, 'Software Engineering');
});

test('Student semester should be correct', () => {
    assert.strictEqual(getStudentInfo(student).semester, 6);
});

// Grade tests
test('getGrade: A grade', () => {
    assert.strictEqual(getGrade(90), 'A');
});

test('getGrade: B grade', () => {
    assert.strictEqual(getGrade(75), 'B');
});

test('getGrade: C grade', () => {
    assert.strictEqual(getGrade(65), 'C');
});

test('getGrade: D grade', () => {
    assert.strictEqual(getGrade(55), 'D');
});

test('getGrade: F grade', () => {
    assert.strictEqual(getGrade(30), 'F');
});

test('getGrade: boundary 80', () => {
    assert.strictEqual(getGrade(80), 'A');
});

test('getGrade: boundary 79', () => {
    assert.strictEqual(getGrade(79), 'B');
});

function findTopStudent(data) {
    const bestStudent = data.reduce((best, student) => {
        return student.score > best.score ? student : best;
    });

    return bestStudent.name;
}

module.exports = { findTopStudent };

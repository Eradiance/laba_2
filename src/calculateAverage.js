
function calculateAverage(data) {
    const sum = data.reduce((total, student) => {
        return total + student.score;
    }, 0);

    return sum / data.length;
}

module.exports = { calculateAverage };

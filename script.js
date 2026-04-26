document.addEventListener('DOMContentLoaded', () => {
    const regForm = document.getElementById('regForm');
    const resultBox = document.getElementById('resultBox');

    regForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // 1. Gather all data
        const formData = {
            firstName: document.getElementById('fn').value,
            lastName: document.getElementById('ln').value,
            dob: document.getElementById('dob').value,
            age: document.getElementById('age').value,
            gender: document.getElementById('gender').value,
            email: document.getElementById('email').value,
            course: document.getElementById('course').value
        };

        // 2. Button Visual Feedback
        const btn = document.getElementById('submitBtn');
        btn.disabled = true;
        btn.textContent = "Verifying Records...";

        // 3. Simulate Server Process
        setTimeout(() => {
            const studentID = "PTC-" + (new Date().getFullYear()) + "-" + Math.floor(1000 + Math.random() * 9000);

            // 4. Update Summary UI
            document.getElementById('resID').textContent = studentID;
            document.getElementById('resName').textContent = `${formData.lastName}, ${formData.firstName}`;
            document.getElementById('resProfile').textContent = `${formData.gender} | ${formData.age} years old (Born: ${formData.dob})`;
            document.getElementById('resCourse').textContent = formData.course;

            // 5. Switch Views
            regForm.classList.add('hidden');
            resultBox.classList.remove('hidden');
        }, 1500);
    });
});
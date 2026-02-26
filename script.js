// ===== 1) اختيار الدور =====
function chooseRole(role) {
    localStorage.setItem("selectedRole", role);
    window.location.href = "signup.html";
}

// ===== 2) بعد الضغط على Sign Up =====
function handleSignup() {

    let role = localStorage.getItem("selectedRole");

    if (role === "teacher") {
        window.location.href = "ProfileTeacher.html";
    } 
    else if (role === "student") {
        window.location.href = "ProfileStudent.html";
    } 
    else {
        alert("Please select a role first.");
        window.location.href = "role.html";
    }
}
//----------------------------


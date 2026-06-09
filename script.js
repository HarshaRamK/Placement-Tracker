if(localStorage.getItem("companies")==null){

    let sampleCompanies = [

        {
            company:"TCS",
            package:"4 LPA",
            criteria:"60%",
            deadline:"2026-06-30"
        },

        {
            company:"Infosys",
            package:"5 LPA",
            criteria:"65%",
            deadline:"2026-06-15"
        }
    ];

    localStorage.setItem(
        "companies",
        JSON.stringify(sampleCompanies)
    );
}

function login(){

    let role =
    document.getElementById("role").value;

    if(role==="student"){
        window.location="dashboard.html";
    }
    else{
        window.location="admin.html";
    }
}

function logout(){
    window.location="index.html";
}

function addCompany(){

    let company =
    document.getElementById("company").value;

    let package1 =
    document.getElementById("package").value;

    let criteria =
    document.getElementById("criteria").value;

    let companies =
    JSON.parse(localStorage.getItem("companies"));

    let deadline =
    document.getElementById("deadline").value;

    companies.push({
        company:company,
        package:package1,
        criteria:criteria,
        deadline:deadline
    });

    localStorage.setItem(
        "companies",
        JSON.stringify(companies)
    );

    alert("Placement Drive Added");

    location.reload();
}
function registerStudent(){

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let students =
    JSON.parse(localStorage.getItem("students")) || [];

    let exists = students.find(
        student => student.email === email
    );

    if(exists){
        alert("Email already registered");
        return;
    }

    students.push({
        name:name,
        email:email,
        password:password
    });

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    alert("Registration Successful");

    window.location.href = "index.html";
}

function studentLogin(){

    let email =
    document.getElementById("loginEmail").value;

    let password =
    document.getElementById("loginPassword").value;

    let students =
    JSON.parse(localStorage.getItem("students")) || [];

    let user = students.find(function(student){
        return student.email === email &&
               student.password === password;
    });

    if(user){

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(user)
        );

        alert("Login Successful");

        window.location.href =
        "dashboard.html";
    }
    else{
        alert("Invalid Email or Password");
    }
}

function adminLogin(){

    let username =
    document.getElementById("adminUser").value;

    let password =
    document.getElementById("adminPass").value;

    const adminUsername = "placementofficer";
    const adminPassword = "admin123";

    if(
        username === adminUsername &&
        password === adminPassword
    ){
        window.location.href =
        "admin.html";
    }
    else{
        alert(
            "Invalid Placement Officer Credentials"
        );
    }
}

if(window.location.pathname.includes("dashboard.html")){

    let user =
    localStorage.getItem("loggedInUser");

    if(!user){

        alert("Please Login First");

        window.location="index.html";
    }
}

function displayCompanies(){

    let companies =
    JSON.parse(localStorage.getItem("companies"));

    let applications =
    JSON.parse(localStorage.getItem("applications")) || [];

    let user =
    JSON.parse(localStorage.getItem("loggedInUser"));

    let output="";

    companies.forEach((c,index)=>{

        let applied =
        applications.find(a =>
            a.email === user.email &&
            a.company === c.company
        );

        output+=`
        <div class="card">
            <h3>${c.company}</h3>
            <p>Package: ${c.package}</p>
            <p>Eligibility: ${c.criteria}</p>
            <p>Deadline: ${c.deadline || "Not Specified"}</p>

            ${
                applied
                ? '<button disabled>Applied</button>'
                : `<button onclick="apply(${index})">Apply</button>`
            }
        </div>
        `;
    });

    document.getElementById("companyList").innerHTML=output;
}

function applicationCount(){

    let user =
    JSON.parse(localStorage.getItem("loggedInUser"));

    let applications =
    JSON.parse(localStorage.getItem("applications")) || [];

    let count =
    applications.filter(
        a => a.email === user.email
    ).length;

    document.getElementById(
        "applicationCount"
    ).innerHTML = count;
}

function showMyApplications(){

    let user =
    JSON.parse(
    localStorage.getItem("loggedInUser")
    );

    let applications =
    JSON.parse(
    localStorage.getItem("applications")
    ) || [];

    let output="";

    applications.forEach((a)=>{

        if(a.email===user.email){

        output+=`
        <div class="card">
            <h3>${a.company}</h3>
            <p>Applied On: ${a.date}</p>
        </div>
        `;
        }
    });

    document.getElementById(
        "myApplications"
    ).innerHTML=output;
}

function apply(index){

    let user =
    JSON.parse(
    localStorage.getItem("loggedInUser")
    );

    let companies =
    JSON.parse(
    localStorage.getItem("companies")
    );

    let applications =
    JSON.parse(
    localStorage.getItem("applications")
    ) || [];

    let alreadyApplied =
    applications.find(a =>
        a.email===user.email &&
        a.company===companies[index].company
    );

    if(alreadyApplied){
        alert("Already Applied");
        return;
    }

    applications.push({
    student:user.name,
    email:user.email,
    company:companies[index].company,
    date:new Date().toLocaleDateString()
});

    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );

    alert("Applied Successfully");
}

function showApplications(){

    let applications =
    JSON.parse(
    localStorage.getItem("applications")
    ) || [];

    let output="";

    applications.forEach((a)=>{

        output += `
        <div class="card">
            <h3>${a.student}</h3>
            <p>Email: ${a.email}</p>
            <p>Company: ${a.company}</p>
        </div>
        `;
    });

    document.getElementById(
        "applicationList"
    ).innerHTML = output;
}

function showStats(){

    let companies =
    JSON.parse(localStorage.getItem("companies")) || [];

    let applications =
    JSON.parse(localStorage.getItem("applications")) || [];

    let students =
    JSON.parse(localStorage.getItem("students")) || [];

    document.getElementById("totalCompanies")
    .innerHTML = companies.length;

    document.getElementById("totalApplications")
    .innerHTML = applications.length;

    document.getElementById("totalStudents")
    .innerHTML = students.length;
}

function showAdminCompanies(){

    let companies =
    JSON.parse(localStorage.getItem("companies"));

    let output="";

    companies.forEach((c,index)=>{

        output+=`
        <div class="card">
            <h3>${c.company}</h3>
            <p>Package: ${c.package}</p>
            <p>Eligibility: ${c.criteria}</p>

            <button onclick="deleteCompany(${index})">
                Delete
            </button>
        </div>
        `;
    });

    document.getElementById("adminCompanies").innerHTML=
    output;
}

function deleteCompany(index){

    let companies =
    JSON.parse(localStorage.getItem("companies"));

    companies.splice(index,1);

    localStorage.setItem(
        "companies",
        JSON.stringify(companies)
    );

    location.reload();
}

function searchCompany(){

    let search =
    document.getElementById("search")
    .value.toLowerCase();

    let companies =
    JSON.parse(localStorage.getItem("companies"));

    let output="";

    companies.forEach((c,index)=>{

        if(c.company.toLowerCase()
        .includes(search)){

            output+=`
            <div class="card">
                <h3>${c.company}</h3>
                <p>Package: ${c.package}</p>
                <p>Eligibility: ${c.criteria}</p>

                <button onclick="apply(${index})">
                    Apply
                </button>
            </div>
            `;
        }
    });

    document.getElementById("companyList").innerHTML=
    output;
}
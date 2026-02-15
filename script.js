let userData = [];

const userList = document.getElementById("userList");
const loader = document.getElementById("loader");
const errorDiv = document.getElementById("error");
const searchInput = document.getElementById("search");

async function fetchUsers() {
    try {
        loader.style.display = "block";
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("API Error");
        }

        const data = await response.json();
        userData = data;
        displayUsers(userData);
    } catch (error) {
        errorDiv.innerText = "Failed to load data!";
    } finally {
        loader.style.display = "none"
    }
}

function displayUsers(users) {
    userList.innerHTML = "";

    users.forEach(user => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
        <h3>${user.name}</h3>
        <p>Email: ${user.email}</p>
        <p>City: ${user.address.city}</p>
        `;
        userList.appendChild(div);
    });
}

function sortUsers() {
    const sorted = [...usersData].sort((a, b) => a.name.localCompare(b.name)
    );
    displayUsers(sorted);
}

searchInput.addEventListener("input", () => {
    const filtered = usersData.filter(user => user.name.tolowerCase().includes(searchInput.value.toLocaleLowerCase())
    );
    displayUsers(filtered);
});

fetchUsers();

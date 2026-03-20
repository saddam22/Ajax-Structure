// day 1-3: load Text
function loadText(){
   fetch('data/data.txt')
   .then(res => res.text())
   .then(data => {
    document.getElementById('output').innerText = data;
   });
}

// Day 4–7: Load Users JSON
function loadUsers(){
    fetch('data/user.json')
    .then(res => res.json())
    .then(user =>{
        let html = user.map(u => `<p>${u.name} - ${u.email}</p>`).join('')
        document.getElementById('output').innerHTML = html;

    });
}

// Day 8–12: Load Todos
function loadTodos(){
    fetch('data/todos.json')
    .then(res => res.json())
    .then(todos =>{
        showTodos(todos);
    });
}

// Search (Day 13–15)
document.getElementById('search').addEventListener('input', function(){
    let value = this.value.toLowerCase();
    fetch('data/todos.json')
    .then(res => res.json())
    .then(todos => {
        let filtered = todos.filter(t => t.task.toLowerCase().includes(value));
        showTodos(filtered);
    });
});

function showTodos(todos){
    let html = todos.map(t => `<li>${t.task}</li>`).join('');
    document.getElementById('output').innerHTML = `<ul>${html}</ul>`;
}

// Day 16–20: Comments + Loader
function loadComments(){
    document.getElementById('output').innerHTML = "Loading.........";
    fetch('data/comments.json')
    .then(res => res.json())
    .then(comments =>{
        let html = comments.map(c => `<p>${c.comment}</p>`).join('');
        document.getElementById('output').innerHTML = html;
    });
}

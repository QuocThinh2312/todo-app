const todoForm = document.querySelector('.todo-form');
const input = document.querySelector('.input');
const taskList = document.querySelector('#task-list');
const btn = document.querySelector('.submit-btn');
const emptyMessage = document.querySelector('.empty-message');
const div = document.createElement('div');

const tasks = JSON.parse(localStorage.getItem('tasks')) ?? [];

function escapeHTML(data) {
    return data
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

function renderTasks() {
    if (!tasks.length) {
        taskList.innerHTML = '';
        emptyMessage.hidden = false;
        return;
    }

    emptyMessage.hidden = true;

    const html = tasks
        .map(
            (task, index) =>
                `<li class="task-item ${
                    task.hasCompleted ? 'completed' : ''
                }" data-index='${index}'>
                    <span class="task-title" title="${escapeHTML(
                        task.title
                    )}">${escapeHTML(task.title)}</span>
                    <div class="task-action">
                        <button class="task-btn edit">Edit</button>
                        <button class="task-btn done">${
                            task.hasCompleted
                                ? 'Mark as undone'
                                : 'Mark as done'
                        }</button>
                        <button class="task-btn delete">Delete</button>
                    </div>
                </li>`
        )
        .join('');

    taskList.innerHTML = html;
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function isDuplicateTask(newTitle, currentTitle = null) {
    const isDuplicate = tasks.some(
        (task) =>
            task.title.toLowerCase() === newTitle.toLowerCase() &&
            newTitle !== currentTitle
    );

    if (isDuplicate) {
        alert(
            'Task with this title already exists! Please use a different task title!'
        );
    }

    return isDuplicate;
}

function handleTaskActions(e) {
    const taskItem = e.target.closest('.task-item');
    const index = +taskItem.dataset.index;
    const task = tasks[index];

    if (e.target.closest('.edit')) {
        let newTitle = prompt('Enter the new task title:', task.title);

        if (newTitle === null) return;

        newTitle = newTitle.trim();
        if (!newTitle) {
            alert('Task title cannot be empty!');
            return;
        }

        if (isDuplicateTask(newTitle, task.title)) return;

        tasks[index].title = newTitle;
        saveTasks();
        renderTasks();
        return;
    }

    if (e.target.closest('.done')) {
        task.hasCompleted = !task.hasCompleted;
        saveTasks();
        renderTasks();
        return;
    }

    if (e.target.closest('.delete')) {
        const isComfirmed = confirm(
            `Are you sure you want to delete "${task.title}"?`
        );

        if (isComfirmed) {
            tasks.splice(index, 1);
        }

        saveTasks();
        renderTasks();
    }
}

function addTask(e) {
    e.preventDefault();

    const value = input.value.trim();

    if (!value) {
        alert('Please write something!');
        input.value = '';
        input.focus();
        return;
    }

    const newTask = {
        title: value,
        hasCompleted: false,
    };

    if (!isDuplicateTask(newTask.title)) {
        tasks.unshift(newTask);
        saveTasks();
        renderTasks();
    }

    input.value = '';
    input.focus();
}

todoForm.addEventListener('submit', addTask);
taskList.addEventListener('click', handleTaskActions);

renderTasks();

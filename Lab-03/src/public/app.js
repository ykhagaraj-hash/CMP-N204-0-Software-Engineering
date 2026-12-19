const form = document.querySelector('#task-form');
const input = document.querySelector('#task-title');
const list = document.querySelector('#task-list');
const message = document.querySelector('#message');
const count = document.querySelector('#task-count');
const apiStatus = document.querySelector('#api-status');

async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${response.status})`);
  }
  return response.status === 204 ? null : response.json();
}

function render(tasks) {
  list.replaceChildren();
  count.textContent = `${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'}`;

  if (tasks.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = 'No tasks yet. Add your first task above.';
    list.append(empty);
    return;
  }

  for (const task of tasks) {
    const item = document.createElement('li');
    if (task.completed) item.classList.add('done');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', `Mark ${task.title} complete`);
    checkbox.addEventListener('change', async () => {
      try {
        await request(`/api/tasks/${task.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ completed: checkbox.checked })
        });
        await loadTasks();
      } catch (error) {
        message.textContent = error.message;
      }
    });

    const title = document.createElement('span');
    title.textContent = task.title;

    const remove = document.createElement('button');
    remove.className = 'delete';
    remove.type = 'button';
    remove.textContent = 'Delete';
    remove.addEventListener('click', async () => {
      try {
        await request(`/api/tasks/${task.id}`, { method: 'DELETE' });
        await loadTasks();
      } catch (error) {
        message.textContent = error.message;
      }
    });

    item.append(checkbox, title, remove);
    list.append(item);
  }
}

async function loadTasks() {
  const tasks = await request('/api/tasks');
  render(tasks);
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  message.textContent = '';
  const title = input.value.trim();
  if (!title) {
    message.textContent = 'Enter a task description.';
    return;
  }

  try {
    await request('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    });
    input.value = '';
    await loadTasks();
  } catch (error) {
    message.textContent = error.message;
  }
});

(async function initialise() {
  try {
    await request('/api/health');
    apiStatus.textContent = 'API connected';
    await loadTasks();
  } catch (error) {
    apiStatus.textContent = 'API unavailable';
    message.textContent = error.message;
  }
})();

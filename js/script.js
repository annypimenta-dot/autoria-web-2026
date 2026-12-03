document.addEventListener('DOMContentLoaded', () => {
  // ===== menu mobile =====
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
  }

  // ===== dados padrão do checklist =====
  const defaultHabits = [
    { id: 1, text: 'Beber 2L de Água', category: 'Hidratação', completed: true },
    { id: 2, text: 'Alongar por 10 min', category: 'Movimento', completed: true },
    { id: 3, text: '30 min de Leitura', category: 'Mente', completed: true },
    { id: 4, text: 'Meditação (5 min)', category: 'Mente', completed: false },
    { id: 5, text: 'Dormir 8h', category: 'Sono', completed: false }
  ];

  function getHabits() {
    const saved = localStorage.getItem('vitabalance_habits');
    return saved ? JSON.parse(saved) : defaultHabits;
  }

  function saveHabits(habits) {
    localStorage.setItem('vitabalance_habits', JSON.stringify(habits));
  }

  // ===== pilares e adição do checklist =====
  const filterButtons = document.querySelectorAll('.filter-btn');
  const pilarCards = document.querySelectorAll('.pilar-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      pilarCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'todos' || filter === category) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  const addFromPilarButtons = document.querySelectorAll('.add-from-pilar');
  addFromPilarButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-habito');
      const category = btn.getAttribute('data-cat');
      const habits = getHabits();

      habits.push({
        id: Date.now(),
        text,
        category,
        completed: false
      });

      saveHabits(habits);
      window.location.href = 'checklist.html';
    });
  });

  // ===== barra de progresso =====
  const habitList = document.getElementById('habit-list');
  const habitForm = document.getElementById('habit-form');
  const habitInput = document.getElementById('habit-input');
  const habitCategory = document.getElementById('habit-category');
  const progressFill = document.getElementById('progress-fill');
  const progressPercent = document.getElementById('progress-percent');
  const progressMessage = document.getElementById('progress-message');
  const resetDayBtn = document.getElementById('reset-day-btn');
  const restoreDefaultBtn = document.getElementById('restore-default-btn');

  function updateProgress(habits) {
    if (!progressFill) return;
    const total = habits.length;
    const completed = habits.filter((h) => h.completed).length;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

    progressFill.style.width = `${percent}%`;
    progressPercent.textContent = `${percent}% Completo`;

    if (percent === 0) {
      progressMessage.textContent = 'Vamos começar o dia!';
    } else if (percent < 50) {
      progressMessage.textContent = 'Bom começo! Continue assim.';
    } else if (percent < 100) {
      progressMessage.textContent = 'Ótimo ritmo! Você está quase lá.';
    } else {
      progressMessage.textContent = 'Parabéns! Meta diária 100% concluída!';
    }
  }

  function renderHabits() {
    if (!habitList) return;
    const habits = getHabits();
    habitList.innerHTML = '';

    habits.forEach((habit) => {
      const li = document.createElement('li');
      li.className = `habit-item ${habit.completed ? 'completed' : ''}`;

      li.innerHTML = `
        <label class="habit-left">
          <input type="checkbox" ${habit.completed ? 'checked' : ''} data-id="${habit.id}">
          <div class="habit-info">
            <span class="habit-title">${habit.text}</span>
            <span class="habit-cat">${habit.category}</span>
          </div>
        </label>
        <button type="button" class="delete-btn" data-id="${habit.id}" title="Remover hábito">&#10005;</button>
      `;

      habitList.appendChild(li);
    });

    updateProgress(habits);
  }

  if (habitList) {
    renderHabits();

    habitForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = habitInput.value.trim();
      if (!text) return;

      const habits = getHabits();
      habits.push({
        id: Date.now(),
        text,
        category: habitCategory.value,
        completed: false
      });

      saveHabits(habits);
      habitInput.value = '';
      renderHabits();
    });

    habitList.addEventListener('click', (e) => {
      const id = Number(e.target.getAttribute('data-id'));
      if (!id) return;

      let habits = getHabits();

      if (e.target.type === 'checkbox') {
        habits = habits.map((h) =>
          h.id === id ? { ...h, completed: e.target.checked } : h
        );
        saveHabits(habits);
        renderHabits();
      }

      if (e.target.classList.contains('delete-btn')) {
        habits = habits.filter((h) => h.id !== id);
        saveHabits(habits);
        renderHabits();
      }
    });

    resetDayBtn.addEventListener('click', () => {
      const habits = getHabits().map((h) => ({ ...h, completed: false }));
      saveHabits(habits);
      renderHabits();
    });

    restoreDefaultBtn.addEventListener('click', () => {
      saveHabits(defaultHabits);
      renderHabits();
    });
  }

  // ===== 5. PÁGINA SOBRE: VALIDAÇÃO DE FORMULÁRIO =====
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('nome').value.trim();
      const email = document.getElementById('email').value.trim();
      const mensagem = document.getElementById('mensagem').value.trim();

      if (!nome || !email || !mensagem) {
        formFeedback.textContent = 'Por favor, preencha todos os campos antes de enviar.';
        formFeedback.className = 'form-feedback error';
        return;
      }

      if (!email.includes('@') || !email.includes('.')) {
        formFeedback.textContent = 'Por favor, insira um endereço de e-mail válido.';
        formFeedback.className = 'form-feedback error';
        return;
      }

      formFeedback.textContent = `Obrigado, ${nome}! Sua sugestão foi enviada com sucesso.`;
      formFeedback.className = 'form-feedback success';
      contactForm.reset();
    });
  }
});
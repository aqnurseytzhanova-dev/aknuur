let currentTimeframe = 'weekly';

const colorMap = {
  'Work': '#FF6348',
  'Play': '#56CCF2',
  'Study': '#FF1493',
  'Exercise': '#2ED573',
  'Social': '#A855F7',
  'Self Care': '#FFD93D'
};

async function initializeDashboard() {
  try {
    const response = await fetch('./data.json');
    const activities = await response.json();
    
    renderCards(activities);
    attachFilterListeners();
  } catch (error) {
    console.error('Error loading data:', error);
  }
}

function renderCards(activities) {
  const container = document.getElementById('cards-container');
  
  if (!container) {
    console.error('Container with id "cards-container" not found');
    return;
  }
  
  container.innerHTML = '';
  
  activities.forEach(activity => {
    const timeData = activity.timeframes[currentTimeframe];
    const card = createCard(activity.title, timeData, colorMap[activity.title]);
    container.appendChild(card);
  });
}

function createCard(title, timeData, color) {
  const card = document.createElement('div');
  card.className = 'activity-card';
  card.style.borderTopColor = color;
  
  card.innerHTML = `
    <div class="card-header">
      <h3>${title}</h3>
      <button class="menu-btn">⋯</button>
    </div>
    <div class="card-body">
      <div class="current-hours">${timeData.current}hrs</div>
      <div class="previous-hours">Last ${getPeriodLabel(currentTimeframe)} - ${timeData.previous}hrs</div>
    </div>
  `;
  
  return card;
}

function getPeriodLabel(timeframe) {
  const labels = {
    'daily': 'Day',
    'weekly': 'Week',
    'monthly': 'Month'
  };
  return labels[timeframe] || timeframe;
}

function attachFilterListeners() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  
  filterButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      filterButtons.forEach(btn => btn.classList.remove('active'));

      e.target.classList.add('active');

      currentTimeframe = e.target.dataset.timeframe;

      loadAndRender();
    });
  });
}

async function loadAndRender() {
  try {
    const response = await fetch('./data.json');
    const activities = await response.json();
    renderCards(activities);
  } catch (error) {
    console.error('Error reloading data:', error);
  }
}

document.addEventListener('DOMContentLoaded', initializeDashboard);

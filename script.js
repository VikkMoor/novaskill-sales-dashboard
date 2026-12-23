
// ===== ДАННЫЕ =====

const months = ['Июнь', 'Июль', 'Август'];

const warmContacts = [92, 127, 176];
const hotLeads = [9, 14, 18];

let selectedMonth = 2;


// ===== СОЗДАНИЕ ГРАФИКА =====

const chartCanvas = document.getElementById('leadsChart');

const chart = new Chart(chartCanvas, {
    type: 'line',

    data: {
        labels: months,

        datasets: [
            {
                label: 'Тёплые контакты',
                data: warmContacts,

                borderColor: '#75A994',
                backgroundColor: 'rgba(117, 169, 148, 0.10)',

                borderWidth: 3,
                tension: 0.35,
                fill: true,

                pointRadius: (context) =>
                    context.dataIndex === selectedMonth ? 7 : 4,

                pointBackgroundColor: '#75A994',
                pointBorderColor: '#262B30',
                pointBorderWidth: 2,

                yAxisID: 'y'
            },

            {
                label: 'Горячие заявки',
                data: hotLeads,

                borderColor: '#C49A72',
                backgroundColor: '#C49A72',

                borderWidth: 3,
                tension: 0.35,
                fill: false,

                pointRadius: (context) =>
                    context.dataIndex === selectedMonth ? 7 : 4,

                pointBackgroundColor: '#C49A72',
                pointBorderColor: '#262B30',
                pointBorderWidth: 2,

                yAxisID: 'y1'
            }
        ]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        interaction: {
            mode: 'index',
            intersect: false
        },

        plugins: {
            legend: {
                display: false
            },

            tooltip: {
                backgroundColor: '#343B40',
                titleColor: '#F0F1F2',
                bodyColor: '#D5DADD',
                padding: 12,
                cornerRadius: 8
            }
        },

        scales: {
            x: {
                grid: {
                    display: false
                },

                ticks: {
                    color: '#A3ABB1',
                    font: {
                        size: 12
                    }
                }
            },

            y: {
                type: 'linear',
                position: 'left',

                beginAtZero: true,

                title: {
                    display: true,
                    text: 'Тёплые контакты',
                    color: '#75A994'
                },

                ticks: {
                    color: '#A3ABB1'
                },

                grid: {
                    color: 'rgba(163, 171, 177, 0.10)'
                }
            },

            y1: {
                type: 'linear',
                position: 'right',

                beginAtZero: true,
                max: 20,

                title: {
                    display: true,
                    text: 'Горячие заявки',
                    color: '#C49A72'
                },

                ticks: {
                    color: '#A3ABB1',
                    stepSize: 5
                },

                grid: {
                    drawOnChartArea: false
                }
            }
        }
    }
});


// ===== ПЕРЕКЛЮЧЕНИЕ МЕСЯЦЕВ =====

const periodButtons = document.querySelectorAll('.period-btn');

function updatePeriod(monthIndex) {
    selectedMonth = monthIndex;

    const warm = warmContacts[monthIndex];
    const hot = hotLeads[monthIndex];

    // Обновляем показатели
    document.getElementById('warmValue').textContent = warm;
    document.getElementById('hotValue').textContent = hot;

    const share = (hot / warm * 100)
        .toFixed(1)
        .replace('.', ',');

    document.getElementById('hotShare').textContent = share + '%';

    // Обновляем активную кнопку
    periodButtons.forEach((button, index) => {
        button.classList.toggle(
            'active',
            index === monthIndex
        );
    });

    // Обновляем выделение точки на графике
    chart.update();
}


// ===== ОБРАБОТЧИКИ КНОПОК =====

periodButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const monthIndex = Number(button.dataset.month);
        updatePeriod(monthIndex);
    });
});


// Начальное состояние
updatePeriod(selectedMonth);


// ===== ПЕРЕКЛЮЧЕНИЕ ВОРОНКИ ПРОДАЖ =====

const funnelData = {
    warm: {
        values: [64, 18, 7],
        description: 'Из 100 тёплых контактов полностью оплачивают 7.'
    },

    hot: {
        values: [82, 61, 43],
        description: 'Из 100 горячих заявок полностью оплачивают 43.'
    }
};

const funnelButtons = document.querySelectorAll('.funnel-btn');

function updateFunnel(type) {
    const data = funnelData[type];

    data.values.forEach((value, index) => {
        const number = index + 1;

        document.getElementById(`stage${number}Value`)
            .textContent = value;

        document.getElementById(`stage${number}Bar`)
            .style.width = value + '%';
    });

    document.getElementById('resultValue').textContent =
        data.values[2] + '%';

    document.getElementById('resultDescription').textContent =
        data.description;

    funnelButtons.forEach((button) => {
        button.classList.toggle(
            'active',
            button.dataset.funnel === type
        );
    });
}


// Обработчики переключателя

funnelButtons.forEach((button) => {
    button.addEventListener('click', () => {
        updateFunnel(button.dataset.funnel);
    });
});


// Начальное состояние

updateFunnel('warm');


// ===== КАЛЬКУЛЯТОР ЗАГРУЗКИ МЕНЕДЖЕРОВ =====

const managerSlider = document.getElementById('managerSlider');

function updateStaffScenario() {

    const managers = Number(managerSlider.value);

    // Исходная ежедневная нагрузка отдела
    const dailyWorkload = 48;

    // Полезная работа одного менеджера за смену
    const managerCapacity = 7;

    // Нагрузка на одного менеджера
    const workloadPerManager = dailyWorkload / managers;

    // Обновляем количество менеджеров
    document.getElementById('managerCount').textContent = managers;

    // Обновляем нагрузку
    document.getElementById('workloadValue').textContent =
        workloadPerManager.toFixed(2).replace('.', ',');

    // Определяем статус команды
    const status = document.getElementById('staffStatus');
    const statusText = document.getElementById('statusText');
    const note = document.getElementById('workloadNote');

    status.classList.remove('deficit', 'balanced', 'reserve');

    if (workloadPerManager > managerCapacity) {

        status.classList.add('deficit');
        statusText.textContent = 'Дефицит';

        note.textContent =
            'Нагрузка превышает норматив в 7 полезных часов. ' +
            'Менеджеры не смогут стабильно обработать весь поток.';

    } else if (workloadPerManager === managerCapacity ||
               workloadPerManager > 6.5) {

        status.classList.add('balanced');
        statusText.textContent = 'Баланс';

        note.textContent =
            'Команда близка к расчётной загрузке. ' +
            'Свободного времени для дополнительного потока практически нет.';

    } else {

        status.classList.add('reserve');
        statusText.textContent = 'Резерв';

        note.textContent =
            'Текущая численность обеспечивает запас производительности. ' +
            'У команды остаётся ресурс для обработки дополнительной нагрузки.';
    }
}


// Обработчик слайдера

managerSlider.addEventListener('input', updateStaffScenario);


// Начальное состояние

updateStaffScenario();


// ===== Управленческая рекомендация =====

const recommendationButton = document.getElementById('toggleRecommendation');
const recommendationDetails = document.getElementById('recommendationDetails');

if (recommendationButton && recommendationDetails) {
    recommendationButton.addEventListener('click', () => {
        const isExpanded =
            recommendationButton.getAttribute('aria-expanded') === 'true';

        recommendationButton.setAttribute('aria-expanded', String(!isExpanded));
        recommendationDetails.hidden = isExpanded;

        recommendationButton.innerHTML = isExpanded
            ? 'Показать рекомендацию <span class="recommendation-button-icon">↓</span>'
            : 'Скрыть рекомендацию <span class="recommendation-button-icon">↓</span>';
    });
}

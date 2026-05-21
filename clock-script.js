// Default time zones with flags
const DEFAULT_TIMEZONES = [
    { label: 'New York', timezone: 'America/New_York', flag: '🇺🇸' },
    { label: 'London', timezone: 'Europe/London', flag: '🇬🇧' },
    { label: 'Tokyo', timezone: 'Asia/Tokyo', flag: '🇯🇵' },
    { label: 'Sydney', timezone: 'Australia/Sydney', flag: '🇦🇺' },
    { label: 'Dubai', timezone: 'Asia/Dubai', flag: '🇦🇪' },
    { label: 'Singapore', timezone: 'Asia/Singapore', flag: '🇸🇬' },
];

// All available time zones
const ALL_TIMEZONES = [
    'Africa/Johannesburg', 'Africa/Lagos', 'Africa/Cairo',
    'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles',
    'America/Toronto', 'America/Mexico_City', 'America/São_Paulo', 'America/Buenos_Aires',
    'Asia/Dubai', 'Asia/Kolkata', 'Asia/Bangkok', 'Asia/Singapore', 'Asia/Hong_Kong',
    'Asia/Tokyo', 'Asia/Seoul', 'Asia/Shanghai',
    'Australia/Sydney', 'Australia/Melbourne', 'Australia/Perth',
    'Europe/London', 'Europe/Paris', 'Europe/Berlin', 'Europe/Moscow',
    'Europe/Istanbul', 'Europe/Athens',
    'Pacific/Auckland', 'Pacific/Fiji', 'Pacific/Honolulu',
];

// State
let is24Hour = true;
let customTimezones = [...DEFAULT_TIMEZONES];

// DOM Elements
const mainTimeElement = document.getElementById('main-time');
const mainPeriodElement = document.getElementById('main-period');
const mainDateElement = document.getElementById('main-date');
const timezoneGrid = document.getElementById('timezone-grid');
const toggleFormatBtn = document.getElementById('toggle-format');
const addTimezoneBtn = document.getElementById('add-timezone');
const modal = document.getElementById('modal');
const closeModalBtn = document.getElementById('close-modal');
const cancelModalBtn = document.getElementById('cancel-modal');
const confirmAddBtn = document.getElementById('confirm-add');
const timezoneSelect = document.getElementById('timezone-select');
const timezoneLabel = document.getElementById('timezone-label');

// Initialize
function init() {
    populateTimezoneSelect();
    renderClocks();
    updateTime();
    setInterval(updateTime, 1000);
    setupEventListeners();
}

// Populate timezone select dropdown
function populateTimezoneSelect() {
    ALL_TIMEZONES.forEach(tz => {
        const option = document.createElement('option');
        option.value = tz;
        option.textContent = tz;
        timezoneSelect.appendChild(option);
    });
}

// Setup event listeners
function setupEventListeners() {
    toggleFormatBtn.addEventListener('click', toggleTimeFormat);
    addTimezoneBtn.addEventListener('click', openModal);
    closeModalBtn.addEventListener('click', closeModal);
    cancelModalBtn.addEventListener('click', closeModal);
    confirmAddBtn.addEventListener('click', addNewTimezone);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

// Update all clocks
function updateTime() {
    // Update main clock (local time)
    updateMainClock();
    
    // Update timezone cards
    updateTimezoneCards();
}

// Update main clock
function updateMainClock() {
    const now = new Date();
    const timeString = formatTime(now, is24Hour);
    const dateString = formatDate(now);
    
    mainTimeElement.textContent = timeString;
    mainDateElement.textContent = dateString;
    
    if (!is24Hour) {
        const hours = now.getHours();
        mainPeriodElement.textContent = hours >= 12 ? 'PM' : 'AM';
        mainPeriodElement.style.display = 'inline';
    } else {
        mainPeriodElement.style.display = 'none';
    }
}

// Update timezone cards
function updateTimezoneCards() {
    customTimezones.forEach((tz, index) => {
        const card = document.querySelector(`[data-timezone-index="${index}"]`);
        if (card) {
            const time = new Date().toLocaleString('en-US', { timeZone: tz.timezone });
            const timeObj = new Date(time);
            
            const timeString = formatTime(timeObj, is24Hour);
            const dateString = formatDate(timeObj);
            
            card.querySelector('.timezone-time').textContent = timeString;
            card.querySelector('.timezone-date').textContent = dateString;
            
            if (!is24Hour) {
                const hours = timeObj.getHours();
                card.querySelector('.timezone-period').textContent = hours >= 12 ? 'PM' : 'AM';
                card.querySelector('.timezone-period').style.display = 'inline';
            } else {
                card.querySelector('.timezone-period').style.display = 'none';
            }
        }
    });
}

// Format time string
function formatTime(date, is24Hour) {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    
    if (!is24Hour) {
        hours = hours % 12 || 12;
    }
    
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// Format date string
function formatDate(date) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Toggle time format
function toggleTimeFormat() {
    is24Hour = !is24Hour;
    toggleFormatBtn.textContent = is24Hour 
        ? '🕐 Switch to 12-Hour' 
        : '🕑 Switch to 24-Hour';
    updateTime();
}

// Open modal
function openModal() {
    modal.classList.remove('hidden');
    timezoneSelect.value = '';
    timezoneLabel.value = '';
    timezoneSelect.focus();
}

// Close modal
function closeModal() {
    modal.classList.add('hidden');
}

// Add new timezone
function addNewTimezone() {
    const selectedTz = timezoneSelect.value;
    const label = timezoneLabel.value.trim();
    
    if (!selectedTz) {
        alert('Please select a time zone');
        return;
    }
    
    if (!label) {
        alert('Please enter a label');
        return;
    }
    
    // Check if already added
    if (customTimezones.some(tz => tz.timezone === selectedTz)) {
        alert('This time zone is already added');
        return;
    }
    
    // Add new timezone with default flag
    customTimezones.push({
        label: label,
        timezone: selectedTz,
        flag: '🌍'
    });
    
    renderClocks();
    closeModal();
}

// Remove timezone
function removeTimezone(index) {
    if (customTimezones.length > 1) {
        customTimezones.splice(index, 1);
        renderClocks();
    } else {
        alert('You must have at least one time zone displayed');
    }
}

// Render all clock cards
function renderClocks() {
    timezoneGrid.innerHTML = '';
    
    customTimezones.forEach((tz, index) => {
        const time = new Date().toLocaleString('en-US', { timeZone: tz.timezone });
        const timeObj = new Date(time);
        
        const timeString = formatTime(timeObj, is24Hour);
        const dateString = formatDate(timeObj);
        const hours = timeObj.getHours();
        const period = hours >= 12 ? 'PM' : 'AM';
        
        const card = document.createElement('div');
        card.className = 'timezone-card';
        card.setAttribute('data-timezone-index', index);
        
        card.innerHTML = `
            <button class="remove-btn" onclick="removeTimezone(${index})" title="Remove this timezone">
                <i class="fas fa-times"></i>
            </button>
            <div class="timezone-flag">${tz.flag}</div>
            <div class="timezone-label">${tz.label}</div>
            <div class="timezone-name">${tz.timezone}</div>
            <div class="timezone-time">${timeString}</div>
            ${!is24Hour ? `<div class="timezone-period">${period}</div>` : ''}
            <div class="timezone-date">${dateString}</div>
        `;
        
        timezoneGrid.appendChild(card);
    });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);

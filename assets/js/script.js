
// in the html.
const timeDisplayEl = $('#time-display');
const schedulerEl = $('#scheduler');

function updateDateDisplay() {
  const currentYearEl = $('#current-year');
  const fullYear = dayjs().format('YYYY')  ;
  console.log(fullYear);
  currentYearEl.text(`© ${fullYear} WORK DAY SCHEDULER. All rights reserved.`);
   
const today = dayjs().format("[Today is] dddd, MMM D, hh: mm ss");
timeDisplayEl.text(today);


}
  

let tasks = {};

let notificationTimer;
function showNotification(message){
  const notificationEl = $('#notification');
  notificationEl.text(message);
  notificationEl.addClass('show');
  clearTimeout(notificationTimer);
  notificationTimer = setTimeout(function() {
    notificationEl.removeClass('show');
  }, 3000);

}


function displayHours() {
  for (let i = 9; i <= 20; i++) {
    const hours = i

    const displayHours = hours > 12 ? hours - 12 : hours;
    const amPm = hours >= 12 ? 'PM' : 'AM';
    
    const block = $('<div>');
    block.attr('id', `hour-${hours}`);
    block.attr('class', 'row time-block');
    
    
    const label = $('<label>');
    label.text(`${displayHours}:00 ${amPm}`);
    label.attr('class', 'col-2 col-md-1 hour text-center py-3');
    // console.log(label);
  block.append(label);


  const textarea = $('<textarea>');
  textarea.attr('class', 'col-8 col-md-10 description');
  textarea.attr('rows', 3);
  textarea.attr('id', `description-${hours}`);
  block.append(textarea);

  const button = $('<button>');
  button.attr('class', 'btn saveBtn col-2 col-md-1');
  button.text('save 💾');
  button.attr('id', `save-${hours}`);
  button.on('click', saveTask);
  block.append(button);

  schedulerEl.append(block);
}

}


function updateTimeBlocks() {
const currentHour = dayjs().hour();

  const timeBlocks = $('.time-block');
  timeBlocks.each(function () {
    const blockHour = parseInt($(this).attr('id').split('-')[1]); 
    $(this).removeClass('past present future');

  if (currentHour === blockHour) {
    $(this).addClass('present');
  } else if (currentHour > blockHour) {
    $(this).addClass('past');
  } else {
    $(this).addClass('future');
  } 

})
}
function saveTask() {
  const button = $(this);
  const block = button.closest('.time-block');
  const hour = block.attr('id').split('-')[1];
  const description = block.find('textarea').val();
  tasks[hour] = description;
  localStorage.setItem('tasks', JSON.stringify(tasks));
  showNotification( "Task saved successfully");
  block.find('textarea').val(description);
}


function clearAllTasks() {
  localStorage.removeItem('tasks');
    tasks = {};
    $('textarea').val('');
    showNotification("All tasks cleared successfully");
  }

function clearDailyTasks() {
const today = dayjs().format("MMMM D, YYYY");
  
  const lastSavedDate = localStorage.getItem('lastSavedDate');
  if (lastSavedDate && lastSavedDate !== today){
    clearAllTasks();

  }

    localStorage.setItem('lastSavedDate', today);
}


function loadTasks() {

  tasks = JSON.parse(localStorage.getItem('tasks')) || {};
  Object.entries(tasks).forEach(function([hour, description]) {
    console.log(hour, description);
    const block = $(`#hour-${hour}`);
    block.find('textarea').val(description);
});
}

displayHours();
clearDailyTasks();
loadTasks();
updateDateDisplay();
updateTimeBlocks();

setInterval(() => {
  updateDateDisplay();
    updateTimeBlocks();
    clearDailyTasks();
}, 60000);


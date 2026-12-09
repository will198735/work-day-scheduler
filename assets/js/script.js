// Wrap all code that interacts with the DOM in a call to jQuery to ensure that
// the code isn't run until the browser has finished rendering all the elements
// in the html.
const timeDisplayEl = $('#time-display');
const schedulerEl = $('#scheduler');
  
const today = dayjs().format("MMMM D, YYYY");
console.log(today);
const currentHour = dayjs().hour();
timeDisplayEl.text(today);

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

showNotification( "Task saved successfully");


const optiosn = { hour: 'numeric', minute: 'numeric', hour12: true };

timeDisplayEl.text(today.toLocaleString('en-US', optiosn));

let notificationEl = $('#notification');



function displayHours() {
  for (let i = 9; i <= 17; i++) {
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
  textarea.attr('class', 'col-8 col-md-10 description rows-3');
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
loadTasks();
updateTimeBlocks();
}

displayHours();


function updateTimeBlocks() {

  const timeBlocks = $('.time-block');
  timeBlocks.each(function () {
    const blockHour = parseInt($(this).attr('id').split('-')[1]); 
    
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


function loadTasks() {

  tasks = JSON.parse(localStorage.getItem('tasks')) || {};
  Object.entries(tasks).forEach(function([hour, description]) {
    console.log(hour, description);
    const block = $(`#hour-${hour}`);
    block.find('textarea').val(description);
});

 
}






  // TODO: Add a listener for click events on the save button. This code should
  // use the id in the containing time-block as a key to save the user input in
  // local storage. HINT: What does `this` reference in the click listener
  // function? How can DOM traversal be used to get the "hour-x" id of the
  // time-block containing the button that was clicked? How might the id be
  // useful when saving the description in local storage?



 

 

  //
  // TODO: Add code to apply the past, present, or future class to each time
  // block by comparing the id to the current hour. HINTS: How can the id
  // attribute of each time-block be used to conditionally add or remove the
  // past, present, and future classes? How can Day.js be used to get the
  // current hour in 24-hour time?



// var isPresente = true;

// allButtonEl.on('click', function () {
// if (isPresente == true) {
//   allTextareaEl.textContent('present') 
// }

// }) 








  //
  // TODO: Add code to get any user input that was saved in localStorage and set
  // the values of the corresponding textarea elements. HINT: How can the id
  // attribute of each time-block be used to do this?
  //

  // TODO: Add code to display the current date in the header of the page.

 






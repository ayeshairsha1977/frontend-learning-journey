todolist=[
    {
        item:'Buy Milk',
        date:'01-08-2026'
    },
    {
        item:'Go to College',
        date:'06-11-2026'
    }
    ];
displayItems()
function addToDo(){
    console.log('step 1');
    let inputElement=document.querySelector('#input-List');
    let inputDate=document.querySelector('#addDate');
    
    let todoitem=inputElement.value.trim();
    let todoDate=inputDate.value;
    
    console.log('step 2');
    if(todoitem==='')return;
    
    console.log('step 3');
    todolist.push({item:todoitem,date:todoDate});
    inputElement.value='';
    inputDate.value='';
    
    console.log('step 4');
    displayItems();


}



function displayItems() {
    let displayItems=document.querySelector('.display');
   let newhtml='';
    for(let i=0;i<todolist.length;i++){
        let {item,date}=todolist[i];
        newhtml+=`
        
        <span>${item}</span>
        <span>${date}</span>
        <button onclick="todolist.splice(${i},1);displayItems();">Delete</button>
        
        `;
    }
    displayItems.innerHTML=newhtml;
}

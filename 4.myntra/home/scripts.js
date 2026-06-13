
let bag;
onload();
function onload(){
    let strbag=localStorage.getItem('bagitems');
    bag= strbag ? JSON.parse(strbag) :[];
    displayHomePage();
    bagcount(bag.length);
}
function addtobag(itemid){
        if(!bag.includes(itemid))bag.push(itemid);
        localStorage.setItem('bagitems',JSON.stringify(bag));
        bagcount(bag.length);
}
// let button=document.querySelector('.add-to-bag');
// button.addEventListener('click',addtobag);
function bagcount(bagcount){
    let button=document.querySelector('.count');
    if(bagcount>0){
        button.innerText=bagcount;
        button.style.visibility='visible';
    }
    else if(bagcount==0) button.style.visibility='hidden';

}

let btn=document.querySelectorAll('.add-to-bag');
btn.forEach(eachbutton=>{
    eachbutton.addEventListener('click',()=>{
        eachbutton.classList.add('active');
        setTimeout(() => {
            eachbutton.classList.remove('active')
        }, 200);
    });
    
})




function displayHomePage(){

    let itemContainerElement=document.querySelector('.items-container');
    if(!itemContainerElement)return;
    let innerhtml='';
    
    items.forEach(item=>{
    
        innerhtml+=`
            <div class="item-container">
                <img src="${item.image}" alt="item">
                <div class="rating">${item.rating.stars} ⭐ | ${item.rating.counting}</div>
                <div class="item-brand">${item.brand}</div>
                <div class="item-name">${item.name}</div>
                <div class="pricing">
                    <div class="currnt">Rs ${item.current}</div>
                    <div class="original">Rs ${item.original}</div>
                    <div class="off">(${item.off}% OFF)</div>
                </div>
                <button class="add-to-bag" onclick="addtobag(${item.id})">Add to Bag</button>
            </div>
        `
    });
    itemContainerElement.innerHTML=innerhtml;
    
    
}
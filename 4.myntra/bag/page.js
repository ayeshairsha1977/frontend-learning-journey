
let fetchbagitem;
console.log(bag);
onload();

function onload(){
    loadbagobjects();
    displayBagContainer();
    displayBagSummary();

}

function loadbagobjects(){
fetchbagitem=bag.map(item=>{
        for(let i=0;i<items.length;i++){
            if(items[i].id==item)return items[i];
        }
    })
    console.log('step 1 : loaded objects');
}
function displayBagContainer(){
    let containerelement=document.querySelector('.bag-container');
    let innerhtml='';
    fetchbagitem.forEach(item => {
        innerhtml+=returnitems(item);
    });
    containerelement.innerHTML=innerhtml;
    console.log('step 2 : left display');

}

function returnitems(item){
    return `
        <div class="bag-item">
            <img src="${item.image}" alt="item">
            <div class="info">
                        
                <div class="brand-name">${item.brand}</div>
                <div class="product">${item.name}</div>
                <div class="pricing">
                    <div class="currnt">Rs ${item.current}</div>
                    <div class="original">Rs. ${item.original}</div>
                    <div class="off">(${item.off}% OFF)</div>
                </div>
                <div class="return-date"><b>${item.return_date}</b> return availble</div>
                <div class="delivery-date">Delivery by <span>${item.date}</span></div>
            </div>
            <span class="material-symbols-outlined close" onclick="removeitem(${item.id})">close</span>
        </div>
    `;
}

function removeitem(itemid){
    console.log(bag);
    bag=bag.filter(bagid=> bagid !=itemid );
    localStorage.setItem('bagitems',JSON.stringify(bag));
    console.log(bag);
    onload();
    bagcount(bag.length);
    
}
function displayBagSummary(){
    console.log('step 3: right:start')
    let containerSummary=document.querySelector('.bag-summary');
    let calci=calculations();
    containerSummary.innerHTML=`
    <div class="price-details">PRICE DETAILS(${fetchbagitem.length} Items)</div>
    <div class="actual-price">
    
    <div class="total-mrp">Total MRP</div>
    <div class="price price-total-mrp">₹${calci.mrp}</div>
    
    <div class="discount-mrp">Discount on MRP</div>
    <div class="price price-dicount-mrp">-₹${calci.discount}</div>
    
    <div class="convenience-fee">Convenience Fee</div>
    <div class="price price-convenience-fee">₹${calci.convenience}</div>
    
    </div>
    
    <div class="line"></div>
    
    <div class="total">
    
    <div class="total-amt">Total Amount</div>
    <div class="price price-total-amt">₹${calci.total}</div>
    
    </div>
    <button class="place-order">PLACE ORDER</button>
    `;
    console.log('step 3: right:start');
}

function calculations(){
    let mrp=0;
    let discount=0;
    let convenience=0;
    let total=0;
    if(fetchbagitem.length===0)return {mrp,discount,convenience,total};
    fetchbagitem.forEach(item=>{
        mrp+=Number(item.original);
        discount+=Number(item.original*(item.off/100));
    })
    let calci={
         mrp: mrp.toFixed(2),
         discount:discount.toFixed(2),
         convenience:99,
         total:(mrp-discount+convenience).toFixed(2),
    }
    return calci;
}

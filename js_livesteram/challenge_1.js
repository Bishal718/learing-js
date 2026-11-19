console.log("hello this is a test or order");
function logOrder(customer, item ){
console.log('order', item , 'for', customer);
return;
throw new Error('Invalid stock level');
}
//warnng for low stock 
function warnLowStock(item,left){
    if(left < 10){
        console.warn('Low stock alert for', item, ':', left, 'remaining');
        return true;
    }
    return false;
    throw new Error('Invalid stock level');
}
const menu =['masala chai', 'cutting chai', 'bun maska'];
function showMenu(menu){
    console.table(menu, ['name','price']);
    return;
    throw new Error ('not implemented');
}
console.count("order bell");
console.count("order bell");
console.count("order bell");

//token incrementing
let lastToken = 0;
function nextToken(){
    lastToken ++;
    return lastToken;
}

// array with function
function addItem(item){
    return menu.push(item);
}
let item = {"name": "Masala Chai", "price": 30};
function priceTag(item, isRegular){
    const price = item.price;
    if (isRegular) {
        return `${item.price}: ${price} {you pay ${price}}`
    }
    return ;

}
import { menuArray } from "./data.js"
//console.log(menuArray)
const orderArr = []

const mainEle = document.querySelector('main')

const containerDiv = document.createElement('div')
containerDiv.setAttribute('id', 'container')
containerDiv.classList.add('container')
appendToMain(containerDiv,'container')

const invoiceDiv = document.createElement('div')
invoiceDiv.setAttribute('id', 'invoice')
invoiceDiv.classList.add('invoice')
appendToMain(invoiceDiv, 'invoice')

const thanksDiv = document.createElement('div')
thanksDiv.setAttribute('id','thanks-box')
thanksDiv.classList.add('thanks-box')
appendToMain(thanksDiv, 'thanks-box')

thanksDiv.style.display = 'none'


function appendToMain(element, id){
    if(mainEle){
        mainEle.appendChild(element)
    }
    else{
        console.log(`${id} could not be appended: Main element not found in the DOM.`)
    }
}

for (let item of menuArray){
    containerDiv.innerHTML += `
                                <div class='item'>
                                    <img src="img/item graphic ${item.name}.png">
                                    <div class="info">
                                        <h2>${item.name}</h2>
                                        <p class="ingredients">${item.ingredients}</p>
                                        <h2>$${item.price}</h2>
                                    </div>
                                    <svg data-item-name="${item.name}" xmlns="http://www.w3.org/2000/svg" 
                                         width="50" height="50" viewBox="0 0 50 50" fill="none">
                                        <circle cx="25" cy="25" r="24.25" stroke="#DEDEDE" stroke-width="1.5"/>
                                        <text x="25" y="25" text-anchor="middle" dominant-baseline="middle" 
                                              fill="#3C3C3C" font-family="Inter" font-size="32" font-weight="50">+</text>
                                    </svg>
                                </div>
                                `
    
}




invoiceDiv.innerHTML = `
                            <h2 class="invoice-heading">Your Order</h2>
                            <div class="invoice-details">
                                <div class="order-items">

                                </div>
                                <div class="order-total">
                                    <h2>Total price:</h2>
                                    <h2 class="total-price"></h2>
                                </div>
                            </div>
                            <button id="complete-order">Complete order</button>
                            `


const modalDiv = document.getElementById('modal')
modalDiv.style.display = 'none'

modalDiv.innerHTML = `
                    <form id="card-details">
                        <h2>Enter card details</h2>
                        <input type="text" name="fullName" placeholder="Enter your name" required/>
                        <input type="number" name="cardNumber" placeholder="Enter card number" required/>
                        <input type="number" name="cvvNumber" placeholder="Enter CVV" required/>
                        <button type="button" class="pay-btn">Pay</button>
                    </form>  
                        `
function getInvoice(){
    if(orderArr.length === 0){
        invoiceDiv.style.display = 'none'
    }
    else{
        invoiceDiv.style.display = 'block'
    }
    const orderItemsDiv = document.querySelector('.order-items')
    orderItemsDiv.innerHTML = ''
    for(let order of orderArr){
        orderItemsDiv.innerHTML += `<div class="main-items">
                                        <h2>${order.name}</h2>
                                        <p class="remove-btn" data-item-name=${order.name}>remove</p>
                                        <h2 class="item-price">$${order.price}</h2>
                                    </div>
                                    `
    }

    //calaculate total price
    const totalPrice = orderArr.reduce((sum,item) => sum + item.price,0)
    console.log("total price: ", totalPrice)

    //update total price on HTML
    const totalPriceElement = document.querySelector('.total-price')
    totalPriceElement.textContent =  '$' + totalPrice
    
}

containerDiv.addEventListener('click',function(e){
    const svg = e.target.closest('svg')
    if(svg && svg.dataset.itemName){
        console.log(svg.dataset.itemName)
        let itemName = svg.dataset.itemName
        const itemObj = menuArray.find(item => item.name === itemName)
        if(itemObj) {
            orderArr.push(itemObj)
            console.log('Added to order: ', itemObj)
            getInvoice()
            thanksDiv.style.display = 'none'
        }
    }
    
})

invoiceDiv.addEventListener('click',function(e){
    if(e.target.classList.contains('remove-btn')){
        const itemName = e.target.dataset.itemName
        const index = orderArr.findIndex(item => item.name === itemName)
        if(index > -1){
            orderArr.splice(index, 1)
            console.log('removed: ',itemName)
            getInvoice()
        }
    }
    else if(e.target.id === 'complete-order'){
        modalDiv.style.display = 'block'
    }
})


modalDiv.addEventListener('click',function(e){
    if(e.target.classList.contains('pay-btn')){
        e.preventDefault()
        const form = document.getElementById('card-details')
        const name = form.fullName.value || 'Customer'
        thanksDiv.innerHTML = `
                      <h2>Thanks, ${name}! Your order is on its way!</h2>
                      <button id="start-new-order">Start New Order</button>
                        `
        modalDiv.style.display = 'none'
        invoiceDiv.style.display = 'none'
        thanksDiv.style.display = 'block'
        orderArr.length = 0
        console.log('Order Placed!')
    }

})

thanksDiv.addEventListener('click',function(e){
    if(e.target.id === 'start-new-order'){
        thanksDiv.style.display = 'none'
        orderArr.length = 0
        invoiceDiv.style.display = 'none'
        modalDiv.style.display = 'none'
        const form =document.getElementById('card-details')
        if(form){
            form.reset()
        }

    }
})
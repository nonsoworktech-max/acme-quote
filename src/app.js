import {quote} from './quote.js'

const form = document.querySelector('form')
const result = document.querySelector('#result')

form.addEventListner('submit', (event)=>{
    event.preventDefault()

    const data = new FormData(form)

    try{
        const total = quote(Number(data.get('price')), Number(data.get('qty')));
        result.textContent = `Total: ${total.toFixed(2)}`
    } catch (error){
        result.textContent = error.message
    }
})
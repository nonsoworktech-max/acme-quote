export function quote(price, qty){
    if (!Number.isFinite(price) || price < 0){
        throw new RangeError('Price must be 0 or more')
    }

    if(!Number.isInteger(qty) || qty < 1){
        throw new RangeError('qty must be a whole number, 1 or more')
    }

    const discount = qty > 10 ? 0.1 : 0;
    return Math.round(price * qty * (1 - discount) * 100) / 100;
}


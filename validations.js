function isPositive(num){
    try {if (num.trim() !== "" && num == Number(num)
        && num >= 0) return true
        console.log("Enter a positive number");
        return false
        
    } catch (error) {
        console.log("Enter a positive number");
        return false
        
    }
}
export {isPositive}
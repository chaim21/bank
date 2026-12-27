function showMenu(){
    console.log(`
1. Create Customer
2. Show Customers
3. Deposit
4. Withdraw
5. Search Customer
6. Close Account
7. Show Statistics
8. Transfer Money
9. Exit`);  
}


function showOneCostomer(costomer) {
    console.log(`ID: ${costomer.id} | Name: ${costomer.fullName} | Account type ${costomer.accountType} | Balance: ${costomer.balance} | Active: ${costomer.isActive}`);
}

function showAllCostomers(costomers){
    for (const c of costomers) {
        showOneCostomer(c)
    }
}
`===== Statistics =====
Total Customers: 5
Active Accounts: 4
Total Money: 25000
Average Balance: 5000
Highest Balance: 12000
`
function showStatistics(costomers){
    const totalCos = costomers.length
    const active = costomers.filter((c) => c.isActive).length
    const totalMony = costomers.reduce((a,v) => a + v.balance,0)
    const avabal = totalMony / totalCos
    const balance = costomers.map((c) => c.balance)
    const highBala = Math.max(...balance)
    console.log(`
===== Statistics =====
Total Customers: ${totalCos}
Active Accounts: ${active}
Total Money: ${totalMony}
Average Balance: ${avabal}
Highest Balance: ${highBala}
`);
    
}
export {showMenu , showAllCostomers , showOneCostomer , showStatistics}
const c = {name:"ff",id:1}
const costomer = JSON.stringify(c);
console.log(costomer);

var fs = require('fs');
fs.writeFile("costomers.json", jsonData, function(err) {
    if (err) {
        console.log(err);
    }
});
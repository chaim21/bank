import {question,keyInSelect} from 'readline-sync'
import { showMenu ,showAllCostomers , showOneCostomer , showStatistics } from './display.js';
import { isPositive } from './validations.js';
import { writeJson } from './storge.js';

function getValue(msg,validation){
    let valid = false;
    while (!valid){
    let value = question(msg)
    if (validation(value)) return value}
}

function bilderCustomer(){
    let id = 0
    function createCostomer(costomer){
        console.log("Customer created successfully");
    return {id:++id,...costomer,isActive:true}
    }
    return createCostomer
}

function getCostommerData(){
    const fullName = getValue("Enter your name:\n",(name) => name.length > 0 ? name : console.log("Try again!!"))
    const req = ['Regular','Premium','Student']
    let accountType = keyInSelect(req, 'Choose an accounyt type:\n')
    accountType = req[accountType]
    const balance = Number(getValue("Enter your balabce:\n",isPositive))
    return {fullName,accountType,balance}
}

function deposit(costomers){
 const id = getValue("Enter id:\n",isPositive)
                const found = isExistsByid(id,costomers)
                if (found) {
                    if (!found.isActive) {return "Account not active!!"}
                    const amount = Number(getValue("Enter amount:\n",isPositive))
                    found.balance += amount
                   return "Deposit completed successfully"
                }
                return "Costomer not exists!!"
        }

function withDraw(costomers){
                const id = getValue("Enter id:\n",isPositive)
                const found = isExistsByid(id,costomers)
                if (found) {
                    if (!found.isActive) {return "Account not active!!"}
                    const amount = Number(getValue("Enter amount:\n",isPositive))
                    if (found.balance < amount) return "Withdraw failed: insufficient balance"
                    found.balance -= amount
                   return "Withdraw completed successfully"
                }
                return "Costomer not exists!!"
}

function transferMoney(costomers){
    const sourceId = getValue("Enter source id:\n",isPositive)
    const foundSource = isExistsByid(sourceId,costomers)
    let amount = 0
    if (foundSource){
       if (!foundSource.isActive) return "Account not active!!";
       amount = Number(getValue("Enter amount:\n",isPositive))
       if (foundSource.balance < amount) return "insufficient balance"}
    else return "Account not exists!!"
    const targetId = getValue("Enter target id:\n",isPositive)
    const foundTarget = isExistsByid(targetId,costomers)
    if (foundTarget){
        if (!foundTarget.isActive) return "Account not active!!"
        foundSource.balance -= amount
        foundTarget.balance += amount
        return "The transfer was completed successfully"}
    return "Account not exists!!"
    }


function isExistsByid(id,costomers){
    const exists = costomers.find((c) => c.id == id)
    if (exists) return exists
    return false
}

function findCostomer(costomers) {
    const req = ["SEARCH BY ID","SEARCH BY NAME"]
    const choose = keyInSelect(req,"choose:\n")
    
    switch (choose) {
        case 0:
            const id = getValue("Enter id:\n",isPositive)
            const found = isExistsByid(id,costomers)
            if (found) {showOneCostomer(found) 
                return }
            else console.log("Costomer not found!!");
            break;
        case 1:
            const name = getValue("Enter name:\n",(name) => name.length > 0 ? name : console.log("Try again!!")).toLowerCase()
            for (const c of costomers) {
                if (c.fullName.toLowerCase() == name) {
                    showOneCostomer(c)
                    return
                }
            console.log("Costomer not found!!")}
            break;}}

function closeAccount(costomers){
    const id = getValue("Enter id:\n",isPositive)
    const found = isExistsByid(id,costomers)
    if (found) {found.isActive = false
        return "Account closed successfully"}
    return "Account not found"

}
function runMenu(){
    let wannaExit = false
    let costomers = []
    const createCostomer = bilderCustomer()
    while (!wannaExit){
        showMenu()
        const choice = question('Chosse an option:\n')
        switch (choice) {
            case '1':
                const data = getCostommerData()
                const c1 = createCostomer(data)
                costomers.push(c1)
                break
            case '2':
                if (costomers.length == 0)console.log("No costomers yet!!")
                else showAllCostomers(costomers)
                break;
            case '3':
                const msg = deposit(costomers)
                console.log(msg);
                break
            case '4':
                const msg1 = withDraw(costomers)
                console.log(msg1);
                break
            case '5':
                findCostomer(costomers)
                break
            case '6':
                console.log(closeAccount(costomers));
                break
            case '7':
                showStatistics(costomers)
                break
            case '8':
                console.log(transferMoney(costomers));
                break
            case '9':
                console.log("Go home!!");
                wannaExit = true
                break
            default:
                console.log("Invalid choice!!");
                break;
        }
    }
}
runMenu()
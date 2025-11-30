function createBankAccount(initialBalance) 
{
    let balance = initialBalance;
    return {
        deposit: amount => 
        {
            balance += amount;
            console.log(`Deposited: $${amount}. New Balance: $${balance}`);
        },
        withdraw: amount => 
        {
            if (amount > balance) 
            {
                console.log(`Insufficient funds. Current Balance: $${balance}`);
            } 
            else 
            {
                balance -= amount;
                console.log(`Withdrew: $${amount}. New Balance: $${balance}`);
            }
        },
        getBalance: () => 
        {
            return balance;
        }
    };
}

let myAccount = createBankAccount(1000);
myAccount.deposit(500);
myAccount.withdraw(200);
console.log(`Current Balance: $${myAccount.getBalance()}`);
myAccount.withdraw(2000);


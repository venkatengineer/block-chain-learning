const Blockchain = require('./blockchain')
const Transaction = require('./transaction')

let venkatCoin = new Blockchain()

venkatCoin.createTransaction(
new Transaction("wallet1","wallet2",100)
)

venkatCoin.createTransaction(
new Transaction("wallet2","wallet1",50)
)

console.log("Mining block...")
venkatCoin.minePendingTransactions("venkat-wallet")

console.log("Balance of venkat:",
venkatCoin.getBalanceOfAddress("venkat-wallet"))
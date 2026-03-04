const express = require("express")
const bodyParser = require("body-parser")
const Blockchain = require("./blockchain")
const Transaction = require("./transaction")

const app = express()
app.use(bodyParser.json())
app.use(express.static("public"))

let venkatCoin = new Blockchain()

// create transaction
app.post("/transaction", (req,res)=>{

const {from,to,amount} = req.body

const transaction = new Transaction(from,to,amount)
venkatCoin.createTransaction(transaction)

res.send("Transaction added")

})

// mine block
app.get("/mine/:address",(req,res)=>{

const address = req.params.address

venkatCoin.minePendingTransactions(address)

res.send("Block mined")

})

// check balance
app.get("/balance/:address",(req,res)=>{

const balance = venkatCoin.getBalanceOfAddress(req.params.address)

res.json({balance})

})

app.listen(3000,()=>{
console.log("Server running on port 3000")
})
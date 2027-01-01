const accountId = 14428
let accountEmail = "shardula@gmail.com"
var accounPassword = "123"
accountCity = "Pune"
let accountState

// accountId = 2 // not allowed

accountEmail = "sr@gmail.com"
accounPassword = "789"
accountCity = "Mumbai"

/*
Prefer not to use var
Because of the issue of block and functional scope
*/

console.table([accountId, accountEmail, accounPassword, accountCity, accountState])

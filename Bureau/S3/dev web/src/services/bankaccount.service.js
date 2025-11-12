import LocalSource from "@/services/localsource.service.js";

async function getAccountAmountFromLocalSource(number) {
  return LocalSource.getAccountAmount(number)
}

async function getAccountTransactionsFromLocalSource(number) {
  return LocalSource.getAccountTransactions(number)
}

async function getAccountAmount(number) {
  let response = null;
  try {
    response = await getAccountAmountFromLocalSource(number)
  }
  catch(err) {
    response = {error: 1, status: 404, data: 'erreur réseau, impossible de récupérer le solde'}
  }
  return response
}

async function getAccountTransactions(number) {
  let response = null;
  try {
    response = await getAccountTransactionsFromLocalSource(number)
  }
  catch(err) {
    response = {error: 1, status: 404, data: 'erreur réseau, impossible de récupérer les transactions'}
  }
  return response
}

export default {
  getAccountAmount,
  getAccountTransactions
}



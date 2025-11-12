import LocalSource from "@/services/localsource.service.js";

async function shopLoginFromLocalSource(data) {
  // rÃ©cupÃ©ration auprÃ¨s de la source locale
  return LocalSource.shopLogin(data)
}
/*
async function shopLoginFromAPI(data) {
  // a Ã©crire quand l'API est fonctionnelle
  return {}
}
 */

async function getAllVirusesFromLocalSource() {
  // rÃ©cupÃ©ration auprÃ¨s de la source locale
  return LocalSource.getAllViruses()
}

/*
async function getAllVirusesFromAPI() {
  // a Ã©crire quand l'API est fonctionnelle
  return {}
}
*/

async function shopLogin(data) {
  let response = null;
  try {
    // changer la mÃ©thode appelÃ©e quand cette fonctionnalitÃ© l'API est prÃªte
    response = await shopLoginFromLocalSource(data)
  }
    // NB: le catch n'aura lieu que pour des requÃªte vers l'API, s'il y a une erreur rÃ©seau
  catch(err) {
    response = {error: 1, status: 404, data: 'erreur rÃ©seau, impossible de se loguer'  }
  }
  return response
}


async function getAllViruses() {
  let response = null;
  try {
    // changer la mÃ©thode appelÃ©e quand cette fonctionnalitÃ© l'API est prÃªte
    response = await getAllVirusesFromLocalSource()
  }
  // NB: le catch n'aura lieu que pour des requÃªte vers l'API, s'il y a une erreur rÃ©seau
  catch(err) {
    response = {error: 1, status: 404, data: 'erreur rÃ©seau, impossible de rÃ©cupÃ©rer la liste des viruses'  }
  }
  return response
}

async function getBasketFromLocalSource(userId) {
  return LocalSource.getBasket(userId)
}

async function updateBasketFromLocalSource(userId, basket) {
  return LocalSource.updateBasket(userId, basket)
}

async function orderBasketFromLocalSource(userId, basket) {
  return LocalSource.orderBasket(userId, basket)
}

async function getOrderFromLocalSource(orderUuid, userId) {
  return LocalSource.getOrder(orderUuid, userId)
}

async function payOrderFromLocalSource(orderUuid, userId) {
  return LocalSource.payOrder(orderUuid, userId)
}

async function getOrdersFromLocalSource(userId) {
  return LocalSource.getOrders(userId)
}

async function cancelOrderFromLocalSource(orderUuid, userId) {
  return LocalSource.cancelOrder(orderUuid, userId)
}

async function getBasket(userId) {
  let response = null
  try {
    response = await getBasketFromLocalSource(userId)
  } catch(err) {
    response = {error: 1, status: 404, data: 'erreur réseau, impossible de récupérer le panier'}
  }
  return response
}

async function updateBasket(userId, basket) {
  let response = null
  try {
    response = await updateBasketFromLocalSource(userId, basket)
  } catch(err) {
    response = {error: 1, status: 404, data: 'erreur réseau, impossible de mettre à jour le panier'}
  }
  return response
}

async function orderBasket(userId, basket) {
  let response = null
  try {
    response = await orderBasketFromLocalSource(userId, basket)
  } catch(err) {
    response = {error: 1, status: 404, data: 'erreur réseau, impossible de créer la commande'}
  }
  return response
}

async function getOrder(orderUuid, userId) {
  let response = null
  try {
    response = await getOrderFromLocalSource(orderUuid, userId)
  } catch(err) {
    response = {error: 1, status: 404, data: 'erreur réseau, impossible de récupérer la commande'}
  }
  return response
}

async function payOrder(orderUuid, userId) {
  let response = null
  try {
    response = await payOrderFromLocalSource(orderUuid, userId)
  } catch(err) {
    response = {error: 1, status: 404, data: 'erreur réseau, impossible de payer la commande'}
  }
  return response
}

async function getOrders(userId) {
  let response = null
  try {
    response = await getOrdersFromLocalSource(userId)
  } catch(err) {
    response = {error: 1, status: 404, data: 'erreur réseau, impossible de récupérer les commandes'}
  }
  return response
}

async function cancelOrder(orderUuid, userId) {
  let response = null
  try {
    response = await cancelOrderFromLocalSource(orderUuid, userId)
  } catch(err) {
    response = {error: 1, status: 404, data: 'erreur réseau, impossible d\'annuler la commande'}
  }
  return response
}

export default {
  shopLogin,
  getAllViruses,
  getBasket,
  updateBasket,
  orderBasket,
  getOrder,
  payOrder,
  getOrders,
  cancelOrder
}
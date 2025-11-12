import { items, shopusers, bankaccounts, transactions } from '@/datasource/data.js'
import {v4 as uuidv4} from 'uuid'
import bcrypt from 'bcryptjs'
/* Les fonctions ci-dessous doivent mimer ce que renvoie l'API en fonction des requÃªtes possibles.

  Dans certains cas, ces fonctions vont avoir des paramÃ¨tres afin de filtrer les donnÃ©es qui se trouvent dans data.js
  Il est fortement conseillÃ© que ces paramÃ¨tres soient les mÃªmes que ceux qu'il faudrait envoyer Ã  l'API.

  IMPORTANT : toutes les requÃªtes Ã  l'API DOIVENT renvoyer un objet JSON au format {error: ..., status: ..., data: ...}
  Cela implique que toutes les foncitons ci-dessous renvoient un objet selon ce format.
 */

/**
 * Si le login et le mot de passe sont fournis, que le login correspond Ã  un utilisateur existant,
 * shopLogin() renvoie un objet contenant uniquement l'id, le nom, le login, l'email
 * et un identifiant de session sous forme d'un uuid. Sinon, un texte d'erreur est renvoyÃ©.
 * NB: pas de test du mot de passe dans cet exemple.
 * @param data
 * @returns {{error: number, status: number, data: string}|{error: number, status: number, data: {_id: string | *, name: string | *, login: string | *, email: string | *, session}}}
 */
function shopLogin(data) {
  if ((!data.login) || (!data.password)) return {error: 1, status: 404, data: 'aucun login/pass fourni'}
  let user = shopusers.find(e => e.login === data.login)
  if (!user) return {error: 1, status: 404, data: 'login/pass incorrect'}
  if (!bcrypt.compareSync(data.password, user.password)) {
    return {error: 1, status: 404, data: 'login/pass incorrect'}
  }
  if (!user.session) {
    user.session = uuidv4()
  }
  let u = {
    _id: user._id,
    name: user.name,
    login: user.login,
    email: user.email,
    session: user.session
  }
  return {error: 0, status: 200, data: u}
}

/**
 * getAllViruses() renvoie un tableau d'items dont le format est le mÃªme que celui stockÃ©e en source locale (donc aussi en BdD cÃ´tÃ© API)
 * @returns {{error: number, data}}
 */
function getAllViruses() {
  return {error: 0, data: items}
}

/**
 * Si un nÂ° est fourni et qu'il correspond Ã  un compte existant, getAccountAmount() renvoie uniquement le solde
 * du compte, sinon un texte d'erreur.
 * @param number
 * @returns {{error: number, status: number, data: string}|{error: number, status: number, data: number | *}}
 */
function getAccountAmount(number) {
  // A COMPLETER
    if(!number) return {error : 1, status : 400, data : 'numero de compte requis'}
    let account = bankaccounts.find(e => e.number === number);
    if(!account) return{error : 1 , status : 404 , data : 'Compte pas trouvé !'}
    return {error : 0 , status : 200 , data : account.amount}
}

/**
 * Si un nÂ° est fourni et qu'il correspond Ã  un compte existant, getAccountTransactions() renvoie uniquement le solde
 * du compte, sinon un texte d'erreur.
 * @param number
 * @returns {{error: number, status: number, data: ({_id: string, amount: number, account: string, date: {$date: string}, uuid: string}|{_id: string, amount: number, account: string, date: {$date: string}, uuid: string}|{_id: string, amount: number, account: string, date: {$date: string}, uuid: string})[]}|{error: number, status: number, data: string}}
 */
function getAccountTransactions(number) {
  // A COMPLETER
  if (!number) return {error : 1, status : 400, data : 'Numéro de compte requis'}
  let account = bankaccounts.find (e => e.number === number )
  if (!account) return {error : 1, status : 404, data : 'Compte non trouvé'}
  let accountTransactions = transactions.filter(t=> t.account === account._id);
  return {error : 0 , status : 200 , data : accountTransactions}
}

function getBasket(userId) {
  let user = shopusers.find(e => e._id === userId)
  if (!user) return {error: 1, status: 404, data: 'utilisateur non trouvé'}
  if (!user.basket) user.basket = {items: []}
  let basket = JSON.parse(JSON.stringify(user.basket))
  return {error: 0, status: 200, data: basket}
}

function updateBasket(userId, basket) {
  let user = shopusers.find(e => e._id === userId)
  if (!user) return {error: 1, status: 404, data: 'utilisateur non trouvé'}
  user.basket = JSON.parse(JSON.stringify(basket))
  return {error: 0, status: 200, data: user.basket}
}

function orderBasket(userId, basket) {
  let user = shopusers.find(e => e._id === userId)
  if (!user) return {error: 1, status: 404, data: 'utilisateur non trouvé'}
  
  let orderItems = []
  let total = 0
  
  for (let basketItem of basket.items) {
    let item = items.find(i => i._id === basketItem.item)
    if (!item) continue
    
    let itemData = {
      name: item.name,
      description: item.description,
      price: item.price,
      promotion: item.promotion,
      object: item.object
    }
    
    let itemTotal = item.price * basketItem.amount
    if (item.promotion && item.promotion.length > 0) {
      for (let promo of item.promotion) {
        if (basketItem.amount >= promo.amount) {
          itemTotal = itemTotal * (1 - promo.discount / 100)
        }
      }
    }
    total += itemTotal
    
    orderItems.push({
      item: itemData,
      amount: basketItem.amount
    })
  }
  
  let order = {
    items: orderItems,
    date: {$date: new Date().toISOString()},
    total: total,
    status: 'waiting_payment',
    uuid: uuidv4(),
    _id: uuidv4()
  }
  
  if (!user.orders) user.orders = []
  user.orders.push(order)
  
  return {error: 0, status: 200, data: {uuid: order.uuid}}
}

function getOrder(orderUuid, userId) {
  let user = shopusers.find(e => e._id === userId)
  if (!user) return {error: 1, status: 404, data: 'utilisateur non trouvé'}
  if (!user.orders) return {error: 1, status: 404, data: 'commande non trouvée'}
  
  let order = user.orders.find(o => o.uuid === orderUuid)
  if (!order) return {error: 1, status: 404, data: 'commande non trouvée'}
  
  let orderClone = JSON.parse(JSON.stringify(order))
  return {error: 0, status: 200, data: orderClone}
}

function payOrder(orderUuid, userId) {
  let user = shopusers.find(e => e._id === userId)
  if (!user) return {error: 1, status: 404, data: 'utilisateur non trouvé'}
  if (!user.orders) return {error: 1, status: 404, data: 'commande non trouvée'}
  
  let order = user.orders.find(o => o.uuid === orderUuid)
  if (!order) return {error: 1, status: 404, data: 'commande non trouvée'}
  
  order.status = 'finalized'
  return {error: 0, status: 200, data: order}
}

function getOrders(userId) {
  let user = shopusers.find(e => e._id === userId)
  if (!user) return {error: 1, status: 404, data: 'utilisateur non trouvé'}
  if (!user.orders) return {error: 0, status: 200, data: []}
  
  let orders = JSON.parse(JSON.stringify(user.orders))
  return {error: 0, status: 200, data: orders}
}

function cancelOrder(orderUuid, userId) {
  let user = shopusers.find(e => e._id === userId)
  if (!user) return {error: 1, status: 404, data: 'utilisateur non trouvé'}
  if (!user.orders) return {error: 1, status: 404, data: 'commande non trouvée'}
  
  let order = user.orders.find(o => o.uuid === orderUuid)
  if (!order) return {error: 1, status: 404, data: 'commande non trouvée'}
  
  order.status = 'cancelled'
  return {error: 0, status: 200, data: order}
}

export default{
  shopLogin,
  getAllViruses,
  getAccountAmount,
  getAccountTransactions,
  getBasket,
  updateBasket,
  orderBasket,
  getOrder,
  payOrder,
  getOrders,
  cancelOrder,
}
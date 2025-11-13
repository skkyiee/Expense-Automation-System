async function pushExpenseToNetSuite(expense, user) {
// TODO: implement OAuth2 for NetSuite and call REST endpoint or RESTlet
return {
success: true,
nsInternalId: 'NS_MOCK_' + Math.floor(Math.random()*100000),
syncedAt: new Date()
};
}


module.exports = { pushExpenseToNetSuite };